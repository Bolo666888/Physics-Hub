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
  "why": "<p>In an alternating lattice each ion is surrounded first by neighbors of the opposite sign. Further shells can add repulsion. Summing the signed interactions in neutral groups gives a negative total for a bound ionic lattice relative to free ions at infinity.</p>",
  "other": {
   "A": "<p>The reference is separated ions and the lattice sum must respect the arrangement of both signs.</p>",
   "B": "<p>Like charges occur in more distant shells and add repulsive terms to the sum.</p>",
   "D": "<p>Neutrality cancels net charge but does not cancel interactions at different distances.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 16,
  "why": "<p>Take the separated ions as the zero of energy. If the lattice energy is <span class=\"fl-inline\">-B</span> with <span class=\"fl-inline\">B&gt;0</span>, separating the ions reversibly requires a positive input <span class=\"fl-inline\">B</span>. This is the electrostatic contribution to binding. Short-range forces also affect the actual binding energy.</p>",
  "other": {
   "A": "<p>The magnitude of the binding scale contains the squared ionic charge divided by the spacing.</p>",
   "C": "<p>The released binding energy can leave through vibrations or radiation when the lattice forms.</p>",
   "D": "<p>Like charges occur in more distant shells and add repulsive terms to the sum.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 16,
  "why": "<p>Factor out the energy scale <span class=\"fl-inline\">q^2/(4\\pi\\epsilon_0 a)</span>, where <span class=\"fl-inline\">a</span> is the nearest-neighbor spacing. Each remaining contribution depends on the sign, number of ions and distance in units of <span class=\"fl-inline\">a</span>. Their signed sum determines the Madelung constant.</p>",
  "other": {
   "A": "<p>Different structures have different shell populations and relative distances even for equal charge magnitudes.</p>",
   "C": "<p>Positive and negative shells generally lie at unequal distances and need not cancel.</p>",
   "D": "<p>A lattice geometry, distance convention and consistent summation over neutral material are needed.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 17,
  "why": "<p>Uniform expansion multiplies all distances and <span class=\"fl-inline\">a</span> by the same factor, leaving each ratio unchanged. Changing the crystal structure can change both the coordination number and the distance ratios, so the dimensionless constant can change.</p>",
  "other": {
   "A": "<p>The dimensionless geometric factor is compatible with energy conservation during a structural change.</p>",
   "B": "<p>Different structures have different shell populations and relative distances even for equal charge magnitudes.</p>",
   "D": "<p>Factoring out the charge and length scales still leaves a dependence on relative positions.</p>"
  }
 },
 "MCQ-25": {
  "answer": "B",
  "page": 17,
  "why": "<p>A purely attractive term <span class=\"fl-inline\">-A/a</span> decreases without bound as the spacing <span class=\"fl-inline\">a</span> shrinks. A repulsive term growing faster at small <span class=\"fl-inline\">a</span>, for example <span class=\"fl-inline\">B/a^n</span> with <span class=\"fl-inline\">B&gt;0</span> and <span class=\"fl-inline\">n&gt;1</span>, can turn the curve upward and produce a finite minimum.</p>",
  "other": {
   "A": "<p>Equilibrium depends on the signs, strengths and distance dependence of the two terms.</p>",
   "C": "<p>A zero derivative at one spacing does not imply zero energy or zero force everywhere.</p>",
   "D": "<p>The derivative of <span class=\"fl-inline\">-A/a</span> is positive at every finite spacing for <span class=\"fl-inline\">A&gt;0</span> and cannot vanish.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 18,
  "why": "<p>At the equilibrium spacing <span class=\"fl-inline\">a_0</span>, the derivative vanishes, giving <span class=\"fl-inline\">Aa_0^{n-1}=nB</span>. The curvature there is <span class=\"fl-inline\">(n-1)A/a_0^3&gt;0</span>. A small compression now gives an outward force, while a small expansion gives an inward one.</p>",
  "other": {
   "A": "<p>The derivative of <span class=\"fl-inline\">-A/a</span> is positive at every finite spacing for <span class=\"fl-inline\">A&gt;0</span> and cannot vanish.</p>",
   "B": "<p>Changing the relative strength of repulsion and attraction shifts the equilibrium spacing.</p>",
   "C": "<p>A conservative potential with a minimum describes stable oscillations while conserving total mechanical energy.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 19,
  "why": "<p>Mirror nuclei exchange proton and neutron numbers while keeping the total nucleon count fixed. Closely matching excitation patterns imply that much of the internal interaction changes little under that exchange. A different proton count still changes the electrostatic repulsion.</p>",
  "other": {
   "A": "<p>Similar spacings do not imply a zero difference between the absolute energies.</p>",
   "B": "<p>One must identify corresponding nuclear states and specify the contributions included in the mass comparison.</p>",
   "C": "<p>Electrical repulsion can shift a whole spectrum without destroying the similarity of its level spacings.</p>"
  }
 },
 "MCQ-28": {
  "answer": "B",
  "page": 19,
  "why": "<p>Align corresponding levels and compare their spacings separately from the displacement of the whole pattern. Correcting the absolute mass difference for the proton-neutron rest-mass change lets the remaining offset probe Coulomb energy, subject to smaller nuclear corrections.</p>",
  "other": {
   "A": "<p>Each nucleus has its own energy spectrum. Comparing the spectra involves no failure of conservation.</p>",
   "C": "<p>The number of charged pairs and their spatial distribution affect the Coulomb offset.</p>",
   "D": "<p>Electrical repulsion can shift a whole spectrum without destroying the similarity of its level spacings.</p>"
  }
 },
 "MCQ-29": {
  "answer": "D",
  "page": 20,
  "why": "<p>With <span class=\"fl-inline\">Z</span> protons, each can be paired with <span class=\"fl-inline\">Z-1</span> others. This counts each pair in both orders, so there are <span class=\"fl-inline\">Z(Z-1)/2</span> distinct pairs. A uniform-sphere estimate of the mutual energy therefore scales as <span class=\"fl-inline\">Z(Z-1)</span>.</p>",
  "other": {
   "A": "<p>The expression <span class=\"fl-inline\">Z^2+Z</span> predicts a nonzero mutual energy even for an isolated proton.</p>",
   "B": "<p>The counting convention explicitly excludes a proton’s interaction with itself.</p>",
   "C": "<p>Two protons already form one distinct electrostatic pair with positive mutual energy.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 20,
  "why": "<p>Test <span class=\"fl-inline\">Z=1</span>. There are no other protons to repel the single proton, so the mutual contribution must vanish. The factor <span class=\"fl-inline\">Z(Z-1)</span> passes this test and approaches <span class=\"fl-inline\">Z^2</span> in relative accuracy for large <span class=\"fl-inline\">Z</span>.</p>",
  "other": {
   "A": "<p>The pair count fixes a factor. Mean inverse separation still sets the energy scale.</p>",
   "B": "<p>The expression <span class=\"fl-inline\">Z^2+Z</span> predicts a nonzero mutual energy even for an isolated proton.</p>",
   "D": "<p>Separating out one-body self-energies is consistent with conserving the full energy.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 21,
  "why": "<p>At approximately constant nucleon number density <span class=\"fl-inline\">n</span>, the mass number <span class=\"fl-inline\">A</span> is proportional to volume. For a nearly spherical nucleus <span class=\"fl-inline\">A=n(4\\pi R^3/3)</span>. Solving gives <span class=\"fl-inline\">R=(3A/4\\pi n)^{1/3}</span>.</p>",
  "other": {
   "A": "<p>A finite number of nucleons at finite density occupies a nonzero volume.</p>",
   "C": "<p>An eightfold radius increase would multiply the volume by <span class=\"fl-inline\">8^3=512</span> at the same density.</p>",
   "D": "<p>The cube-root scaling assumes similar shapes and essentially unchanged mean nucleon density.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 22,
  "why": "<p>Take the ratio for two nuclei with equal mean number density. Their radii have ratio <span class=\"fl-inline\">(A_2/A_1)^{1/3}</span>. An eightfold increase in nucleons therefore gives a factor of two in radius, which restores the factor of eight in volume.</p>",
  "other": {
   "B": "<p>The radius depends on mass number and the shape used to infer volume.</p>",
   "C": "<p>An eightfold radius increase would multiply the volume by <span class=\"fl-inline\">8^3=512</span> at the same density.</p>",
   "D": "<p>The scaling follows from counting particles in a volume and makes no assumption of lost energy.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 22,
  "why": "<p>For a smooth localized distribution, assemble the charge by adding the same fraction everywhere. The potential grows linearly with the amount assembled. The average potential during the process is half the final <span class=\"fl-inline\">\\phi</span>, giving <span class=\"fl-inline\">U=\\tfrac12\\int\\rho\\phi\\,dV</span>.</p>",
  "other": {
   "B": "<p>The density may have zero net integral while remaining correlated with a nonuniform potential.</p>",
   "C": "<p>The isolated-source expression fixes the potential reference and assumes a finite self-energy.</p>",
   "D": "<p>A total calculated from the sources need not describe the local distribution of field energy.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 23,
  "why": "<p>Divide the charged matter into small elements <span class=\"fl-inline\">dq=\\rho\\,dV</span>. Add <span class=\"fl-inline\">\\phi\\,dq/2</span> over them to recover the total. This way of computing the total uses only the values of the potential at sources, even when a field extends far beyond them.</p>",
  "other": {
   "A": "<p>The integral measures reversible assembly work and so has a direct energy interpretation.</p>",
   "B": "<p>The potential at one element is determined by the other elements and their separations.</p>",
   "C": "<p>A total calculated from the sources need not describe the local distribution of field energy.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 23,
  "why": "<p>Substitute <span class=\"fl-inline\">\\rho=\\epsilon_0\\nabla\\cdot\\mathbf E</span> into the energy integral and integrate by parts. For isolated sources the distant boundary term vanishes. Since <span class=\"fl-inline\">\\nabla\\phi=-\\mathbf E</span>, the volume term becomes <span class=\"fl-inline\">(\\epsilon_0/2)\\int |\\mathbf E|^2\\,dV</span>.</p>",
  "other": {
   "B": "<p>A nonzero field in a region of finite volume contributes positive energy.</p>",
   "C": "<p>Charge-free space can have nonzero electric field. Gauss’s law there only requires zero divergence.</p>",
   "D": "<p>The derivation requires controlling the boundary term when converting from the source integral.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 24,
  "why": "<p>Between the plates of a vacuum capacitor the charge density is zero but the electric field is finite. Integrating <span class=\"fl-inline\">\\epsilon_0 E^2/2</span> over the gap volume <span class=\"fl-inline\">Ad</span> gives <span class=\"fl-inline\">CV^2/2</span> when <span class=\"fl-inline\">E=V/d</span> and <span class=\"fl-inline\">C=\\epsilon_0 A/d</span>.</p>",
  "other": {
   "A": "<p>The field integral and charge integral give the same total under the stated boundary conditions.</p>",
   "C": "<p>The geometry of the conductors determines both the field and the volume where it is appreciable.</p>",
   "D": "<p>Charge-free space can have nonzero electric field. Gauss’s law there only requires zero divergence.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 24,
  "why": "<p>The product rule gives <span class=\"fl-inline\">\\phi\\nabla\\cdot\\mathbf E=\\nabla\\cdot(\\phi\\mathbf E)+E^2</span>. The divergence theorem turns the first term into a surface integral of <span class=\"fl-inline\">\\phi\\mathbf E\\cdot d\\mathbf A</span>. Its value depends on the boundary.</p>",
  "other": {
   "B": "<p>A finite sphere around a net charge can carry finite potential and nonzero electric flux.</p>",
   "C": "<p>The surface location and the asymptotic potential reference affect the boundary term.</p>",
   "D": "<p>The divergence theorem replaces a volume integral by a flux, which need not vanish.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 25,
  "why": "<p>For a localized source at large radius <span class=\"fl-inline\">R</span>, <span class=\"fl-inline\">\\phi</span> falls at least as <span class=\"fl-inline\">1/R</span> and <span class=\"fl-inline\">E</span> at least as <span class=\"fl-inline\">1/R^2</span> when the potential vanishes at infinity. The surface area grows as <span class=\"fl-inline\">R^2</span>, so the integral falls at least as <span class=\"fl-inline\">1/R</span>.</p>",
  "other": {
   "B": "<p>Retaining the boundary term makes the two energy calculations agree on finite domains.</p>",
   "C": "<p>Flux involves the field, potential, area and orientation of the chosen surface.</p>",
   "D": "<p>The divergence theorem replaces a volume integral by a flux, which need not vanish.</p>"
  }
 },
 "MCQ-39": {
  "answer": "C",
  "page": 26,
  "why": "<p>A density assigns an energy to any chosen region by integration. In a changing electromagnetic field one can then compare the local change with energy crossing the surface and with work done on matter inside.</p>",
  "other": {
   "A": "<p>Statics provides the electric energy density. The propagation and flux law also require time-dependent electromagnetic equations.</p>",
   "B": "<p>A local balance needs a specified region so flow through its boundary can be counted.</p>",
   "D": "<p>A region can contain energy in the field even if it contains no charged matter.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 26,
  "why": "<p>Consider a pulse crossing a vacuum region with no charges. Its electric and magnetic fields can store energy there temporarily. A dynamical balance explains the increase as the pulse enters and the decrease as it leaves through the far boundary.</p>",
  "other": {
   "A": "<p>Local conservation is precisely the requirement that changes match net flow and exchanges with matter.</p>",
   "B": "<p>Statics provides the electric energy density. The propagation and flux law also require time-dependent electromagnetic equations.</p>",
   "C": "<p>Energy crossing a surface depends on the strength and direction of the fields there.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 27,
  "why": "<p>For a point charge the field strength scales as <span class=\"fl-inline\">r^{-2}</span>, so its square scales as <span class=\"fl-inline\">r^{-4}</span>. A spherical shell has volume <span class=\"fl-inline\">4\\pi r^2dr</span>. Its energy therefore scales as <span class=\"fl-inline\">dr/r^2</span>, which is nonintegrable at zero.</p>",
  "other": {
   "A": "<p>The lower integration limit controls whether the energy has a finite value.</p>",
   "B": "<p>The large-distance tail is finite because its integral from <span class=\"fl-inline\">R</span> to infinity is proportional to <span class=\"fl-inline\">1/R</span>.</p>",
   "D": "<p>The shell contribution is positive wherever the point charge produces a nonzero field.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 27,
  "why": "<p>Integrating <span class=\"fl-inline\">r^{-2}</span> from a small inner radius <span class=\"fl-inline\">a</span> to an outer radius <span class=\"fl-inline\">R</span> gives <span class=\"fl-inline\">1/a-1/R</span>. As <span class=\"fl-inline\">R</span> grows the second term disappears. As <span class=\"fl-inline\">a</span> shrinks the first term grows without bound.</p>",
  "other": {
   "A": "<p>Each shell’s energy is proportional to the squared charge and falls with the square of radius.</p>",
   "C": "<p>An infinite cost for the ideal point limit signals a singular model, with no failure of conservation.</p>",
   "D": "<p>The large-distance tail is finite because its integral from <span class=\"fl-inline\">R</span> to infinity is proportional to <span class=\"fl-inline\">1/R</span>.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 28,
  "why": "<p>Outside radius <span class=\"fl-inline\">r_c</span>, multiply the Coulomb field squared by <span class=\"fl-inline\">\\epsilon_0/2</span> and by shell volume <span class=\"fl-inline\">4\\pi r^2dr</span>. Integrating to infinity gives <span class=\"fl-inline\">U_{\\rm out}=q^2/(8\\pi\\epsilon_0 r_c)</span>. The inner limit sets the scale.</p>",
  "other": {
   "A": "<p>At finite cutoff a nonzero charge has strictly positive field energy outside the omitted ball.</p>",
   "C": "<p>A smaller excluded ball includes extra shells of positive energy and therefore raises the total.</p>",
   "D": "<p>One needs the value of the cutoff and the field assumed outside it.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 28,
  "why": "<p>Compare the same charge at cutoff radii <span class=\"fl-inline\">r_c</span> and <span class=\"fl-inline\">r_c/2</span>. The newly included interval contributes as much energy as the original exterior, since <span class=\"fl-inline\">1/(r_c/2)-1/r_c=1/r_c</span>. The total doubles.</p>",
  "other": {
   "A": "<p>The exterior energy scales quadratically with charge and inversely with the chosen radius.</p>",
   "C": "<p>A smaller excluded ball includes extra shells of positive energy and therefore raises the total.</p>",
   "D": "<p>Moving the integration boundary changes the region counted. It does not destroy stored energy.</p>"
  }
 },
 "MCQ-45": {
  "answer": "D",
  "page": 29,
  "why": "<p>A uniform solid sphere has enclosed charge proportional to <span class=\"fl-inline\">r^3</span> near its center. Its interior field is proportional to <span class=\"fl-inline\">r</span>, so the energy of a small shell scales as <span class=\"fl-inline\">r^4dr</span>. The lower limit is now harmless.</p>",
  "other": {
   "A": "<p>The charge profile and the size of the distribution define the regularized model.</p>",
   "B": "<p>Different assumed profiles give different inferred radii for the same energy. A model radius needs independent evidence.</p>",
   "C": "<p>Making the integral finite leaves a nonzero contribution from the exterior field.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 30,
  "why": "<p>A thin shell and a uniform solid sphere with equal charge and radius have identical exterior fields. The shell has no interior field, while the solid sphere does. Their energy coefficients in units of <span class=\"fl-inline\">kQ^2/a</span> are <span class=\"fl-inline\">1/2</span> and <span class=\"fl-inline\">3/5</span> respectively.</p>",
  "other": {
   "B": "<p>The result depends on charge, radius and the way the charge is distributed.</p>",
   "C": "<p>Different assumed profiles give different inferred radii for the same energy. A model radius needs independent evidence.</p>",
   "D": "<p>Finite assembly work is consistent with the energy stored in the final field.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 30,
  "why": "<p>Potential is energy per unit charge. A volt is a joule per coulomb, so a charge times a potential difference is an energy. A factor such as the one half for charging a capacitor changes the amount without changing the units.</p>",
  "other": {
   "A": "<p>In SI, field squared alone has units of volts squared per meter squared.</p>",
   "C": "<p>Matching dimensions is necessary but cannot determine the boundary conditions or a numerical factor.</p>",
   "D": "<p>A dimensional relation applies to every magnitude and does not assert that the energy vanishes.</p>"
  }
 },
 "MCQ-48": {
  "answer": "D",
  "page": 31,
  "why": "<p>Permittivity in SI has units of farads per meter. Multiplying by squared field in volts squared per meter squared gives <span class=\"fl-inline\">\\mathrm{F\\,V^2/m^3}=\\mathrm{J/m^3}</span>. Integrating the energy density over a volume then gives joules.</p>",
  "other": {
   "A": "<p>Dimensions constrain a formula but do not remove the physical dependence on charge and geometry.</p>",
   "B": "<p>In SI, field squared alone has units of volts squared per meter squared.</p>",
   "C": "<p>The unit conversion simply expresses the same energy in equivalent SI units.</p>"
  }
 },
 "MCQ-49": {
  "answer": "C",
  "page": 31,
  "why": "<p>Moving capacitor plates can change both field energy and mechanical energy. If a voltage source stays connected, charge also crosses the terminals. Naming the system decides which changes are internal and which must be counted as work crossing its boundary.</p>",
  "other": {
   "A": "<p>A zero change of total energy can coexist with substantial transfers between the parts.</p>",
   "B": "<p>Specifying isolation or connection to a battery is essential to deciding which transfers occur.</p>",
   "D": "<p>Omitting the electrical input in a fixed-voltage experiment can give even the wrong force direction.</p>"
  }
 },
 "MCQ-50": {
  "answer": "B",
  "page": 32,
  "why": "<p>For a lossless capacitor at fixed voltage the battery supplies <span class=\"fl-inline\">V\\,dQ</span>. If a support extracts mechanical work <span class=\"fl-inline\">dW</span>, the balance is <span class=\"fl-inline\">V\\,dQ=dU_{\\rm field}+dW</span>. The same experiment can include the battery as an internal reservoir by counting its energy decrease.</p>",
  "other": {
   "A": "<p>Omitting the electrical input in a fixed-voltage experiment can give even the wrong force direction.</p>",
   "C": "<p>The work done in a plate displacement depends on the charge, plate area and electrical constraint.</p>",
   "D": "<p>Allowing exchange across a boundary is how the conservation law applies to an open subsystem.</p>"
  }
 },
 "FRQ-01": {
  "page": 33,
  "why": "<p><b>(a)</b> Take the mutual energy to be zero when the charges are infinitely far apart. For finite separations <span class=\"fl-inline\">r_{ij}</span>, each unordered pair contributes once, with <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>.</p><span class=\"fl-display\">U=\\sum_{i&lt;j}\\frac{kq_iq_j}{r_{ij}}.</span><p><b>(b)</b> For three arbitrary signed charges the complete expression is</p><span class=\"fl-display\">U=k\\left(\\frac{q_1q_2}{r_{12}}+\\frac{q_1q_3}{r_{13}}+\\frac{q_2q_3}{r_{23}}\\right).</span><p><b>(c)</b> Bringing in particle 1 costs nothing. Particle 2 costs the first term. Particle 3 costs the remaining two because it sees both earlier charges. Starting with particle 3 and then 2 gives the last term first, followed by the same other two. Every order therefore gives the same sum.</p><p><b>(d)</b> The energy required to assemble each particle itself is excluded. A term with <span class=\"fl-inline\">i=j</span> would divide by zero for an ideal point. A finite charge profile would permit a separate self-energy calculation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use <i>U=Σ<sub>i&lt;j</sub>q<sub>i</sub>q<sub>j</sub>/(4πε<sub>0</sub>r<sub>ij</sub>)</i> with zero at infinite separation.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: List the three distinct pairs and add their signed terms; do not combine distances before signs are assigned.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Bringing charges in a different order rearranges intermediate work but includes the same unordered pairs, so the final total is unchanged.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Ideal point self-terms are absent; adding field self-energy requires a finite structure or a declared regularization.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-02": {
  "page": 33,
  "why": "<p><b>(a)</b> At an intermediate stage let the density be <span class=\"fl-inline\">\\lambda\\rho</span> with <span class=\"fl-inline\">0\\le\\lambda\\le1</span>. Linearity makes the potential <span class=\"fl-inline\">\\lambda\\phi</span>. Adding <span class=\"fl-inline\">\\rho\\,d\\lambda</span> in every volume element requires work</p><span class=\"fl-display\">dU=\\lambda\\,d\\lambda\\int \\rho\\phi\\,dV.</span><p>Since <span class=\"fl-inline\">\\int_0^1\\lambda\\,d\\lambda=1/2</span>, the total has the factor one half. Equivalently a sum of potential times charge counts every interaction from both ends.</p><p><b>(b)</b> Put <span class=\"fl-inline\">\\rho=\\rho_1+\\rho_2</span> and <span class=\"fl-inline\">\\phi=\\phi_1+\\phi_2</span>. The two cross integrals are equal by symmetry of the Coulomb interaction. Their halves add to one full mutual term.</p><span class=\"fl-display\">U=U_1+U_2+\\int\\rho_1\\phi_2\\,dV.</span><p>Moving two rigid clouds changes only the mutual term.</p><p><b>(c)</b> Replacing <span class=\"fl-inline\">\\phi</span> by <span class=\"fl-inline\">\\phi+C</span> adds <span class=\"fl-inline\">(C/2)\\int\\rho\\,dV</span>. This vanishes for zero total charge.</p><p><b>(d)</b> Shrinking a charged cloud at fixed charge can make its self-energy grow without limit even when the two centers remain well separated.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Total potential makes every pair appear from each endpoint, so one half removes duplication.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Separate each cloud's self-energy and the cross term; the cross term is their mutual interaction and changes with separation.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Adding a constant changes the integral by one half times that constant times total charge; for zero net charge the result is unchanged.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: A density approaching an ideal point can generate an infinite self-energy even though mutual energies remain finite.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-03": {
  "page": 34,
  "why": "<p><b>(a)</b> Uniform density means enclosed charge is proportional to enclosed volume. Differentiating with respect to the shell radius gives</p><span class=\"fl-display\">Q_r=Q\\frac{r^3}{a^3},\\qquad dQ_r=\\frac{3Qr^2}{a^3}\\,dr.</span><p><b>(b)</b> Build the sphere from the center outward. At the next shell the existing sphere has potential <span class=\"fl-inline\">kQ_r/r</span>, with <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. Each new charge interacts only with what was placed earlier.</p><span class=\"fl-display\">U=\\int_0^a\\frac{kQ_r}{r}\\,dQ_r=\\frac{3kQ^2}{a^6}\\int_0^a r^4\\,dr.</span><p><b>(c)</b> The integral gives <span class=\"fl-inline\">a^5/5</span>, so <span class=\"fl-inline\">U=3kQ^2/(5a)</span>. Spreading the same charge over twice the radius halves the energy.</p><p><b>(d)</b> A conducting shell at the same radius has final potential <span class=\"fl-inline\">kQ/a</span> and energy <span class=\"fl-inline\">kQ^2/(2a)</span>. The solid sphere’s energy is larger by a factor <span class=\"fl-inline\">6/5</span>. Only the solid sphere stores field energy inside the radius.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: For uniform density, <i>Q<sub>r</sub>=Q(r/a)<sup>3</sup></i> and <i>dQ=3Qr<sup>2</sup>dr/a<sup>3</sup></i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Insert into <i>dU=Q<sub>r</sub> dQ/(4πε<sub>0</sub>r)</i> and integrate <i>r<sup>4</sup></i> from zero to <i>a</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The result is <i>U=(3/5)Q<sup>2</sup>/(4πε<sub>0</sub>a)</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: A surface shell gives coefficient one half, so uniform volume charge has energy larger by factor <i>6/5</i>.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-04": {
  "page": 35,
  "why": "<p><b>(a)</b> At intermediate charge <span class=\"fl-inline\">q</span> the potential difference is <span class=\"fl-inline\">q/C</span>. A small transfer <span class=\"fl-inline\">dq</span> raises the stored energy by <span class=\"fl-inline\">(q/C)\\,dq</span>. Add the increments from the uncharged state.</p><span class=\"fl-display\">U=\\int_0^Q\\frac{q}{C}\\,dq=\\frac{Q^2}{2C}.</span><p><b>(b)</b> Substituting <span class=\"fl-inline\">Q=CV</span> once gives <span class=\"fl-inline\">U=QV/2</span>. Substituting again gives <span class=\"fl-inline\">U=CV^2/2</span>. The average voltage paid during charging is half the final voltage.</p><p><b>(c)</b> No particular numbers are specified. As an example, take <span class=\"fl-inline\">C=2.0\\,\\mu\\mathrm F</span> and <span class=\"fl-inline\">V=12\\,\\mathrm V</span>. Then</p><span class=\"fl-display\">U=\\tfrac12(2.0\\times10^{-6})(12)^2\\,\\mathrm J=144\\,\\mu\\mathrm J.</span><p><b>(d)</b> The derivation assumes fixed linear capacitance and reversible incremental charging. A real charging circuit may also dissipate energy. That extra cost is absent from the final stored energy.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use <i>dU=V(q)dq=(q/C)dq</i> and integrate from zero to <i>Q</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Substitute <i>Q=CV</i> to obtain <i>QV/2</i> and <i>CV<sup>2</sup>/2</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Insert SI values, square voltage before multiplying, and report joules with sensible significant figures.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Capacitance is linear and fixed during charging, the process is quasistatic, and dissipative losses are excluded from stored energy.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-05": {
  "page": 36,
  "why": "<p><b>(a)</b> For broad plates of area <span class=\"fl-inline\">A</span> and spacing <span class=\"fl-inline\">d</span> in vacuum the field between them is nearly uniform. Thus <span class=\"fl-inline\">V=Qd/(\\epsilon_0 A)</span>, so</p><span class=\"fl-display\">C=\\frac{\\epsilon_0 A}{d},\\qquad U=\\frac{Q^2d}{2\\epsilon_0 A}.</span><p><b>(b)</b> The plates are isolated, so an increase in field energy must come from work done against the field. Taking increasing separation as positive gives</p><span class=\"fl-display\">F_d=-\\left(\\frac{\\partial U}{\\partial d}\\right)_Q=-\\frac{Q^2}{2\\epsilon_0 A}.</span><p>The negative sign means attraction. The magnitude is constant while the field stays uniform.</p><p><b>(c)</b> Write <span class=\"fl-inline\">\\sigma=Q/A</span> and <span class=\"fl-inline\">E=\\sigma/\\epsilon_0</span> in magnitude. The attractive pressure is <span class=\"fl-inline\">|F_d|/A=\\sigma^2/(2\\epsilon_0)=\\epsilon_0 E^2/2</span>.</p><p><b>(d)</b> Charge crowds near real edges and field extends beyond the geometric gap. Keep the gap small relative to both plate dimensions or use the measured <span class=\"fl-inline\">C(d)</span> to include fringing.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: For ideal plates, <i>C=ε<sub>0</sub>A/d</i> and <i>U=Q<sup>2</sup>d/(2ε<sub>0</sub>A)</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Electric force is minus the derivative with respect to increasing separation, so it points toward smaller <i>d</i> and has magnitude <i>Q<sup>2</sup>/(2ε<sub>0</sub>A)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Using <i>σ=Q/A</i> and <i>E=σ/ε<sub>0</sub></i>, obtain <i>F/A=σ<sup>2</sup>/(2ε<sub>0</sub>)=ε<sub>0</sub>E<sup>2</sup>/2</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Finite plates have fringe fields and nonuniform surface charge; the ideal result improves when separation is small compared with plate dimensions.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-06": {
  "page": 37,
  "why": "<p><b>(a)</b> At fixed <span class=\"fl-inline\">V</span>, changing the capacitance by <span class=\"fl-inline\">dC</span> changes the stored field energy by <span class=\"fl-inline\">dU=V^2\\,dC/2</span>.</p><p><b>(b)</b> Since <span class=\"fl-inline\">Q=CV</span>, the source transfers <span class=\"fl-inline\">dQ=V\\,dC</span> and supplies <span class=\"fl-inline\">V\\,dQ=V^2\\,dC</span>. For increasing capacitance it supplies twice the increase of field energy.</p><p><b>(c)</b> The difference is work delivered to the moving plate. In terms of a mechanical coordinate <span class=\"fl-inline\">x</span>,</p><span class=\"fl-display\">\\begin{aligned}dW_{\\rm mech}&amp;=V\\,dQ-dU=\\tfrac12V^2\\,dC,\\\\F_x&amp;=\\tfrac12 V^2\\frac{dC}{dx}.\\end{aligned}</span><p>Taking <span class=\"fl-inline\">x</span> to be a gap gives <span class=\"fl-inline\">dC/dx&lt;0</span> and hence attraction. The external holding force does opposite work.</p><p><b>(d)</b> The apparent paradox comes from differentiating only the field energy at fixed voltage. The source loses energy as the plates come together, leaving enough for both the mechanical work and the larger field energy.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: At fixed voltage, <i>dU<sub>cap</sub>=V<sup>2</sup>dC/2</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Charge change is <i>dQ=VdC</i>, so ideal source work delivered is <i>VdQ=V<sup>2</sup>dC</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The difference goes to mechanical work by the field; external reversible work is negative one half <i>V<sup>2</sup>dC</i> when capacitance increases.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Differentiating capacitor energy alone treats an open subsystem. Including the source preserves the same attractive force direction.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-07": {
  "page": 37,
  "why": "<p><b>(a)</b> A thin surface layer’s own fields have opposite signs on its two sides. Averaging cancels this self-field, leaving the field due to the rest of the charges. For a conductor the inside field is zero and the outside normal component is <span class=\"fl-inline\">\\sigma/\\epsilon_0</span>. The outward pressure is therefore</p><span class=\"fl-display\">p=\\sigma\\frac{E_{\\rm out}+0}{2}=\\frac{\\sigma^2}{2\\epsilon_0}.</span><p><b>(b)</b> For isolated parallel plates a displacement <span class=\"fl-inline\">dx</span> increases the field volume by <span class=\"fl-inline\">A\\,dx</span> at unchanged field. Equating the required work <span class=\"fl-inline\">pA\\,dx</span> to <span class=\"fl-inline\">u_E A\\,dx</span> gives <span class=\"fl-inline\">p=u_E=\\epsilon_0 E^2/2</span>.</p><p><b>(c)</b> As an example, choose <span class=\"fl-inline\">E=10^5\\,\\mathrm{V/m}</span>. The pressure is <span class=\"fl-inline\">0.5(8.85\\times10^{-12})(10^5)^2\\simeq0.044\\,\\mathrm{Pa}</span>. The units agree because a joule per cubic meter is a newton per square meter.</p><p><b>(d)</b> This local result assumes a conductor in electrostatic equilibrium with vacuum outside. In material media or with dynamical fields, include the appropriate additional stresses.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The field changes from zero inside to <i>E=σ/ε<sub>0</sub></i> outside; the layer feels the average <i>E/2</i>, giving <i>p=σ E/2</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Substitution yields <i>p=σ<sup>2</sup>/(2ε<sub>0</sub>)=ε<sub>0</sub>E<sup>2</sup>/2=u<sub>E</sub></i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Square the stated field, multiply by permittivity, divide by two, and report pascals because joules per cubic meter equals pascals.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Dynamics, dielectric media, tangential stress, curvature at microscopic scale, or nearby external fields may require a Maxwell-stress treatment.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-08": {
  "page": 38,
  "why": "<p><b>(a)</b> In an alternating lattice nearest neighbors have opposite charges and negative interaction energy. The next shell can contain like charges and give a positive correction. Both the distances and the number of neighbors matter.</p><p><b>(b)</b> Let <span class=\"fl-inline\">a</span> be the nearest-neighbor spacing and write each charge as <span class=\"fl-inline\">s_jq</span> with <span class=\"fl-inline\">s_j=\\pm1</span>. For an equivalent pair of sublattices define the positive Madelung constant using a neutral summation prescription.</p><span class=\"fl-display\">\\alpha=-\\sum_{j\\ne0}s_0s_j\\,\\frac{a}{r_{0j}}.</span><p><b>(c)</b> The energy per ion is half its charge times the potential of the others. Counting two ions per neutral pair gives <span class=\"fl-inline\">U_{\\rm pair}=-\\alpha kq^2/a</span>. For illustration, <span class=\"fl-inline\">\\alpha=1.75</span>, <span class=\"fl-inline\">q=e</span> and <span class=\"fl-inline\">a=0.28\\,\\mathrm{nm}</span> give about <span class=\"fl-inline\">-9.0\\,\\mathrm{eV}</span> per pair using <span class=\"fl-inline\">ke^2\\simeq1.44\\,\\mathrm{eV\\,nm}</span>.</p><p><b>(d)</b> The point-ion calculation neglects short-range repulsion, charge distortion, polarization and vibration. For example, an added repulsion <span class=\"fl-inline\">B/a^{10}</span> at equilibrium offsets one tenth of the Coulomb binding magnitude by the derivative balance. That fraction depends on the assumed repulsion.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Opposite nearest neighbors attract and contribute negatively; like-ion shells contribute positively at larger distances.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Factor <i>e<sup>2</sup>/(4πε<sub>0</sub>a)</i>; the remaining signed geometric sum is <i>-α</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Multiply the supplied Coulomb scale by <i>-α</i>, keeping energy per ion pair conventions explicit.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Short-range repulsion, ionic deformation, polarization, and lattice vibration shift pure Coulomb binding toward experiment.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-09": {
  "page": 39,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">A,B&gt;0</span> and <span class=\"fl-inline\">n&gt;1</span>, the term <span class=\"fl-inline\">-A/a</span> dominates at large separation, while <span class=\"fl-inline\">B/a^n</span> dominates as <span class=\"fl-inline\">a</span> tends to zero. This produces a well between attraction at large distances and resistance to compression at small ones.</p><p><b>(b)</b> Vanishing force means <span class=\"fl-inline\">U'(a_0)=A/a_0^2-nB/a_0^{n+1}=0</span>. Therefore</p><span class=\"fl-display\">a_0=\\left(\\frac{nB}{A}\\right)^{1/(n-1)}.</span><p><b>(c)</b> Differentiating again and using <span class=\"fl-inline\">nB=Aa_0^{n-1}</span> gives <span class=\"fl-inline\">U''(a_0)=(n-1)A/a_0^3&gt;0</span>. If the volume per pair is <span class=\"fl-inline\">\\mathcal V=ca^3</span>, the bulk modulus at equilibrium is</p><span class=\"fl-display\">K=\\mathcal V\\frac{d^2U}{d\\mathcal V^2}=\\frac{U''(a_0)}{9ca_0}.</span><p>At fixed geometry greater curvature means greater stiffness and smaller compressibility <span class=\"fl-inline\">1/K</span>.</p><p><b>(d)</b> The power law approximates the effects of overlapping electron clouds over a limited spacing range. Neither the exponent nor the two-term form is universal.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The first term attracts and becomes more negative as spacing shrinks; the steeper positive term prevents collapse.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Set <i>dU/da=A/a<sup>2</sup>-nB/a<sup>n+1</sup>=0</i>, so <i>A a<sup>n-1</sup>=nB</i> at equilibrium.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The positive second derivative at equilibrium sets stiffness; larger curvature corresponds to lower compressibility.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Electron-cloud repulsion is quantum mechanical and not universally one inverse power; the form is phenomenological near equilibrium.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-10": {
  "page": 40,
  "why": "<p><b>(a)</b> Compare two nuclei with the same mass number <span class=\"fl-inline\">A</span> and interchanged proton and neutron counts. Matching states with the same spin and parity helps isolate the change in electrical repulsion because the strong interaction is approximately charge symmetric.</p><p><b>(b)</b> Let <span class=\"fl-inline\">\\Delta</span> mean the proton-richer member minus the other and let <span class=\"fl-inline\">\\Delta Z&gt;0</span> be their difference in proton number. For nuclear masses, the residual after removing the change of constituent rest masses is approximately</p><span class=\"fl-display\">\\Delta U_C\\simeq[\\Delta M-\\Delta Z(m_p-m_n)]c^2.</span><p>For neutral atomic masses include <span class=\"fl-inline\">m_e</span> with <span class=\"fl-inline\">m_p</span> and allow for electronic binding if the accuracy requires it.</p><p><b>(c)</b> Assume a common radius <span class=\"fl-inline\">R</span> and uniform proton density with self-pairs excluded. For <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span> the model gives <span class=\"fl-inline\">U_C=3ke^2 Z(Z-1)/(5R)</span>. Subtracting and solving gives</p><span class=\"fl-display\">R\\simeq\\frac{3ke^2\\,\\Delta[Z(Z-1)]}{5\\,\\Delta U_C}.</span><p><b>(d)</b> A mismatch of levels, deformation, shell structure, different charge profiles or a small violation of strong-force charge symmetry all shift the radius inferred from this simple model.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Approximate charge symmetry makes strong-interaction spectra similar when proton and neutron roles are exchanged.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Subtract the neutron-versus-proton-plus-electron rest-energy change before assigning the remaining offset to electrostatics.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Solve the chosen model <i>Δ U<sub>C</sub></i> proportional to <i>e<sup>2</sup>/(4πε<sub>0</sub>R)</i> for <i>R</i>, preserving the finite-<i>Z</i> factor.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Shell occupancy, deformation, state matching, charge-symmetry breaking, and nonuniform density limit the uniform-sphere inference.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-11": {
  "page": 41,
  "why": "<p><b>(a)</b> A sum over all proton labels has <span class=\"fl-inline\">Z^2</span> ordered entries. Remove the <span class=\"fl-inline\">Z</span> diagonal entries, since a proton is not its own partner. Halve the remaining <span class=\"fl-inline\">Z(Z-1)</span> to get the number of unordered pairs. The continuum coefficient already includes the halving, so only the square is replaced.</p><p><b>(b)</b> The corrected estimate divided by the continuum value is <span class=\"fl-inline\">(Z-1)/Z</span>. For example, at <span class=\"fl-inline\">Z=8</span> the ratio is <span class=\"fl-inline\">7/8=0.875</span>. At <span class=\"fl-inline\">Z=1</span> there is no proton pair and the corrected estimate vanishes.</p><p><b>(c)</b> With a uniform sphere of radius <span class=\"fl-inline\">R=r_0 A^{1/3}</span> and <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span> the estimate is</p><span class=\"fl-display\">U_C\\simeq\\frac{3ke^2}{5r_0}\\frac{Z(Z-1)}{A^{1/3}}.</span><p><b>(d)</b> At nearly fixed proton fraction, <span class=\"fl-inline\">Z</span> grows roughly like <span class=\"fl-inline\">A</span>. For large <span class=\"fl-inline\">A</span> the Coulomb cost then scales as <span class=\"fl-inline\">A^{5/3}</span>, or <span class=\"fl-inline\">A^{2/3}</span> per nucleon. Repulsion becomes increasingly important relative to short-range nuclear binding.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Each proton has <i>Z-1</i> distinct partners; removing self-pairs changes the continuum square to a distinct-particle factor.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The ratio to <i>Z<sup>2</sup></i> is <i>(Z-1)/Z</i>; insert the stated proton count.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use <i>U<sub>C</sub></i> proportional to <i>Z(Z-1)/A<sup>1/3</sup></i> when the common radius law applies.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Coulomb cost grows rapidly with proton count and competes with short-range nuclear binding, influencing stability trends.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-12": {
  "page": 41,
  "why": "<p><b>(a)</b> For a smooth static charge density in vacuum, Poisson’s equation gives <span class=\"fl-inline\">\\rho=-\\epsilon_0\\nabla^2\\phi</span>. Inserting this in the assembly energy over a volume <span class=\"fl-inline\">\\Omega</span> gives</p><span class=\"fl-display\">U=-\\frac{\\epsilon_0}{2}\\int_\\Omega\\phi\\nabla^2\\phi\\,dV.</span><p><b>(b)</b> The product rule gives <span class=\"fl-inline\">\\nabla\\cdot(\\phi\\nabla\\phi)=|\\nabla\\phi|^2+\\phi\\nabla^2\\phi</span>. Apply the divergence theorem with the outward normal to obtain</p><span class=\"fl-display\">\\frac{2U}{\\epsilon_0}=\\int_\\Omega|\\nabla\\phi|^2\\,dV-\\oint_{\\partial\\Omega}\\phi\\,\\nabla\\phi\\cdot d\\mathbf A.</span><p><b>(c)</b> For localized sources choose zero potential at infinity. On a distant sphere <span class=\"fl-inline\">\\phi</span> is at most of order <span class=\"fl-inline\">1/R</span> and the gradient at most of order <span class=\"fl-inline\">1/R^2</span>. The area contributes <span class=\"fl-inline\">R^2</span>, leaving a surface term of order <span class=\"fl-inline\">1/R</span> or smaller.</p><p><b>(d)</b> Let the boundary go to infinity. Since <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span>, the remaining integral gives <span class=\"fl-inline\">U=\\int u_E\\,dV</span> with <span class=\"fl-inline\">u_E=\\epsilon_0|\\mathbf E|^2/2</span>. The positive density includes energy in regions containing no charges.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use <i>ρ=-ε<sub>0</sub></i> ∇ <i><sup>2</sup>φ</i> in <i>U=½∫ρφ dV</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Rewrite <i>φ</i> ∇ <i><sup>2</sup>φ=</i> ∇ <i>·(φ</i> ∇ <i>φ)-|</i> ∇ <i>φ|<sup>2</sup></i> and turn the divergence into a surface integral.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: For localized sources, potential falls at least as <i>1/R</i>, gradient as <i>1/R<sup>2</sup></i>, and area as <i>R<sup>2</sup></i>, so the boundary term vanishes as <i>1/R</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The remainder is <i>U=(ε<sub>0</sub>/2)∫|</i> ∇ <i>φ|<sup>2</sup>dV=(ε<sub>0</sub>/2)∫ E<sup>2</sup>dV</i>, so <i>u<sub>E</sub>=ε<sub>0</sub>E<sup>2</sup>/2</i>.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-13": {
  "page": 42,
  "why": "<p><b>(a)</b> Between large parallel plates of area <span class=\"fl-inline\">A</span> separated by a narrow vacuum gap <span class=\"fl-inline\">d</span>, the potential drops by <span class=\"fl-inline\">V</span> nearly uniformly. The field magnitude is <span class=\"fl-inline\">V/d</span> and the volume occupied by that field is approximately <span class=\"fl-inline\">Ad</span>.</p><p><b>(b)</b> The constant density can be taken outside the volume integral, leaving</p><span class=\"fl-display\">U=\\frac{\\epsilon_0}{2}\\left(\\frac Vd\\right)^2 Ad=\\frac{\\epsilon_0 AV^2}{2d}.</span><p><b>(c)</b> Gauss’s law gives <span class=\"fl-inline\">Q=\\epsilon_0 AV/d</span>, so the factor <span class=\"fl-inline\">\\epsilon_0 A/d</span> is the capacitance <span class=\"fl-inline\">C</span>. Thus the local calculation gives the same <span class=\"fl-inline\">CV^2/2</span> as the charging calculation.</p><p><b>(d)</b> For finite plates, some energy lies outside the gap and the field near the edges is nonuniform. Integrate over all space or use the measured capacitance. Adding a separate fringe correction to an energy computed from measured <span class=\"fl-inline\">C</span> would count it twice.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Neglecting edges, <i>E=V/d</i>, active volume is <i>Ad</i>, and <i>C=ε<sub>0</sub>A/d</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Then <i>U=(ε<sub>0</sub>/2)(V<sup>2</sup>/d<sup>2</sup>)(Ad)=ε<sub>0</sub>AV<sup>2</sup>/(2d)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Replacing <i>ε<sub>0</sub>A/d</i> by <i>C</i> gives <i>CV<sup>2</sup>/2</i>.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Real fringe fields store additional energy outside the nominal plate volume and are already represented if actual capacitance is used.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-14": {
  "page": 43,
  "why": "<p><b>(a)</b> Define <span class=\"fl-inline\">U_\\rho</span> as the integral of <span class=\"fl-inline\">\\rho\\phi/2</span> over a finite region <span class=\"fl-inline\">\\Omega</span>. With <span class=\"fl-inline\">d\\mathbf A</span> directed outward, integration by parts gives</p><span class=\"fl-display\">U_\\rho=\\frac{\\epsilon_0}{2}\\left[\\int_\\Omega E^2\\,dV+\\oint_{\\partial\\Omega}\\phi\\,\\mathbf E\\cdot d\\mathbf A\\right].</span><p><b>(b)</b> The surface term is positive in this form because <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span>. Written in terms of <span class=\"fl-inline\">\\nabla\\phi</span> it has a minus sign. Choosing an inward area vector would reverse the sign in front of the integral.</p><p><b>(c)</b> Take a spherical box of radius <span class=\"fl-inline\">R</span> surrounding a smaller smooth spherical charge <span class=\"fl-inline\">Q</span>. With zero potential at infinity the surface term equals <span class=\"fl-inline\">\\tfrac12\\phi(R)Q=Q^2/(8\\pi\\epsilon_0R)</span>. This is exactly the energy of the exterior field missing from the volume integral.</p><p><b>(d)</b> Compute all three integrals for two box radii using the same potential reference. The sum on the right should match <span class=\"fl-inline\">U_\\rho</span> at each radius. Doubling <span class=\"fl-inline\">R</span> should halve the missing exterior contribution, while refining the grid should reduce the residual numerical error.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Retain <i>U=(ε<sub>0</sub>/2)∫ E<sup>2</sup>dV-(ε<sub>0</sub>/2)∮ φ</i> ∇ <i>φ· d</i> <b><i>a</i></b> with the stated convention.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The outward normal fixes the sign; reversing normal or moving terms changes appearance but not the physical equality.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: A finite simulation box with imposed nonzero potential, an infinite uniform field, or periodic sources can retain a significant boundary contribution.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Compute charge-form and field-form energy plus surface term on successively larger domains and verify convergence.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-15": {
  "page": 44,
  "why": "<p><b>(a)</b> A global balance for an isolated system says the total energy stays constant. A local law must also explain every change inside an arbitrary smaller region. The decrease of field energy there equals energy flowing outward plus work done on matter inside.</p><p><b>(b)</b> Assigning density <span class=\"fl-inline\">\\epsilon_0 E^2/2</span> to a static vacuum field accounts for energy even between separated conductors. In a dynamical theory, a pulse can pass through an empty region, increasing and then decreasing its stored energy as the pulse crosses the boundaries.</p><p><b>(c)</b> Energy contributes to gravity. The location of the energy therefore matters, even where the local charge density vanishes. A relativistic treatment also includes momentum flow and stresses, so the electrostatic density alone cannot determine the full gravitational field.</p><p><b>(d)</b> Electrostatics gives the stored electric part. To compute how energy moves one needs the magnetic field and time-dependent Maxwell equations. In vacuum the resulting electromagnetic energy flux is <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Global conservation compares total energy at times; local conservation accounts for changes through flux and work in each region.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: A field description locates energy in empty space and prepares for electromagnetic waves that transport it.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Mass-energy equivalence makes energy location relevant to where gravitational sources are assigned, though full gravitational treatment is beyond this model.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Static electrostatics gives stored density but not the complete time-dependent energy-flow law; Maxwell dynamics is required.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-16": {
  "page": 45,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">E=|q|/(4\\pi\\epsilon_0 r^2)</span> the field energy per volume is <span class=\"fl-inline\">u_E=\\epsilon_0 E^2/2=q^2/(32\\pi^2\\epsilon_0r^4)</span>.</p><p><b>(b)</b> Integrate over spherical shells, keeping both an inner cutoff <span class=\"fl-inline\">r_c</span> and a finite outer radius <span class=\"fl-inline\">R</span> so the two limiting operations remain visible.</p><span class=\"fl-display\">\\begin{aligned}U&amp;=\\int_{r_c}^R u_E\\,4\\pi r^2\\,dr\\\\&amp;=\\frac{q^2}{8\\pi\\epsilon_0}\\left(\\frac1{r_c}-\\frac1R\\right).\\end{aligned}</span><p><b>(c)</b> Taking <span class=\"fl-inline\">R</span> to infinity removes the second term. Taking <span class=\"fl-inline\">r_c</span> to zero makes the first term unbounded. The singularity is entirely at short distance.</p><p><b>(d)</b> A uniform thin shell of radius <span class=\"fl-inline\">a</span> has the same exterior field and zero interior field by spherical symmetry and Gauss’s law. Its energy is exactly <span class=\"fl-inline\">q^2/(8\\pi\\epsilon_0a)</span>, finite for every positive <span class=\"fl-inline\">a</span>.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: For <i>E=q/(4πε<sub>0</sub>r<sup>2</sup>)</i>, <i>u<sub>E</sub>=q<sup>2</sup>/(32π<sup>2</sup>ε<sub>0</sub>r<sup>4</sup>)</i>.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Multiplying by <i>4π r<sup>2</sup>dr</i> and integrating from <i>r<sub>c</sub></i> to infinity gives <i>q<sup>2</sup>/(8πε<sub>0</sub>r<sub>c</sub>)</i>.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The outer contribution vanishes; the expression grows without bound as the inner cutoff tends to zero.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: A charged shell of radius <i>a</i> has the same exterior energy and is finite because the field is zero inside.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-17": {
  "page": 45,
  "why": "<p><b>(a)</b> For charge <span class=\"fl-inline\">Q</span> and common radius <span class=\"fl-inline\">a</span>, write <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. A thin spherical shell stores <span class=\"fl-inline\">kQ^2/(2a)</span> and a uniformly charged solid sphere stores <span class=\"fl-inline\">3kQ^2/(5a)</span>.</p><p><b>(b)</b> The exterior fields agree, so subtract the shell energy to isolate the interior. In the solid sphere <span class=\"fl-inline\">E=kQr/a^3</span>. Integrating from the center gives</p><span class=\"fl-display\">U_{\\rm in}=\\frac{\\epsilon_0}{2}\\int_0^a E^2\\,4\\pi r^2\\,dr=\\frac{kQ^2}{10a}.</span><p>This extra tenth explains why the coefficient rises from <span class=\"fl-inline\">1/2</span> to <span class=\"fl-inline\">3/5</span>.</p><p><b>(c)</b> At fixed charge both energies grow as <span class=\"fl-inline\">1/a</span>. Shrinking either profile to a point therefore restores the divergence.</p><p><b>(d)</b> A finite model exhibits which part of the integral is sensitive to small distances. It also shows that a radius inferred from a given energy depends on the assumed profile. A separate measurement would be needed to establish microscopic structure.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The shell coefficient on the standard scale is one half; uniform volume charge gives three fifths.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: The internal field and pair-separation distribution differ, so their finite self-energies differ even for equal total charge and outer radius.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Both grow as <i>1/a</i> and diverge as radius approaches zero.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: A finite model makes the integral calculable and shows sensitivity. It does not prove an elementary particle has the assumed classical structure.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-18": {
  "page": 46,
  "why": "<p><b>(a)</b> Mount one plate on a calibrated force sensor and measure gap <span class=\"fl-inline\">x</span> and capacitance <span class=\"fl-inline\">C(x)</span> during slow displacements. Take increasing gap as positive. An uncharged run gives the mechanical background to subtract.</p><p><b>(b)</b> First charge and isolate the plates, verifying negligible leakage. Then repeat with regulated voltage. The two energy balances predict</p><span class=\"fl-display\">\\begin{aligned}F_Q&amp;=\\frac{Q^2}{2C^2}\\frac{dC}{dx},\\\\F_V&amp;=\\frac{V^2}{2}\\frac{dC}{dx}.\\end{aligned}</span><p>Both forces are attractive because capacitance decreases as the gap increases. For ideal parallel plates the first is constant along its run and the second scales as <span class=\"fl-inline\">1/x^2</span>.</p><p><b>(c)</b> Record terminal current into the capacitor. Compare source work <span class=\"fl-inline\">\\int VI\\,dt</span> with the sum of the change in <span class=\"fl-inline\">CV^2/2</span> and the measured work <span class=\"fl-inline\">\\int F\\,dx</span> delivered by the field. For the isolated run the source term should vanish.</p><p><b>(d)</b> Measure fringe and stray capacitance, check alignment and meter loading, repeat at different speeds and reverse the displacement to expose friction or hysteresis. Leakage can turn an intended fixed-charge run into a different experiment.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use calibrated displacement, force, capacitance, voltage, and charge measurements with slow motion and known geometry.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Disconnect after charging for fixed <i>Q</i>; use a regulated source for fixed <i>V</i>. Predict the same force direction but different charge and field paths.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Record current and integrate <i>V I dt</i> during fixed-voltage displacement to quantify source work.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Control fringe fields, leakage, alignment, vibration, speed dependence, meter loading, and capacitance calibration; reverse the motion to test hysteresis.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-19": {
  "page": 47,
  "why": "<p><b>(a)</b> Both problems sum contributions of size <span class=\"fl-inline\">ke^2/r</span> with <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>. For a singly charged ionic lattice at spacing <span class=\"fl-inline\">a</span> and a uniform nucleus of radius <span class=\"fl-inline\">R</span>, the corresponding estimates are</p><span class=\"fl-display\">U_{\\rm pair}=-\\alpha\\frac{ke^2}{a},\\qquad U_C\\simeq\\frac35\\frac{ke^2 Z(Z-1)}{R}.</span><p><b>(b)</b> In the lattice, nearby opposite charges lower the energy and short-range repulsion prevents collapse. In the nucleus the charged pairs are all proton pairs and raise the energy. The strong interaction supplies the binding.</p><p><b>(c)</b> Use diffraction spacings and dissociation energies to test the lattice sum, then compressibility to test its curvature. Compare shifts of corresponding mirror levels with independently measured nuclear radii to test the Coulomb term.</p><p><b>(d)</b> The common interaction law supplies the scale. The signs, pair counts, geometry and other forces must be chosen separately. Transferring the stabilizing term of the crystal directly to the nucleus would get the physics wrong.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Both use <i>e<sup>2</sup>/(4πε<sub>0</sub>r)</i> times a dimensionless geometry and pair-count factor.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: An ionic lattice alternates charges and binds electrostatically; a nucleus contains repelling protons while strong interactions provide binding. Repulsive corrections stabilize the lattice, whereas Coulomb is itself a destabilizing correction in nuclei.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Crystal spacing, heat of dissociation, and compressibility test lattice models; mirror-level shifts and scattering radii test nuclear estimates.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use the simplest shared law but do not transfer the surrounding constitutive physics from one system to another.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 },
 "FRQ-20": {
  "page": 48,
  "why": "<p><b>(a)</b> For three separated charges use the three unordered pairs. For a charged conductor with known capacitance use <span class=\"fl-inline\">Q^2/(2C)</span>. For an alternating crystal use a neutral lattice sum per ion pair. To ask how much energy is inside part of an empty capacitor gap integrate <span class=\"fl-inline\">\\epsilon_0 E^2/2</span> over that region.</p><p><b>(b)</b> In <span class=\"fl-inline\">\\sum_i q_i\\phi_{\\rm others}(\\mathbf r_i)</span>, the interaction of charges 1 and 2 occurs at both endpoints. Divide by two or sum only over <span class=\"fl-inline\">i&lt;j</span>. Similarly, the force on a thin conductor surface must exclude the layer’s own field.</p><p><b>(c)</b> When a battery holds <span class=\"fl-inline\">V</span> fixed, it supplies <span class=\"fl-inline\">V^2dC</span> while the field energy rises by <span class=\"fl-inline\">V^2dC/2</span>. Omitting the battery predicts the wrong direction for the mechanical work.</p><p><b>(d)</b> A point charge has <span class=\"fl-inline\">E^2\\propto r^{-4}</span>. Multiplying by spherical shell volume gives an energy proportional to <span class=\"fl-inline\">dr/r^2</span>, divergent at zero. A finite distribution or cutoff gives a model-dependent value. Finite pair interaction energies alone do not cure the self-energy divergence.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Use pair sums for few charges, capacitance for conductor geometry, lattice sums for periodic ions, and field density for spatial localization or wave preparation.</li><li><b>Part (b), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Ordered charge or potential summation counts pairs twice; surface force also needs the average field rather than full self-field.</li><li><b>Part (c), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: At fixed voltage, ignoring battery work makes the mechanical force appear inconsistent with attraction.</li><li><b>Part (d), 3 points:</b> 1 point for the governing energy ledger, 1 point for correct development, and 1 point for a signed, constrained conclusion. Expected content: Applying field self-energy to an ideal point charge integrates to zero radius and diverges; state a finite distribution or cutoff and its limitations.</li></ul><p><b>Acceptable alternatives.</b> Algebraically equivalent expressions, an explicitly reversed force convention, or a different valid assembly path earn full credit when the system boundary and fixed variables are clear. Exact expressions may be left unrounded.</p><p><b>Common errors.</b> Typical errors are counting a pair twice, applying the final voltage to every transferred charge, differentiating under the wrong constraint, dropping source work or a surface term, and treating a regularizing radius as established microscopic fact. A bare formula without a ledger cannot earn full reasoning credit.</p>"
 }
});
