Feynman.add('2-08', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 4,
  "why": "<p>Bring each charge in from infinity after the preceding ones are in place. When charge <span class=\"fl-inline\">j</span> arrives it interacts with each charge <span class=\"fl-inline\">i</span> already present. The restriction <span class=\"fl-inline\">i&lt;j</span> records exactly these contributions without any self-interactions.</p>",
  "other": {
   "B": "<p>Two equal charges a finite distance apart already give a nonzero contribution.</p>",
   "C": "<p>Doubling an unordered sum counts each pair once from each end and doubles the energy.</p>",
   "D": "<p>A reference for the potential energy and a prescription excluding self-interaction are still needed.</p>"
  }
 },
 "MCQ-02": {
  "answer": "C",
  "page": 4,
  "why": "<p>For three charges the list is <span class=\"fl-inline\">(1,2),(1,3),(2,3)</span>. Interchanging labels gives the same energy for each pair. Only a sum over both orders with <span class=\"fl-inline\">i\\ne j</span> needs a compensating factor of one half.</p>",
  "other": {
   "A": "<p>Doubling an unordered sum counts each pair once from each end and doubles the energy.</p>",
   "B": "<p>The counting rule comes from pair symmetry and is compatible with conservation of total energy.</p>",
   "D": "<p>The number of pairs depends on the number of charges. Their energies depend on charges and separations.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 5,
  "why": "<p>With zero interaction energy at infinity, two charges at separation <span class=\"fl-inline\">r</span> have <span class=\"fl-inline\">U=kq_1q_2/r</span>, with <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. Opposite signs make the product negative. Their attraction does positive work as they approach.</p>",
  "other": {
   "A": "<p>A positive interaction energy with this reference describes like charges. Opposite charges have a negative product.</p>",
   "B": "<p>The product of two nonzero charges at finite separation gives a nonzero interaction.</p>",
   "C": "<p>The sign of the energy is meaningful here because the zero at infinity was specified.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 5,
  "why": "<p>For slow separation the work supplied from outside is the increase in potential energy. Going from <span class=\"fl-inline\">-k|q_1q_2|/r</span> to zero therefore costs <span class=\"fl-inline\">k|q_1q_2|/r</span>. Starting twice as close costs twice as much.</p>",
  "other": {
   "A": "<p>External work during separation accounts for the rise in potential energy and preserves energy balance.</p>",
   "B": "<p>A positive interaction energy with this reference describes like charges. Opposite charges have a negative product.</p>",
   "D": "<p>The work scales with the product of charge magnitudes and inversely with initial separation.</p>"
  }
 },
 "MCQ-05": {
  "answer": "D",
  "page": 6,
  "why": "<p>Imagine increasing the final density <span class=\"fl-inline\">\\rho</span> by a common assembly factor from zero to one. At fraction <span class=\"fl-inline\">\\lambda</span> the potential is <span class=\"fl-inline\">\\lambda\\phi</span>. Adding the next increment costs <span class=\"fl-inline\">\\int \\lambda\\phi\\,\\rho\\,dV\\,d\\lambda</span>. Integrating <span class=\"fl-inline\">\\lambda</span> gives one half.</p>",
  "other": {
   "A": "<p>A smooth, nonzero charged distribution in isolation generally requires positive energy to assemble.</p>",
   "B": "<p>A prescribed external potential contributes separately because its sources are already in place.</p>",
   "C": "<p>The same factor occurs for any shape because it comes from counting interactions.</p>"
  }
 },
 "MCQ-06": {
  "answer": "B",
  "page": 6,
  "why": "<p>The potential at each small element includes the effects of all the others. In the integral <span class=\"fl-inline\">\\int\\rho\\phi\\,dV</span> the interaction between two different elements enters from both ends. Halving the integral counts that interaction once.</p>",
  "other": {
   "A": "<p>Doubling the charge density also doubles its own potential, quadrupling the energy at unchanged geometry.</p>",
   "C": "<p>The factor ensures agreement between the stored energy and the work done during assembly.</p>",
   "D": "<p>The same factor occurs for any shape because it comes from counting interactions.</p>"
  }
 },
 "MCQ-07": {
  "answer": "D",
  "page": 7,
  "why": "<p>Let the final radius be <span class=\"fl-inline\">a</span>. Within radius <span class=\"fl-inline\">r</span>, uniform density gives <span class=\"fl-inline\">q(r)=Q(r/a)^3</span>. Adding a shell <span class=\"fl-inline\">dq</span> costs <span class=\"fl-inline\">kq(r)\\,dq/r</span>, where <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. Integration gives <span class=\"fl-inline\">U=3kQ^2/(5a)</span>.</p>",
  "other": {
   "A": "<p>Like-signed shells repel and require positive work to assemble at any finite radius.</p>",
   "B": "<p>The radius is in the denominator when the specified total charge is held fixed.</p>",
   "C": "<p>A fixed density during expansion and a fixed total charge are different constraints.</p>"
  }
 },
 "MCQ-08": {
  "answer": "A",
  "page": 8,
  "why": "<p>With the total charge held fixed every separation grows in proportion to the radius. Each pair contribution falls inversely with that separation, so <span class=\"fl-inline\">U(2a)/U(a)=1/2</span>. Holding density fixed would change the total charge too.</p>",
  "other": {
   "B": "<p>The squared charge and inverse radius appear explicitly in the assembly energy.</p>",
   "C": "<p>As the sphere expands, electric forces can transfer the lost field energy into mechanical work.</p>",
   "D": "<p>The radius is in the denominator when the specified total charge is held fixed.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 8,
  "why": "<p>Outside the two spheres the fields are identical by Gauss’s law. A uniformly charged shell has zero field inside. The solid sphere has a nonzero interior field almost everywhere, so its extra interior field energy is positive.</p>",
  "other": {
   "B": "<p>Only the solid sphere has field energy inside the common outer radius.</p>",
   "C": "<p>The comparison assumes equal total charge, equal outer radius and specified radial profiles.</p>",
   "D": "<p>The two exterior energy contributions agree but their positive interior energy difference remains.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 9,
  "why": "<p>A shell of radius <span class=\"fl-inline\">a</span> has potential <span class=\"fl-inline\">kQ/a</span> at its surface and energy <span class=\"fl-inline\">kQ^2/(2a)</span>. Dividing the uniform solid sphere’s coefficient <span class=\"fl-inline\">3/5</span> by the shell’s <span class=\"fl-inline\">1/2</span> gives <span class=\"fl-inline\">6/5</span>. The excess is one fifth of the shell energy.</p>",
  "other": {
   "A": "<p>Only the solid sphere has field energy inside the common outer radius.</p>",
   "B": "<p>The extra energy equals the work required to move some charge inward against the repulsion.</p>",
   "D": "<p>The ratio cancels the shared charge and radius factors. Each separate energy still contains them.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 9,
  "why": "<p>At intermediate charge <span class=\"fl-inline\">q</span> the voltage is <span class=\"fl-inline\">q/C</span>. Moving an additional <span class=\"fl-inline\">dq</span> onto the capacitor requires work <span class=\"fl-inline\">(q/C)\\,dq</span>. Integrating from zero to <span class=\"fl-inline\">Q</span> gives <span class=\"fl-inline\">U=Q^2/(2C)</span>, the area under the voltage-versus-charge line.</p>",
  "other": {
   "A": "<p>Using the final voltage throughout gives the full enclosing rectangle, twice the triangular area.</p>",
   "B": "<p>A charged capacitor has a nonzero field between the plates and stores energy there.</p>",
   "C": "<p>The derivation assumes a linear capacitance with fixed geometry throughout charging.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 10,
  "why": "<p>The earliest increments go onto almost uncharged plates and cost little work. The voltage increases linearly from zero to <span class=\"fl-inline\">V=Q/C</span>, so the average voltage during reversible charging is <span class=\"fl-inline\">V/2</span>. Multiplication by <span class=\"fl-inline\">Q</span> gives the stored energy.</p>",
  "other": {
   "A": "<p>At constant capacitance, doubling the final charge quadruples the area under the charging curve.</p>",
   "C": "<p>Using the final voltage throughout gives the full enclosing rectangle, twice the triangular area.</p>",
   "D": "<p>A constant-voltage source can supply more energy than is stored, with the balance dissipated in the circuit.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 10,
  "why": "<p>Use the linear relation <span class=\"fl-inline\">Q=CV</span>. Replacing one factor of <span class=\"fl-inline\">Q</span> in <span class=\"fl-inline\">Q^2/(2C)</span> by <span class=\"fl-inline\">CV</span> gives <span class=\"fl-inline\">QV/2</span>. Replacing the remaining <span class=\"fl-inline\">Q</span> gives <span class=\"fl-inline\">CV^2/2</span>. No physical change has taken place.</p>",
  "other": {
   "A": "<p>Changing a plate separation requires knowing whether the plates remain connected to a source.</p>",
   "B": "<p>The expressions are algebraically identical whenever the same state satisfies <span class=\"fl-inline\">Q=CV</span>.</p>",
   "C": "<p>All three expressions are positive for finite positive capacitance and nonzero voltage.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 11,
  "why": "<p>For an isolated capacitor write <span class=\"fl-inline\">Q^2/(2C)</span> to see how changing <span class=\"fl-inline\">C</span> affects energy at fixed <span class=\"fl-inline\">Q</span>. With a voltage source attached, <span class=\"fl-inline\">CV^2/2</span> displays the change at fixed <span class=\"fl-inline\">V</span>. Include source work when inferring a mechanical force.</p>",
  "other": {
   "A": "<p>The field energy is the same in each description. The external energy exchange depends on the process.</p>",
   "B": "<p>Stored energy depends on capacitance, which in turn depends on the conductors’ geometry.</p>",
   "D": "<p>The expressions are algebraically identical whenever the same state satisfies <span class=\"fl-inline\">Q=CV</span>.</p>"
  }
 },
 "MCQ-15": {
  "answer": "A",
  "page": 12,
  "why": "<p>Let <span class=\"fl-inline\">x</span> increase in the chosen positive direction. With no charge supplied from outside, electric work <span class=\"fl-inline\">F_x\\,dx</span> comes out of stored energy. Therefore <span class=\"fl-inline\">F_x=-(\\partial U/\\partial x)_Q</span>. The sign follows from energy balance.</p>",
  "other": {
   "B": "<p>For parallel plates the slope of energy versus gap is finite at nonzero charge.</p>",
   "C": "<p>If a source supplies charge during the motion, it also contributes work to the balance.</p>",
   "D": "<p>The positive energy slope gives the external holding force in a slow displacement.</p>"
  }
 },
 "MCQ-16": {
  "answer": "A",
  "page": 12,
  "why": "<p>A small displacement in the force direction gives positive electric work and a decrease in stored energy. For parallel plates <span class=\"fl-inline\">C=\\epsilon_0 A/x</span> with gap <span class=\"fl-inline\">x</span>. Then <span class=\"fl-inline\">U=Q^2x/(2\\epsilon_0 A)</span> increases with gap, so the electric force closes the gap.</p>",
  "other": {
   "B": "<p>The positive energy slope gives the external holding force in a slow displacement.</p>",
   "C": "<p>Mechanical energy gained by the plates accounts for the drop in stored electric energy.</p>",
   "D": "<p>The fixed-charge force for large parallel plates scales as <span class=\"fl-inline\">Q^2/A</span> even where it is gap-independent.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 13,
  "why": "<p>Since <span class=\"fl-inline\">Q=CV</span>, an increase <span class=\"fl-inline\">dC</span> at fixed voltage requires a charge transfer <span class=\"fl-inline\">dQ=V\\,dC</span>. The battery supplies <span class=\"fl-inline\">V\\,dQ=V^2\\,dC</span>, while the increase in field energy is only <span class=\"fl-inline\">V^2\\,dC/2</span>.</p>",
  "other": {
   "B": "<p>The battery supplies charge as the gap closes. The opposite charges on the plates still attract.</p>",
   "C": "<p>Fixed voltage is maintained by an external source, and that condition determines its work.</p>",
   "D": "<p>A change in capacitance at nonzero fixed voltage generally requires nonzero charge transfer.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 13,
  "why": "<p>Subtract the field energy increase from the battery work. The balance <span class=\"fl-inline\">V^2\\,dC/2</span> is positive mechanical work when the capacitance grows. Since bringing parallel plates closer increases capacitance, the force remains attractive.</p>",
  "other": {
   "A": "<p>For a given capacitance change the mechanical work is proportional to the square of voltage.</p>",
   "B": "<p>Battery work equals the sum of the increase in stored energy and the mechanical output.</p>",
   "D": "<p>The battery supplies charge as the gap closes. The opposite charges on the plates still attract.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 14,
  "why": "<p>A charged surface element feels the field from all other charges. Remove its own sheet field by averaging the fields just inside and outside. The interior field is zero, so the effective field is <span class=\"fl-inline\">E/2</span>. Multiplying by <span class=\"fl-inline\">\\sigma=\\epsilon_0 E</span> gives the outward pressure.</p>",
  "other": {
   "A": "<p>The zero interior field and the surface jump condition are essential to the average-field argument.</p>",
   "B": "<p>Using the full outside field makes the surface element act on itself and doubles the force.</p>",
   "D": "<p>A nonzero field immediately outside the conductor exerts a finite normal stress.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 14,
  "why": "<p>Moving a large plate by a small distance sweeps out a volume equal to area times displacement. At fixed charge the field stays constant. The energy change per swept volume is <span class=\"fl-inline\">\\epsilon_0 E^2/2</span>, just the force per area in magnitude.</p>",
  "other": {
   "B": "<p>Equating work per swept volume to field energy density is a direct use of energy conservation.</p>",
   "C": "<p>The pressure quadruples when the local electric field doubles.</p>",
   "D": "<p>Using the full outside field makes the surface element act on itself and doubles the force.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 15,
  "why": "<p>Distant like-ion terms partially offset nearest attraction. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: Distant like-ion terms partially offset nearest attraction. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "B": "<p>This option says \"Every neighboring pair contributes attraction.\" That conflicts with the controlling principle: Distant like-ion terms partially offset nearest attraction. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: Distant like-ion terms partially offset nearest attraction. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 16,
  "why": "<p>Distant like-ion terms partially offset nearest attraction. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: Distant like-ion terms partially offset nearest attraction. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: Distant like-ion terms partially offset nearest attraction. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"Every neighboring pair contributes attraction.\" That conflicts with the controlling principle: Distant like-ion terms partially offset nearest attraction. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 16,
  "why": "<p>Factor the nearest-neighbor Coulomb scale from the geometric sum. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"It is a universal value for every ionic solid.\" That conflicts with the controlling principle: Factor the nearest-neighbor Coulomb scale from the geometric sum. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: Factor the nearest-neighbor Coulomb scale from the geometric sum. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: Factor the nearest-neighbor Coulomb scale from the geometric sum. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 17,
  "why": "<p>Factor the nearest-neighbor Coulomb scale from the geometric sum. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: Factor the nearest-neighbor Coulomb scale from the geometric sum. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "B": "<p>This option says \"It is a universal value for every ionic solid.\" That conflicts with the controlling principle: Factor the nearest-neighbor Coulomb scale from the geometric sum. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: Factor the nearest-neighbor Coulomb scale from the geometric sum. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 17,
  "why": "<p>Compressibility probes curvature near the minimum. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: Compressibility probes curvature near the minimum. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: Compressibility probes curvature near the minimum. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"Pure Coulomb attraction creates a stable minimum by itself.\" That conflicts with the controlling principle: Compressibility probes curvature near the minimum. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 18,
  "why": "<p>Compressibility probes curvature near the minimum. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"Pure Coulomb attraction creates a stable minimum by itself.\" That conflicts with the controlling principle: Compressibility probes curvature near the minimum. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "B": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: Compressibility probes curvature near the minimum. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: Compressibility probes curvature near the minimum. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 19,
  "why": "<p>Compare corresponding quantum states and remove rest-mass differences. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: Compare corresponding quantum states and remove rest-mass differences. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "B": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: Compare corresponding quantum states and remove rest-mass differences. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"They prove proton charge is zero.\" That conflicts with the controlling principle: Compare corresponding quantum states and remove rest-mass differences. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 19,
  "why": "<p>Compare corresponding quantum states and remove rest-mass differences. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: Compare corresponding quantum states and remove rest-mass differences. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: Compare corresponding quantum states and remove rest-mass differences. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"They prove proton charge is zero.\" That conflicts with the controlling principle: Compare corresponding quantum states and remove rest-mass differences. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 20,
  "why": "<p>The relative correction shrinks for large <i>Z</i>. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"It must use <i>Z<sup>2</sup>+Z</i>.\" That conflicts with the controlling principle: The relative correction shrinks for large <i>Z</i>. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "B": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: The relative correction shrinks for large <i>Z</i>. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: The relative correction shrinks for large <i>Z</i>. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 20,
  "why": "<p>The relative correction shrinks for large <i>Z</i>. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: The relative correction shrinks for large <i>Z</i>. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "B": "<p>This option says \"It must use <i>Z<sup>2</sup>+Z</i>.\" That conflicts with the controlling principle: The relative correction shrinks for large <i>Z</i>. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: The relative correction shrinks for large <i>Z</i>. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 21,
  "why": "<p>Volume, not radius, scales with nucleon count. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: Volume, not radius, scales with nucleon count. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"An eightfold mass number gives eight times the radius.\" That conflicts with the controlling principle: Volume, not radius, scales with nucleon count. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: Volume, not radius, scales with nucleon count. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 22,
  "why": "<p>Volume, not radius, scales with nucleon count. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "B": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: Volume, not radius, scales with nucleon count. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"An eightfold mass number gives eight times the radius.\" That conflicts with the controlling principle: Volume, not radius, scales with nucleon count. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: Volume, not radius, scales with nucleon count. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 22,
  "why": "<p>Transforming representations does not change the total. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "B": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: Transforming representations does not change the total. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: Transforming representations does not change the total. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"Charge-free space can never contain energy.\" That conflicts with the controlling principle: Transforming representations does not change the total. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 23,
  "why": "<p>Transforming representations does not change the total. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: Transforming representations does not change the total. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "B": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: Transforming representations does not change the total. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"Charge-free space can never contain energy.\" That conflicts with the controlling principle: Transforming representations does not change the total. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 23,
  "why": "<p>Energy density is tied to field magnitude, not local source density. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "B": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: Energy density is tied to field magnitude, not local source density. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"Only points with nonzero <i>ρ</i> contribute.\" That conflicts with the controlling principle: Energy density is tied to field magnitude, not local source density. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: Energy density is tied to field magnitude, not local source density. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 24,
  "why": "<p>Energy density is tied to field magnitude, not local source density. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: Energy density is tied to field magnitude, not local source density. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: Energy density is tied to field magnitude, not local source density. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"Only points with nonzero <i>ρ</i> contribute.\" That conflicts with the controlling principle: Energy density is tied to field magnitude, not local source density. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 24,
  "why": "<p>Estimate potential, gradient, and area scaling at the boundary. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "B": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: Estimate potential, gradient, and area scaling at the boundary. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: Estimate potential, gradient, and area scaling at the boundary. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"Every divergence integral is automatically zero.\" That conflicts with the controlling principle: Estimate potential, gradient, and area scaling at the boundary. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 25,
  "why": "<p>Estimate potential, gradient, and area scaling at the boundary. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "B": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: Estimate potential, gradient, and area scaling at the boundary. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: Estimate potential, gradient, and area scaling at the boundary. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"Every divergence integral is automatically zero.\" That conflicts with the controlling principle: Estimate potential, gradient, and area scaling at the boundary. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 26,
  "why": "<p>Distinguish stored density from dynamical flux. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"Static electrostatics alone supplies the full wave energy-flux law.\" That conflicts with the controlling principle: Distinguish stored density from dynamical flux. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "B": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: Distinguish stored density from dynamical flux. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: Distinguish stored density from dynamical flux. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 26,
  "why": "<p>Distinguish stored density from dynamical flux. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: Distinguish stored density from dynamical flux. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "B": "<p>This option says \"Static electrostatics alone supplies the full wave energy-flux law.\" That conflicts with the controlling principle: Distinguish stored density from dynamical flux. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: Distinguish stored density from dynamical flux. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 27,
  "why": "<p>Inspect inner and outer limits separately. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: Inspect inner and outer limits separately. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "B": "<p>This option says \"The divergence comes from infinite distance.\" That conflicts with the controlling principle: Inspect inner and outer limits separately. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: Inspect inner and outer limits separately. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 27,
  "why": "<p>Inspect inner and outer limits separately. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: Inspect inner and outer limits separately. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: Inspect inner and outer limits separately. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"The divergence comes from infinite distance.\" That conflicts with the controlling principle: Inspect inner and outer limits separately. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 28,
  "why": "<p>The divergence is ultraviolet or short-distance. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: The divergence is ultraviolet or short-distance. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"Halving the cutoff halves energy.\" That conflicts with the controlling principle: The divergence is ultraviolet or short-distance. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: The divergence is ultraviolet or short-distance. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 28,
  "why": "<p>The divergence is ultraviolet or short-distance. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: The divergence is ultraviolet or short-distance. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"Halving the cutoff halves energy.\" That conflicts with the controlling principle: The divergence is ultraviolet or short-distance. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: The divergence is ultraviolet or short-distance. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 29,
  "why": "<p>Regularization exposes, but does not explain, short-distance sensitivity. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: Regularization exposes, but does not explain, short-distance sensitivity. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "B": "<p>This option says \"It proves an elementary charge has that radius.\" That conflicts with the controlling principle: Regularization exposes, but does not explain, short-distance sensitivity. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: Regularization exposes, but does not explain, short-distance sensitivity. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 30,
  "why": "<p>Regularization exposes, but does not explain, short-distance sensitivity. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "B": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: Regularization exposes, but does not explain, short-distance sensitivity. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"It proves an elementary charge has that radius.\" That conflicts with the controlling principle: Regularization exposes, but does not explain, short-distance sensitivity. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: Regularization exposes, but does not explain, short-distance sensitivity. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 30,
  "why": "<p>Use unit checks to compare charge and field ledgers. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"Field squared alone always has joule units.\" That conflicts with the controlling principle: Use unit checks to compare charge and field ledgers. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: Use unit checks to compare charge and field ledgers. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: Use unit checks to compare charge and field ledgers. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 31,
  "why": "<p>Use unit checks to compare charge and field ledgers. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: Use unit checks to compare charge and field ledgers. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "B": "<p>This option says \"Field squared alone always has joule units.\" That conflicts with the controlling principle: Use unit checks to compare charge and field ledgers. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: Use unit checks to compare charge and field ledgers. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 31,
  "why": "<p>Apparent paradoxes often signal an omitted account. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"The result is zero for every geometry and charge choice.\" That conflicts with the controlling principle: Apparent paradoxes often signal an omitted account. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "B": "<p>This option says \"No boundary condition or constraint is ever needed.\" That conflicts with the controlling principle: Apparent paradoxes often signal an omitted account. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"Every external reservoir may be ignored without consequence.\" That conflicts with the controlling principle: Apparent paradoxes often signal an omitted account. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 32,
  "why": "<p>Apparent paradoxes often signal an omitted account. The option states the governing idea under the constraint named in the question. It also survives charge-scaling, dimensional, and limiting-case checks.</p>",
  "other": {
   "A": "<p>This option says \"Every external reservoir may be ignored without consequence.\" That conflicts with the controlling principle: Apparent paradoxes often signal an omitted account. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "C": "<p>This option says \"The result must be independent of charge, distance, and geometry.\" That conflicts with the controlling principle: Apparent paradoxes often signal an omitted account. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>",
   "D": "<p>This option says \"The conclusion becomes impossible because electrostatic energy is not conserved.\" That conflicts with the controlling principle: Apparent paradoxes often signal an omitted account. It either deletes a needed energy account, changes the constraint, loses a scale factor, or claims an unphysical universality.</p>"
  }
 },
 "FRQ-01": {
  "page": 33,
  "why": "<p><b>(a)</b> Use <i>U=Σ<sub>i&lt;j</sub>q<sub>i</sub>q<sub>j</sub>/(4πε<sub>0</sub>r<sub>ij</sub>)</i> with zero at infinite separation.</p><p><b>(b)</b> List the three distinct pairs and add their signed terms; do not combine distances before signs are assigned.</p><p><b>(c)</b> Bringing charges in a different order rearranges intermediate work but includes the same unordered pairs, so the final total is unchanged.</p><p><b>(d)</b> Ideal point self-terms are absent; adding field self-energy requires a finite structure or a declared regularization.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use <i>U=Σ<sub>i&lt;j</sub>q<sub>i</sub>q<sub>j</sub>/(4πε<sub>0</sub>r<sub>ij</sub>)</i> with zero at infinite separation.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: List the three distinct pairs and add their signed terms; do not combine distances before signs are assigned.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Bringing charges in a different order rearranges intermediate work but includes the same unordered pairs, so the final total is unchanged.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Ideal point self-terms are absent; adding field self-energy requires a finite structure or a declared regularization.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-02": {
  "page": 33,
  "why": "<p><b>(a)</b> Total potential makes every pair appear from each endpoint, so one half removes duplication.</p><p><b>(b)</b> Separate each cloud's self-energy and the cross term; the cross term is their mutual interaction and changes with separation.</p><p><b>(c)</b> Adding a constant changes the integral by one half times that constant times total charge; for zero net charge the result is unchanged.</p><p><b>(d)</b> A density approaching an ideal point can generate an infinite self-energy even though mutual energies remain finite.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Total potential makes every pair appear from each endpoint, so one half removes duplication.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Separate each cloud's self-energy and the cross term; the cross term is their mutual interaction and changes with separation.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Adding a constant changes the integral by one half times that constant times total charge; for zero net charge the result is unchanged.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: A density approaching an ideal point can generate an infinite self-energy even though mutual energies remain finite.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-03": {
  "page": 34,
  "why": "<p><b>(a)</b> For uniform density, <i>Q<sub>r</sub>=Q(r/a)<sup>3</sup></i> and <i>dQ=3Qr<sup>2</sup>dr/a<sup>3</sup></i>.</p><p><b>(b)</b> Insert into <i>dU=Q<sub>r</sub> dQ/(4πε<sub>0</sub>r)</i> and integrate <i>r<sup>4</sup></i> from zero to <i>a</i>.</p><p><b>(c)</b> The result is <i>U=(3/5)Q<sup>2</sup>/(4πε<sub>0</sub>a)</i>.</p><p><b>(d)</b> A surface shell gives coefficient one half, so uniform volume charge has energy larger by factor <i>6/5</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: For uniform density, <i>Q<sub>r</sub>=Q(r/a)<sup>3</sup></i> and <i>dQ=3Qr<sup>2</sup>dr/a<sup>3</sup></i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Insert into <i>dU=Q<sub>r</sub> dQ/(4πε<sub>0</sub>r)</i> and integrate <i>r<sup>4</sup></i> from zero to <i>a</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The result is <i>U=(3/5)Q<sup>2</sup>/(4πε<sub>0</sub>a)</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: A surface shell gives coefficient one half, so uniform volume charge has energy larger by factor <i>6/5</i>.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-04": {
  "page": 35,
  "why": "<p><b>(a)</b> Use <i>dU=V(q)dq=(q/C)dq</i> and integrate from zero to <i>Q</i>.</p><p><b>(b)</b> Substitute <i>Q=CV</i> to obtain <i>QV/2</i> and <i>CV<sup>2</sup>/2</i>.</p><p><b>(c)</b> Insert SI values, square voltage before multiplying, and report joules with sensible significant figures.</p><p><b>(d)</b> Capacitance is linear and fixed during charging, the process is quasistatic, and dissipative losses are excluded from stored energy.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use <i>dU=V(q)dq=(q/C)dq</i> and integrate from zero to <i>Q</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Substitute <i>Q=CV</i> to obtain <i>QV/2</i> and <i>CV<sup>2</sup>/2</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Insert SI values, square voltage before multiplying, and report joules with sensible significant figures.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Capacitance is linear and fixed during charging, the process is quasistatic, and dissipative losses are excluded from stored energy.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-05": {
  "page": 36,
  "why": "<p><b>(a)</b> For ideal plates, <i>C=ε<sub>0</sub>A/d</i> and <i>U=Q<sup>2</sup>d/(2ε<sub>0</sub>A)</i>.</p><p><b>(b)</b> Electric force is minus the derivative with respect to increasing separation, so it points toward smaller <i>d</i> and has magnitude <i>Q<sup>2</sup>/(2ε<sub>0</sub>A)</i>.</p><p><b>(c)</b> Using <i>σ=Q/A</i> and <i>E=σ/ε<sub>0</sub></i>, obtain <i>F/A=σ<sup>2</sup>/(2ε<sub>0</sub>)=ε<sub>0</sub>E<sup>2</sup>/2</i>.</p><p><b>(d)</b> Finite plates have fringe fields and nonuniform surface charge; the ideal result improves when separation is small compared with plate dimensions.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: For ideal plates, <i>C=ε<sub>0</sub>A/d</i> and <i>U=Q<sup>2</sup>d/(2ε<sub>0</sub>A)</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Electric force is minus the derivative with respect to increasing separation, so it points toward smaller <i>d</i> and has magnitude <i>Q<sup>2</sup>/(2ε<sub>0</sub>A)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Using <i>σ=Q/A</i> and <i>E=σ/ε<sub>0</sub></i>, obtain <i>F/A=σ<sup>2</sup>/(2ε<sub>0</sub>)=ε<sub>0</sub>E<sup>2</sup>/2</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Finite plates have fringe fields and nonuniform surface charge; the ideal result improves when separation is small compared with plate dimensions.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-06": {
  "page": 37,
  "why": "<p><b>(a)</b> At fixed voltage, <i>dU<sub>cap</sub>=V<sup>2</sup>dC/2</i>.</p><p><b>(b)</b> Charge change is <i>dQ=VdC</i>, so ideal source work delivered is <i>VdQ=V<sup>2</sup>dC</i>.</p><p><b>(c)</b> The difference goes to mechanical work by the field; external reversible work is negative one half <i>V<sup>2</sup>dC</i> when capacitance increases.</p><p><b>(d)</b> Differentiating capacitor energy alone treats an open subsystem. Including the source preserves the same attractive force direction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: At fixed voltage, <i>dU<sub>cap</sub>=V<sup>2</sup>dC/2</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Charge change is <i>dQ=VdC</i>, so ideal source work delivered is <i>VdQ=V<sup>2</sup>dC</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The difference goes to mechanical work by the field; external reversible work is negative one half <i>V<sup>2</sup>dC</i> when capacitance increases.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Differentiating capacitor energy alone treats an open subsystem. Including the source preserves the same attractive force direction.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-07": {
  "page": 37,
  "why": "<p><b>(a)</b> The field changes from zero inside to <i>E=σ/ε<sub>0</sub></i> outside; the layer feels the average <i>E/2</i>, giving <i>p=σ E/2</i>.</p><p><b>(b)</b> Substitution yields <i>p=σ<sup>2</sup>/(2ε<sub>0</sub>)=ε<sub>0</sub>E<sup>2</sup>/2=u<sub>E</sub></i>.</p><p><b>(c)</b> Square the stated field, multiply by permittivity, divide by two, and report pascals because joules per cubic meter equals pascals.</p><p><b>(d)</b> Dynamics, dielectric media, tangential stress, curvature at microscopic scale, or nearby external fields may require a Maxwell-stress treatment.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The field changes from zero inside to <i>E=σ/ε<sub>0</sub></i> outside; the layer feels the average <i>E/2</i>, giving <i>p=σ E/2</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Substitution yields <i>p=σ<sup>2</sup>/(2ε<sub>0</sub>)=ε<sub>0</sub>E<sup>2</sup>/2=u<sub>E</sub></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Square the stated field, multiply by permittivity, divide by two, and report pascals because joules per cubic meter equals pascals.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Dynamics, dielectric media, tangential stress, curvature at microscopic scale, or nearby external fields may require a Maxwell-stress treatment.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-08": {
  "page": 38,
  "why": "<p><b>(a)</b> Opposite nearest neighbors attract and contribute negatively; like-ion shells contribute positively at larger distances.</p><p><b>(b)</b> Factor <i>e<sup>2</sup>/(4πε<sub>0</sub>a)</i>; the remaining signed geometric sum is <i>-α</i>.</p><p><b>(c)</b> Multiply the supplied Coulomb scale by <i>-α</i>, keeping energy per ion pair conventions explicit.</p><p><b>(d)</b> Short-range repulsion, ionic deformation, polarization, and lattice vibration shift pure Coulomb binding toward experiment.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Opposite nearest neighbors attract and contribute negatively; like-ion shells contribute positively at larger distances.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Factor <i>e<sup>2</sup>/(4πε<sub>0</sub>a)</i>; the remaining signed geometric sum is <i>-α</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Multiply the supplied Coulomb scale by <i>-α</i>, keeping energy per ion pair conventions explicit.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Short-range repulsion, ionic deformation, polarization, and lattice vibration shift pure Coulomb binding toward experiment.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-09": {
  "page": 39,
  "why": "<p><b>(a)</b> The first term attracts and becomes more negative as spacing shrinks; the steeper positive term prevents collapse.</p><p><b>(b)</b> Set <i>dU/da=A/a<sup>2</sup>-nB/a<sup>n+1</sup>=0</i>, so <i>A a<sup>n-1</sup>=nB</i> at equilibrium.</p><p><b>(c)</b> The positive second derivative at equilibrium sets stiffness; larger curvature corresponds to lower compressibility.</p><p><b>(d)</b> Electron-cloud repulsion is quantum mechanical and not universally one inverse power; the form is phenomenological near equilibrium.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The first term attracts and becomes more negative as spacing shrinks; the steeper positive term prevents collapse.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Set <i>dU/da=A/a<sup>2</sup>-nB/a<sup>n+1</sup>=0</i>, so <i>A a<sup>n-1</sup>=nB</i> at equilibrium.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The positive second derivative at equilibrium sets stiffness; larger curvature corresponds to lower compressibility.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Electron-cloud repulsion is quantum mechanical and not universally one inverse power; the form is phenomenological near equilibrium.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-10": {
  "page": 40,
  "why": "<p><b>(a)</b> Approximate charge symmetry makes strong-interaction spectra similar when proton and neutron roles are exchanged.</p><p><b>(b)</b> Subtract the neutron-versus-proton-plus-electron rest-energy change before assigning the remaining offset to electrostatics.</p><p><b>(c)</b> Solve the chosen model <i>Δ U<sub>C</sub></i> proportional to <i>e<sup>2</sup>/(4πε<sub>0</sub>R)</i> for <i>R</i>, preserving the finite-<i>Z</i> factor.</p><p><b>(d)</b> Shell occupancy, deformation, state matching, charge-symmetry breaking, and nonuniform density limit the uniform-sphere inference.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Approximate charge symmetry makes strong-interaction spectra similar when proton and neutron roles are exchanged.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Subtract the neutron-versus-proton-plus-electron rest-energy change before assigning the remaining offset to electrostatics.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Solve the chosen model <i>Δ U<sub>C</sub></i> proportional to <i>e<sup>2</sup>/(4πε<sub>0</sub>R)</i> for <i>R</i>, preserving the finite-<i>Z</i> factor.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Shell occupancy, deformation, state matching, charge-symmetry breaking, and nonuniform density limit the uniform-sphere inference.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-11": {
  "page": 41,
  "why": "<p><b>(a)</b> Each proton has <i>Z-1</i> distinct partners; removing self-pairs changes the continuum square to a distinct-particle factor.</p><p><b>(b)</b> The ratio to <i>Z<sup>2</sup></i> is <i>(Z-1)/Z</i>; insert the stated proton count.</p><p><b>(c)</b> Use <i>U<sub>C</sub></i> proportional to <i>Z(Z-1)/A<sup>1/3</sup></i> when the common radius law applies.</p><p><b>(d)</b> Coulomb cost grows rapidly with proton count and competes with short-range nuclear binding, influencing stability trends.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Each proton has <i>Z-1</i> distinct partners; removing self-pairs changes the continuum square to a distinct-particle factor.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The ratio to <i>Z<sup>2</sup></i> is <i>(Z-1)/Z</i>; insert the stated proton count.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use <i>U<sub>C</sub></i> proportional to <i>Z(Z-1)/A<sup>1/3</sup></i> when the common radius law applies.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Coulomb cost grows rapidly with proton count and competes with short-range nuclear binding, influencing stability trends.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-12": {
  "page": 41,
  "why": "<p><b>(a)</b> Use <i>ρ=-ε<sub>0</sub></i> ∇ <i><sup>2</sup>φ</i> in <i>U=½∫ρφ dV</i>.</p><p><b>(b)</b> Rewrite <i>φ</i> ∇ <i><sup>2</sup>φ=</i> ∇ <i>·(φ</i> ∇ <i>φ)-|</i> ∇ <i>φ|<sup>2</sup></i> and turn the divergence into a surface integral.</p><p><b>(c)</b> For localized sources, potential falls at least as <i>1/R</i>, gradient as <i>1/R<sup>2</sup></i>, and area as <i>R<sup>2</sup></i>, so the boundary term vanishes as <i>1/R</i>.</p><p><b>(d)</b> The remainder is <i>U=(ε<sub>0</sub>/2)∫|</i> ∇ <i>φ|<sup>2</sup>dV=(ε<sub>0</sub>/2)∫ E<sup>2</sup>dV</i>, so <i>u<sub>E</sub>=ε<sub>0</sub>E<sup>2</sup>/2</i>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use <i>ρ=-ε<sub>0</sub></i> ∇ <i><sup>2</sup>φ</i> in <i>U=½∫ρφ dV</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Rewrite <i>φ</i> ∇ <i><sup>2</sup>φ=</i> ∇ <i>·(φ</i> ∇ <i>φ)-|</i> ∇ <i>φ|<sup>2</sup></i> and turn the divergence into a surface integral.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: For localized sources, potential falls at least as <i>1/R</i>, gradient as <i>1/R<sup>2</sup></i>, and area as <i>R<sup>2</sup></i>, so the boundary term vanishes as <i>1/R</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The remainder is <i>U=(ε<sub>0</sub>/2)∫|</i> ∇ <i>φ|<sup>2</sup>dV=(ε<sub>0</sub>/2)∫ E<sup>2</sup>dV</i>, so <i>u<sub>E</sub>=ε<sub>0</sub>E<sup>2</sup>/2</i>.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-13": {
  "page": 42,
  "why": "<p><b>(a)</b> Neglecting edges, <i>E=V/d</i>, active volume is <i>Ad</i>, and <i>C=ε<sub>0</sub>A/d</i>.</p><p><b>(b)</b> Then <i>U=(ε<sub>0</sub>/2)(V<sup>2</sup>/d<sup>2</sup>)(Ad)=ε<sub>0</sub>AV<sup>2</sup>/(2d)</i>.</p><p><b>(c)</b> Replacing <i>ε<sub>0</sub>A/d</i> by <i>C</i> gives <i>CV<sup>2</sup>/2</i>.</p><p><b>(d)</b> Real fringe fields store additional energy outside the nominal plate volume and are already represented if actual capacitance is used.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Neglecting edges, <i>E=V/d</i>, active volume is <i>Ad</i>, and <i>C=ε<sub>0</sub>A/d</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Then <i>U=(ε<sub>0</sub>/2)(V<sup>2</sup>/d<sup>2</sup>)(Ad)=ε<sub>0</sub>AV<sup>2</sup>/(2d)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Replacing <i>ε<sub>0</sub>A/d</i> by <i>C</i> gives <i>CV<sup>2</sup>/2</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Real fringe fields store additional energy outside the nominal plate volume and are already represented if actual capacitance is used.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-14": {
  "page": 43,
  "why": "<p><b>(a)</b> Retain <i>U=(ε<sub>0</sub>/2)∫ E<sup>2</sup>dV-(ε<sub>0</sub>/2)∮ φ</i> ∇ <i>φ· d</i> <b><i>a</i></b> with the stated convention.</p><p><b>(b)</b> The outward normal fixes the sign; reversing normal or moving terms changes appearance but not the physical equality.</p><p><b>(c)</b> A finite simulation box with imposed nonzero potential, an infinite uniform field, or periodic sources can retain a significant boundary contribution.</p><p><b>(d)</b> Compute charge-form and field-form energy plus surface term on successively larger domains and verify convergence.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Retain <i>U=(ε<sub>0</sub>/2)∫ E<sup>2</sup>dV-(ε<sub>0</sub>/2)∮ φ</i> ∇ <i>φ· d</i> <b><i>a</i></b> with the stated convention.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The outward normal fixes the sign; reversing normal or moving terms changes appearance but not the physical equality.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: A finite simulation box with imposed nonzero potential, an infinite uniform field, or periodic sources can retain a significant boundary contribution.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Compute charge-form and field-form energy plus surface term on successively larger domains and verify convergence.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-15": {
  "page": 44,
  "why": "<p><b>(a)</b> Global conservation compares total energy at times; local conservation accounts for changes through flux and work in each region.</p><p><b>(b)</b> A field description locates energy in empty space and prepares for electromagnetic waves that transport it.</p><p><b>(c)</b> Mass-energy equivalence makes energy location relevant to where gravitational sources are assigned, though full gravitational treatment is beyond this model.</p><p><b>(d)</b> Static electrostatics gives stored density but not the complete time-dependent energy-flow law; Maxwell dynamics is required.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Global conservation compares total energy at times; local conservation accounts for changes through flux and work in each region.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: A field description locates energy in empty space and prepares for electromagnetic waves that transport it.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Mass-energy equivalence makes energy location relevant to where gravitational sources are assigned, though full gravitational treatment is beyond this model.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Static electrostatics gives stored density but not the complete time-dependent energy-flow law; Maxwell dynamics is required.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-16": {
  "page": 45,
  "why": "<p><b>(a)</b> For <i>E=q/(4πε<sub>0</sub>r<sup>2</sup>)</i>, <i>u<sub>E</sub>=q<sup>2</sup>/(32π<sup>2</sup>ε<sub>0</sub>r<sup>4</sup>)</i>.</p><p><b>(b)</b> Multiplying by <i>4π r<sup>2</sup>dr</i> and integrating from <i>r<sub>c</sub></i> to infinity gives <i>q<sup>2</sup>/(8πε<sub>0</sub>r<sub>c</sub>)</i>.</p><p><b>(c)</b> The outer contribution vanishes; the expression grows without bound as the inner cutoff tends to zero.</p><p><b>(d)</b> A charged shell of radius <i>a</i> has the same exterior energy and is finite because the field is zero inside.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: For <i>E=q/(4πε<sub>0</sub>r<sup>2</sup>)</i>, <i>u<sub>E</sub>=q<sup>2</sup>/(32π<sup>2</sup>ε<sub>0</sub>r<sup>4</sup>)</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Multiplying by <i>4π r<sup>2</sup>dr</i> and integrating from <i>r<sub>c</sub></i> to infinity gives <i>q<sup>2</sup>/(8πε<sub>0</sub>r<sub>c</sub>)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The outer contribution vanishes; the expression grows without bound as the inner cutoff tends to zero.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: A charged shell of radius <i>a</i> has the same exterior energy and is finite because the field is zero inside.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-17": {
  "page": 45,
  "why": "<p><b>(a)</b> The shell coefficient on the standard scale is one half; uniform volume charge gives three fifths.</p><p><b>(b)</b> The internal field and pair-separation distribution differ, so their finite self-energies differ even for equal total charge and outer radius.</p><p><b>(c)</b> Both grow as <i>1/a</i> and diverge as radius approaches zero.</p><p><b>(d)</b> A finite model makes the integral calculable and shows sensitivity. It does not prove an elementary particle has the assumed classical structure.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The shell coefficient on the standard scale is one half; uniform volume charge gives three fifths.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The internal field and pair-separation distribution differ, so their finite self-energies differ even for equal total charge and outer radius.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Both grow as <i>1/a</i> and diverge as radius approaches zero.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: A finite model makes the integral calculable and shows sensitivity. It does not prove an elementary particle has the assumed classical structure.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-18": {
  "page": 46,
  "why": "<p><b>(a)</b> Use calibrated displacement, force, capacitance, voltage, and charge measurements with slow motion and known geometry.</p><p><b>(b)</b> Disconnect after charging for fixed <i>Q</i>; use a regulated source for fixed <i>V</i>. Predict the same force direction but different charge and field paths.</p><p><b>(c)</b> Record current and integrate <i>V I dt</i> during fixed-voltage displacement to quantify source work.</p><p><b>(d)</b> Control fringe fields, leakage, alignment, vibration, speed dependence, meter loading, and capacitance calibration; reverse the motion to test hysteresis.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use calibrated displacement, force, capacitance, voltage, and charge measurements with slow motion and known geometry.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Disconnect after charging for fixed <i>Q</i>; use a regulated source for fixed <i>V</i>. Predict the same force direction but different charge and field paths.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Record current and integrate <i>V I dt</i> during fixed-voltage displacement to quantify source work.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Control fringe fields, leakage, alignment, vibration, speed dependence, meter loading, and capacitance calibration; reverse the motion to test hysteresis.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-19": {
  "page": 47,
  "why": "<p><b>(a)</b> Both use <i>e<sup>2</sup>/(4πε<sub>0</sub>r)</i> times a dimensionless geometry and pair-count factor.</p><p><b>(b)</b> An ionic lattice alternates charges and binds electrostatically; a nucleus contains repelling protons while strong interactions provide binding. Repulsive corrections stabilize the lattice, whereas Coulomb is itself a destabilizing correction in nuclei.</p><p><b>(c)</b> Crystal spacing, heat of dissociation, and compressibility test lattice models; mirror-level shifts and scattering radii test nuclear estimates.</p><p><b>(d)</b> Use the simplest shared law but do not transfer the surrounding constitutive physics from one system to another.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Both use <i>e<sup>2</sup>/(4πε<sub>0</sub>r)</i> times a dimensionless geometry and pair-count factor.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: An ionic lattice alternates charges and binds electrostatically; a nucleus contains repelling protons while strong interactions provide binding. Repulsive corrections stabilize the lattice, whereas Coulomb is itself a destabilizing correction in nuclei.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Crystal spacing, heat of dissociation, and compressibility test lattice models; mirror-level shifts and scattering radii test nuclear estimates.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use the simplest shared law but do not transfer the surrounding constitutive physics from one system to another.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-20": {
  "page": 48,
  "why": "<p><b>(a)</b> Use pair sums for few charges, capacitance for conductor geometry, lattice sums for periodic ions, and field density for spatial localization or wave preparation.</p><p><b>(b)</b> Ordered charge or potential summation counts pairs twice; surface force also needs the average field rather than full self-field.</p><p><b>(c)</b> At fixed voltage, ignoring battery work makes the mechanical force appear inconsistent with attraction.</p><p><b>(d)</b> Applying field self-energy to an ideal point charge integrates to zero radius and diverges; state a finite distribution or cutoff and its limitations.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use pair sums for few charges, capacitance for conductor geometry, lattice sums for periodic ions, and field density for spatial localization or wave preparation.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Ordered charge or potential summation counts pairs twice; surface force also needs the average field rather than full self-field.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: At fixed voltage, ignoring battery work makes the mechanical force appear inconsistent with attraction.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Applying field self-energy to an ideal point charge integrates to zero radius and diverges; state a finite distribution or cutoff and its limitations.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 }
});
