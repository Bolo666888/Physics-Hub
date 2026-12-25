Feynman.add('2-18', 'answers', {
 "MCQ-01": {
  "answer": "A",
  "page": 4,
  "why": "<p>A small volume <span class=\"fl-inline\">dV</span> contains charge <span class=\"fl-inline\">\\rho\\,dV</span>. Dividing the electric flux out of its boundary by its volume and taking the limit gives Gauss's local law,</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf E=\\rho/\\epsilon_0.</span>",
  "other": {
   "B": "<p>A closed surface has zero net magnetic flux even when it encloses electric charge.</p>",
   "C": "<p>Curl describes local circulation. Its output is a vector, whereas <span class=\"fl-inline\">\\rho/\\epsilon_0</span> is a scalar.</p>",
   "D": "<p>Magnetic curl depends on current density and changing electric field. A stationary point charge alone gives no such circulation.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 4,
  "why": "<p>Keep the loop fixed and orient it by the surface normal. Stokes's theorem turns Faraday's circulation law into</p><span class=\"fl-display\">\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B.</span><p>For an increasing field into the page, the induced electric field circulates counterclockwise as seen by the reader.</p>",
  "other": {
   "A": "<p>Zero electric curl applies when the magnetic field is time independent. A ramped solenoid provides a counterexample.</p>",
   "C": "<p>The term <span class=\"fl-inline\">\\mu_0\\mathbf j</span> occurs in the magnetic curl law. A steady wire can carry current with zero electric curl.</p>",
   "D": "<p>Electric divergence measures the signed flux out of a volume. Faraday's law concerns circulation along its chosen loop.</p>"
  }
 },
 "MCQ-03": {
  "answer": "B",
  "page": 5,
  "why": "<p>Integrate over a volume <span class=\"fl-inline\">V</span> and apply the divergence theorem,</p><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf B\\cdot d\\mathbf a</span><span class=\"fl-display\">=\\int_V \\nabla\\cdot\\mathbf B\\,dV=0.</span><p>Flux can enter one side and leave the other. Only the signed sum must vanish.</p>",
  "other": {
   "A": "<p>A plane wave's magnetic field oscillates while its divergence remains zero.</p>",
   "C": "<p>A uniform nonzero magnetic field gives exactly cancelling fluxes on opposite faces of a box.</p>",
   "D": "<p>A loop around a steady current has magnetic circulation <span class=\"fl-inline\">\\mu_0 I</span> even though any closed surface has zero magnetic flux.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 6,
  "why": "<p>In SI units the full magnetic curl equation reads</p><span class=\"fl-display\">\\nabla\\times\\mathbf B=\\mu_0\\mathbf j+\\mu_0\\epsilon_0\\partial_t\\mathbf E.</span><p>When the electric field is stationary, the second term disappears and the magnetostatic relation remains.</p>",
  "other": {
   "A": "<p>Magnetic divergence vanishes in both static and time-dependent classical electromagnetism.</p>",
   "B": "<p>The negative magnetic time derivative gives electric curl through Faraday's law.</p>",
   "D": "<p>Charge density divided by permittivity is the source of electric divergence and has no vector direction.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 6,
  "why": "<p>An outward current carries charge away. The charge in a fixed volume therefore satisfies</p><span class=\"fl-display\">\\frac{dQ_V}{dt}=-\\oint_{\\partial V}\\mathbf j\\cdot d\\mathbf a.</span><p>Use the divergence theorem and shrink the volume to obtain <span class=\"fl-inline\">\\partial_t\\rho+\\nabla\\cdot\\mathbf j=0</span>.</p>",
  "other": {
   "B": "<p>A spatially uniform oscillating current has a time derivative but zero divergence and can conserve charge at constant density.</p>",
   "C": "<p>Positive divergence means a net outflow. This sign would predict that outflow increases the enclosed charge.</p>",
   "D": "<p>A current can circulate around a loop without depositing charge. Its curl cannot determine the scalar density.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 7,
  "why": "<p>Electric flux density <span class=\"fl-inline\">\\epsilon_0\\mathbf E</span> has units <span class=\"fl-inline\">\\mathrm{C/m^2}</span>. A time derivative gives <span class=\"fl-inline\">\\mathrm{A/m^2}</span>. Gauss's law and continuity then give</p><span class=\"fl-display\">\\nabla\\cdot(\\mathbf j+\\epsilon_0\\partial_t\\mathbf E)</span><span class=\"fl-display\">=\\nabla\\cdot\\mathbf j+\\partial_t\\rho=0.</span><p>This is exactly what the divergence of the magnetic curl law requires.</p>",
  "other": {
   "B": "<p>This term is a vector formed from a changing electric field. A hypothetical magnetic charge density would be a scalar source of magnetic divergence.</p>",
   "C": "<p>The two contributions add. A steady conducting wire has <span class=\"fl-inline\">\\partial_t\\mathbf E=0</span> and still creates a magnetic field.</p>",
   "D": "<p>As a capacitor charges, the electric field in the gap increases and the integral of this term gives the charging current.</p>"
  }
 },
 "MCQ-07": {
  "answer": "B",
  "page": 8,
  "why": "<p>Stationary fields have <span class=\"fl-inline\">\\partial_t\\mathbf E=\\partial_t\\mathbf B=0</span>. The curl laws reduce to</p><span class=\"fl-display\">\\nabla\\times\\mathbf E=0,\\qquad \\nabla\\times\\mathbf B=\\mu_0\\mathbf j.</span><p>Gauss's two laws still hold. Continuity further requires a steady current to have zero divergence.</p>",
  "other": {
   "A": "<p>A charged conductor at rest is a static source of a nonzero electric field.</p>",
   "C": "<p>A steady current in a closed circuit produces a time-independent magnetic field.</p>",
   "D": "<p>The time derivative of a static electric field is zero. The displacement term thus contributes nothing to the steady current.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 8,
  "why": "<p>Curl the fingers of the right hand in the direction of traversal. The thumb gives the associated normal. For a normal pointing out of the page this selects counterclockwise circulation. Reversing both signs preserves Stokes's theorem.</p>",
  "other": {
   "A": "<p>The field can vanish at the chosen point or point across the path. Orientation remains a geometric choice.</p>",
   "B": "<p>Clockwise traversal corresponds to a normal directed into the page. The opposite normal needs the opposite traversal.</p>",
   "C": "<p>Reversing only the normal reverses the flux of curl but leaves the line integral unchanged, breaking the signed equality.</p>"
  }
 },
 "MCQ-09": {
  "answer": "D",
  "page": 9,
  "why": "<p>Take an electromagnetic pulse emitted earlier by a distant antenna. While it crosses an empty box the local sources vanish, yet the two curls can be nonzero because each field varies with time. The incoming wave supplies the boundary data.</p>",
  "other": {
   "A": "<p>Local charge fixes electric divergence. A uniform field produced by distant plates already disproves the stronger claim that it fixes the field itself.</p>",
   "B": "<p>With <span class=\"fl-inline\">\\rho=\\mathbf j=0</span> throughout the region, the continuity equation is satisfied identically.</p>",
   "C": "<p>A time-dependent wave with transverse electric and magnetic fields is a vacuum solution of both curl equations.</p>"
  }
 },
 "MCQ-10": {
  "answer": "B",
  "page": 10,
  "why": "<p>Specify the sources and the medium, then impose compatible initial and boundary data. For example, with zero local sources the zero field and an incoming vacuum pulse both solve Maxwell's equations. The requested observable tells us which prediction to extract from the solution.</p>",
  "other": {
   "A": "<p>One can add a source-free wave to a solution in vacuum without changing its specified sources. The data must select between these possibilities.</p>",
   "C": "<p>The sign of a test charge tells how a given force changes on reversal. It leaves the source fields undetermined.</p>",
   "D": "<p>Coordinate axes label the components of a solution. Rotating the axes cannot fix the fields incident on the boundary.</p>"
  }
 },
 "MCQ-11": {
  "answer": "B",
  "page": 10,
  "why": "<p>Integrate charge conservation over a sphere of fixed radius <span class=\"fl-inline\">r</span>. Symmetry makes the outward current density constant on its boundary, so</p><span class=\"fl-display\">\\frac{dQ}{dt}=-\\oint\\mathbf j\\cdot d\\mathbf a=-4\\pi r^2 j_r.</span><p>A positive radial flux decreases the charge remaining inside.</p>",
  "other": {
   "A": "<p>The outward normal gives positive flux for outflow. That flux is the rate of charge lost by the enclosed volume.</p>",
   "C": "<p>Current density is charge per time per area. Multiply by the area to obtain charge per time.</p>",
   "D": "<p>Spherical symmetry cancels opposite vector directions in a vector sum. In the flux integral both the current and the local normal reverse together.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 11,
  "why": "<p>At fixed <span class=\"fl-inline\">r</span>, Gauss's law gives <span class=\"fl-inline\">4\\pi r^2\\epsilon_0E_r=Q(r,t)</span>. Differentiate and use the radial outflow equation,</p><span class=\"fl-display\">4\\pi r^2\\epsilon_0\\,\\partial_t E_r=-4\\pi r^2j_r.</span><p>Thus <span class=\"fl-inline\">\\mathbf j+\\epsilon_0\\partial_t\\mathbf E=0</span> locally. Magnetic curl vanishes and <span class=\"fl-inline\">\\mathbf B=0</span> is consistent with the symmetry and absence of applied fields.</p>",
  "other": {
   "A": "<p>Real charges can move radially. Their flow changes the very charge that supplies the electric flux.</p>",
   "B": "<p>Permeability stays finite. The two contributions multiplied by it cancel before that multiplication.</p>",
   "C": "<p>A radial magnetic field consistent with spherical symmetry would give flux <span class=\"fl-inline\">4\\pi r^2 B_r</span>. Zero closed magnetic flux requires <span class=\"fl-inline\">B_r=0</span>.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 12,
  "why": "<p>Subtract the fluxes through the two surfaces with matching boundary orientation. This gives the closed flux of <span class=\"fl-inline\">\\mathbf j_{\\rm eff}=\\mathbf j+\\epsilon_0\\partial_t\\mathbf E</span>. Its divergence vanishes by continuity and Gauss's law, so the difference is zero. Both surfaces predict the same magnetic circulation.</p>",
  "other": {
   "A": "<p>The two surfaces sample different points, including conductor and gap. Only the integrated effective current is constrained to agree.</p>",
   "C": "<p>In an ideal insulating gap no free charge crosses from plate to plate. The lead can still supply charge to a plate.</p>",
   "D": "<p>A cut through the lead counts conduction current. A surface through a vacuum gap can have zero conduction current and a changing electric flux.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 12,
  "why": "<p>In an ideal vacuum gap orient the surface so that <span class=\"fl-inline\">\\epsilon_0\\Phi_E=Q</span> for the charging plate. Differentiation gives</p><span class=\"fl-display\">\\epsilon_0\\frac{d\\Phi_E}{dt}=\\frac{dQ}{dt}=I.</span><p>Reversing the surface also reverses the sign of the corresponding lead current.</p>",
  "other": {
   "A": "<p>The conduction current in the vacuum is zero. The changing flux still gives a finite magnetic circulation.</p>",
   "B": "<p>This is the derivative of the flux alone. The question includes a factor of permittivity.</p>",
   "C": "<p>Gauss's law already divides the plate charge by permittivity when converting it to electric flux. The outside factor cancels it.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 13,
  "why": "<p>Take a circular path of radius <span class=\"fl-inline\">r&gt;R</span> in the gap. With uniform charging over the disk and negligible fringing, the path encloses the entire displacement current <span class=\"fl-inline\">I</span>. Symmetry makes <span class=\"fl-inline\">B</span> tangential and constant around the circle,</p><span class=\"fl-display\">2\\pi r B=\\mu_0 I,\\qquad B=\\frac{\\mu_0 I}{2\\pi r}.</span>",
  "other": {
   "A": "<p>The electric inverse-square form describes a different geometry and has the wrong units for a magnetic field produced by current.</p>",
   "B": "<p>Although carriers do not cross the gap, changing electric flux through the enclosed disk produces circulation.</p>",
   "C": "<p>Linear growth occurs inside the disk and needs a factor <span class=\"fl-inline\">1/R^2</span>. Here the enclosed current has already reached its full value.</p>"
  }
 },
 "MCQ-16": {
  "answer": "C",
  "page": 13,
  "why": "<p>For <span class=\"fl-inline\">r&lt;R</span> only the area fraction <span class=\"fl-inline\">r^2/R^2</span> of the uniform changing flux contributes. The enclosed effective current is <span class=\"fl-inline\">I r^2/R^2</span>, so</p><span class=\"fl-display\">B=\\frac{\\mu_0 I}{2\\pi R^2}\\,r.</span><p>The field vanishes on the axis and meets the exterior value <span class=\"fl-inline\">\\mu_0I/(2\\pi R)</span> at the rim.</p>",
  "other": {
   "A": "<p>Inverse-radius decay applies when the entire current is enclosed. Here a smaller loop encloses a smaller fraction.</p>",
   "B": "<p>A spherical inverse-square flux law does not apply to the circulation around a circle.</p>",
   "D": "<p>Constant field would make circulation proportional to the circumference. The enclosed changing flux grows with the area.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 14,
  "why": "<p>A changing electric field contributes <span class=\"fl-inline\">\\mathbf j_d=\\epsilon_0\\partial_t\\mathbf E</span> to the magnetic curl law. Across a vacuum gap its integral can equal the charging current in a lead even though electrons accumulate on the plates.</p>",
  "other": {
   "B": "<p>A probe of magnetic circulation in the gap can detect the contribution even where the conduction current vanishes.</p>",
   "C": "<p>The ideal plates store opposite charges. Electron transport through the vacuum would require a separate conduction mechanism.</p>",
   "D": "<p>This term involves the electric field derivative. Magnetic flux through a closed surface remains zero throughout the charging process.</p>"
  }
 },
 "MCQ-18": {
  "answer": "D",
  "page": 15,
  "why": "<p>In vacuum take the curl of Faraday's law and use the magnetic curl relation. Since <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=0</span> in the region, this gives</p><span class=\"fl-display\">\\nabla^2\\mathbf E=\\mu_0\\epsilon_0\\partial_t^2\\mathbf E.</span><p>The equation admits pulses moving at <span class=\"fl-inline\">1/\\sqrt{\\mu_0\\epsilon_0}</span> without any local current. A corresponding wave equation holds for the magnetic field.</p>",
  "other": {
   "A": "<p>A purely electrostatic potential would give zero electric curl, excluding the wave's changing magnetic field.</p>",
   "B": "<p>The added term enforces compatibility with charge conservation when the source density varies.</p>",
   "C": "<p>Taking the divergence of Faraday's law shows <span class=\"fl-inline\">\\partial_t(\\nabla\\cdot\\mathbf B)=0</span>. An initially vanishing magnetic divergence remains zero.</p>"
  }
 },
 "MCQ-19": {
  "answer": "A",
  "page": 15,
  "why": "<p>A point charge at rest feels <span class=\"fl-inline\">q\\mathbf E</span>. Motion adds a force perpendicular to both velocity and magnetic field,</p><span class=\"fl-display\">\\mathbf F=q(\\mathbf E+\\mathbf v\\times\\mathbf B).</span><p>Dotting with <span class=\"fl-inline\">\\mathbf v</span> leaves <span class=\"fl-inline\">q\\mathbf E\\cdot\\mathbf v</span>. Only the electric term does work on the particle in this frame.</p>",
  "other": {
   "B": "<p>At rest this would predict a force proportional to the magnetic field even when the electric field vanishes.</p>",
   "C": "<p>Divergence is a scalar. A uniform electric field has zero divergence yet accelerates a test charge.</p>",
   "D": "<p>Density times current describes local source quantities and has the wrong dimensions for a single-particle force.</p>"
  }
 },
 "MCQ-20": {
  "answer": "A",
  "page": 16,
  "why": "<p>For rest mass <span class=\"fl-inline\">m</span> write the mechanical momentum as <span class=\"fl-inline\">\\mathbf p=\\gamma m\\mathbf v</span>. At <span class=\"fl-inline\">v=0.8c</span>,</p><span class=\"fl-display\">\\gamma=(1-0.8^2)^{-1/2}=5/3.</span><p>This gives <span class=\"fl-inline\">p=4mc/3</span> and the low-speed limit returns <span class=\"fl-inline\">p\\simeq mv</span>.</p>",
  "other": {
   "B": "<p>Multiplication by <span class=\"fl-inline\">1-v^2/c^2</span> would send momentum to zero as speed approaches <span class=\"fl-inline\">c</span> from below.</p>",
   "C": "<p>A gauge transformation can change <span class=\"fl-inline\">\\mathbf A</span> while leaving the trajectory unchanged. The canonical momentum includes both mechanical momentum and <span class=\"fl-inline\">q\\mathbf A</span>.</p>",
   "D": "<p>Dividing <span class=\"fl-inline\">m\\mathbf v</span> by a speed squared gives the wrong dimensions and fails the low-speed limit.</p>"
  }
 },
 "MCQ-21": {
  "answer": "D",
  "page": 17,
  "why": "<p>Maxwell's equations determine the fields for given sources and data. To predict a trajectory one must also evolve the particle momentum,</p><span class=\"fl-display\">\\frac{d\\mathbf p}{dt}=q(\\mathbf E+\\mathbf v\\times\\mathbf B).</span><p>For example, opposite charges released from rest at the same point feel opposite electric forces.</p>",
  "other": {
   "A": "<p>Taking the divergence of the magnetic curl law already gives continuity when combined with Gauss's law.</p>",
   "B": "<p>Even a known force law leaves the initial particle state and the fields at the boundaries unspecified.</p>",
   "C": "<p>Electric field appears in Gauss's law, Faraday's law and the displacement term of the magnetic curl law.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 17,
  "why": "<p>The divergence of any smooth curl vanishes. Taking the divergence of the magnetic curl law therefore gives</p><span class=\"fl-display\">0=\\nabla\\cdot\\mathbf j+\\epsilon_0\\partial_t(\\nabla\\cdot\\mathbf E).</span><p>Substitute Gauss's law to recover continuity. If specified charge and current fail that test, the field equations cannot all hold for those sources.</p>",
  "other": {
   "A": "<p>One derived relation among sources does not supply the two independent curl laws or the initial divergence constraints.</p>",
   "B": "<p>A continuous current density does not tell us which fields are incident on the boundary or the potential imposed by a conductor.</p>",
   "D": "<p>Magnetic divergence belongs to the electromagnetic equations and is independent of gravitational attraction.</p>"
  }
 },
 "MCQ-23": {
  "answer": "C",
  "page": 18,
  "why": "<p>An analogy may suggest an equation. The independent test comes from using that equation to predict a measurement. For example, the field equations predict a wave speed from electric and magnetic measurements without assigning gears or other moving parts to the vacuum.</p>",
  "other": {
   "A": "<p>A successful prediction can be insensitive to details of the particular apparatus imagined during discovery.</p>",
   "B": "<p>Measurements supply the evidence for retaining, revising or rejecting the prediction when the original analogy is set aside.</p>",
   "D": "<p>One can test the wave-speed relation independently of any mechanical picture used to motivate its derivation.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 19,
  "why": "<p>The Maxwell–Lorentz model advances fields and particle trajectories. Interference between alternative paths of a single electron instead requires adding probability amplitudes before squaring. That additional rule belongs to quantum theory.</p>",
  "other": {
   "B": "<p>Continuity follows from the electromagnetic field equations and accounts for charge stored on a capacitor plate.</p>",
   "C": "<p>The source-free curl equations support transverse radio waves propagating at the vacuum speed of light.</p>",
   "D": "<p>The electric and magnetic forces on a classical charge are exactly the terms supplied by the Lorentz law.</p>"
  }
 },
 "MCQ-25": {
  "answer": "D",
  "page": 19,
  "why": "<p>Put a narrow rectangular loop across the isolated sheet. The two long sides have opposite traversals and opposite fields, so their contributions add. If their length is <span class=\"fl-inline\">\\ell</span>, the steady enclosed current is <span class=\"fl-inline\">K\\ell</span>.</p><span class=\"fl-display\">2B\\ell=\\mu_0K\\ell,\\qquad B=\\mu_0K/2.</span>",
  "other": {
   "A": "<p>Magnetic fields superpose linearly. Doubling the surface current doubles the field at each side.</p>",
   "B": "<p>This is the magnitude of the tangential jump. Reflection symmetry assigns half the jump to each side.</p>",
   "C": "<p>Electric permittivity appears in the electric field from surface charge. The magnetic circulation here is set by permeability and current.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 20,
  "why": "<p>At distance <span class=\"fl-inline\">d</span> from the sheet the earliest change can arrive at <span class=\"fl-inline\">t=d/c</span> in vacuum. For <span class=\"fl-inline\">0&lt;t&lt;d/c</span> the fields keep their previous values. Switching on the source creates a moving front separating those two regions.</p>",
  "other": {
   "A": "<p>The static solution presupposes that the source has acted long enough for the disturbance to reach the observation point.</p>",
   "B": "<p>The magnetic field changes at a finite-speed front coupled to an electric field change.</p>",
   "C": "<p>A vacuum plane front carries the transverse changes of both fields together. The electric disturbance has no head start.</p>"
  }
 },
 "MCQ-27": {
  "answer": "B",
  "page": 21,
  "why": "<p>Let the front sweep across a fixed rectangle with transverse edge <span class=\"fl-inline\">\\ell</span>. In time <span class=\"fl-inline\">dt</span> the magnetized area increases by <span class=\"fl-inline\">\\ell v\\,dt</span>. Faraday's law therefore relates the circulation magnitude to the flux growth,</p><span class=\"fl-display\">E\\ell=B\\ell v,\\qquad E=vB.</span><p>The minus sign fixes the relative field directions for the chosen normal.</p>",
  "other": {
   "A": "<p>The area gain per second is proportional to front speed. Dividing by speed reverses this dependence.</p>",
   "C": "<p>Increasing the magnetic jump increases the flux change and the electric circulation in the same proportion.</p>",
   "D": "<p>This relation uses the electric displacement term of the other curl law. The vacuum constants do not enter the swept magnetic flux.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 21,
  "why": "<p>Choose a rectangle with one long edge of length <span class=\"fl-inline\">\\ell</span> parallel to the magnetic field behind the front. The electric flux grows at rate <span class=\"fl-inline\">E\\ell v</span> in magnitude, giving</p><span class=\"fl-display\">B\\ell=\\mu_0\\epsilon_0 E\\ell v.</span><p>Since <span class=\"fl-inline\">\\mu_0\\epsilon_0=1/c^2</span>, the magnetic circulation law gives <span class=\"fl-inline\">c^2B=vE</span> independently of Faraday's law.</p>",
  "other": {
   "A": "<p>The factor <span class=\"fl-inline\">c^2</span> comes from dividing the magnetic circulation by <span class=\"fl-inline\">\\mu_0\\epsilon_0</span> and belongs on the magnetic side.</p>",
   "B": "<p>The displacement contribution contains <span class=\"fl-inline\">\\mu_0\\epsilon_0=1/c^2</span>. Multiplying by <span class=\"fl-inline\">c^2</span> instead reverses that coefficient.</p>",
   "C": "<p>The swept area grows by a length times <span class=\"fl-inline\">v\\,dt</span>. Only one power of speed enters the electric flux rate.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 22,
  "why": "<p>For a nonzero transverse step, Faraday's law gives <span class=\"fl-inline\">E=vB</span> and the magnetic curl law gives <span class=\"fl-inline\">c^2B=vE</span>. Eliminate <span class=\"fl-inline\">E</span>,</p><span class=\"fl-display\">c^2B=v^2B\\quad\\Longrightarrow\\quad v^2=c^2.</span><p>The speed is <span class=\"fl-inline\">c</span>. Opposite propagation directions correspond to opposite signs of a signed velocity.</p>",
  "other": {
   "B": "<p>The elimination determines the square of the speed. Take the positive square root to obtain the speed.</p>",
   "C": "<p>Electric and magnetic fields have different SI units. Their magnitude ratio, rather than their sum, has speed units.</p>",
   "D": "<p>Zero speed would force <span class=\"fl-inline\">E=0</span> from the first relation and <span class=\"fl-inline\">B=0</span> from the second, removing the step.</p>"
  }
 },
 "MCQ-30": {
  "answer": "B",
  "page": 23,
  "why": "<p>For a vacuum wave with propagation unit vector <span class=\"fl-inline\">\\hat{\\mathbf n}</span>, the transverse fields obey</p><span class=\"fl-display\">\\mathbf B=\\frac{\\hat{\\mathbf n}\\times\\mathbf E}{c}.</span><p>The vector triple product then gives <span class=\"fl-inline\">\\mathbf E\\times\\mathbf B=(E^2/c)\\hat{\\mathbf n}</span>. This checks the energy flow as well as the sign.</p>",
  "other": {
   "A": "<p>The magnetic field of the wave is transverse. A vector along the propagation direction would also have the wrong units here.</p>",
   "C": "<p>The ratio <span class=\"fl-inline\">E/B</span> is one speed in SI units. A magnitude alone cannot determine the handedness.</p>",
   "D": "<p>Reversing the cross product changes the magnetic sign and would send the energy opposite to the stated direction.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 23,
  "why": "<p>At time <span class=\"fl-inline\">t&gt;T</span> after turn-on, the leading front is at <span class=\"fl-inline\">ct</span> and the trailing front at <span class=\"fl-inline\">c(t-T)</span> on the positive side. The separation stays fixed,</p><span class=\"fl-display\">\\Delta x=ct-c(t-T)=cT.</span><p>For a <span class=\"fl-inline\">2\\,\\mathrm{ns}</span> drive the pulse is about <span class=\"fl-inline\">0.60\\,\\mathrm m</span> thick.</p>",
  "other": {
   "A": "<p>Duration divided by speed has units of time squared per length. A distance requires multiplying by speed.</p>",
   "C": "<p>A speed divided by a time has acceleration units and would shrink the pulse as the source stays on longer.</p>",
   "D": "<p>The second factor of duration gives units of length times time. Both fronts move at constant speed.</p>"
  }
 },
 "MCQ-32": {
  "answer": "A",
  "page": 24,
  "why": "<p>Turning the sheet off launches a trailing change. This change travels at the same speed as the leading front, so it cannot overtake it. Between the two fronts the existing field and its energy continue to propagate according to the vacuum equations.</p>",
  "other": {
   "B": "<p>Instantaneous disappearance at a distance would transmit the turn-off signal faster than light.</p>",
   "C": "<p>The detached pulse has zero electric divergence in vacuum. Propagation leaves the local charge density zero.</p>",
   "D": "<p>The source duration fixes the spatial length of the pulse. Vacuum field equations continue to set the front speed.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 25,
  "why": "<p>The field magnitudes emitted on either side of the sheet are <span class=\"fl-inline\">B=\\mu_0K/2</span> and <span class=\"fl-inline\">E=cB</span>. Their energy flux per side is</p><span class=\"fl-display\">S=\\frac{EB}{\\mu_0}=\\frac{\\mu_0 c K^2}{4}.</span><p>Replacing <span class=\"fl-inline\">K</span> by <span class=\"fl-inline\">2K</span> multiplies each field by two and the flux by four.</p>",
  "other": {
   "A": "<p>The magnetic amplitude doubles. The electric amplitude also doubles and contributes a second factor.</p>",
   "B": "<p>The speed stays fixed but the energy carried by a unit volume of wave increases.</p>",
   "D": "<p>The emitted flux grows with the squared current. Halving this flux would require reducing the current amplitude.</p>"
  }
 },
 "MCQ-34": {
  "answer": "C",
  "page": 25,
  "why": "<p>Represent the square drive as a positive step at zero plus a negative step at <span class=\"fl-inline\">T</span>. At distance <span class=\"fl-inline\">x&gt;0</span> the corresponding field steps arrive at <span class=\"fl-inline\">x/c</span> and <span class=\"fl-inline\">T+x/c</span>. The observer sees a constant field between arrivals and cancellation after the second.</p>",
  "other": {
   "A": "<p>Each step solution assumes a specified initial field. Superposition of those solutions preserves the combined initial data.</p>",
   "B": "<p>Delaying one step changes its arrival time at a fixed position. Both steps still travel at <span class=\"fl-inline\">c</span>.</p>",
   "D": "<p>Divergence is linear, so the sum of two divergence-free magnetic fields remains divergence free.</p>"
  }
 },
 "MCQ-35": {
  "answer": "C",
  "page": 26,
  "why": "<p>Compare the field equation with the standard wave equation. Its second time derivative carries coefficient <span class=\"fl-inline\">\\mu_0\\epsilon_0=1/c^2</span>, so</p><span class=\"fl-display\">c=\\frac{1}{\\sqrt{\\mu_0\\epsilon_0}}</span><span class=\"fl-display\">\\simeq 3.00\\times10^8\\,\\mathrm{m/s}.</span><p>The product has units <span class=\"fl-inline\">\\mathrm{s^2/m^2}</span>. Taking its inverse square root gives the required units.</p>",
  "other": {
   "A": "<p>The product is the inverse square of a speed. Its value in SI is about <span class=\"fl-inline\">1.11\\times10^{-17}\\,\\mathrm{s^2/m^2}</span>.</p>",
   "B": "<p>The square root of this ratio gives the impedance of free space. Its units are ohms.</p>",
   "D": "<p>The square root gives the time to travel a unit distance, about <span class=\"fl-inline\">3.34\\,\\mathrm{ns/m}</span>.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 27,
  "why": "<p>Let every numerical charge and current be multiplied by <span class=\"fl-inline\">a</span> while mechanical units stay fixed. Coulomb force is proportional to <span class=\"fl-inline\">q_1q_2/\\epsilon_0</span> and the wire force to <span class=\"fl-inline\">\\mu_0I_1I_2</span>. Preserving the forces requires</p><span class=\"fl-display\">\\epsilon_0'=a^2\\epsilon_0,\\qquad \\mu_0'=\\mu_0/a^2.</span><p>The product <span class=\"fl-inline\">\\mu_0\\epsilon_0</span> and thus the predicted speed stay unchanged.</p>",
  "other": {
   "A": "<p>In SI, permittivity has units of farads per metre and its numerical value depends on the charge convention.</p>",
   "B": "<p>Current remains the derivative of charge with respect to time. Changing the charge unit therefore rescales both numerical values.</p>",
   "C": "<p>Magnetic force measurements use currents. Their numerical conversion changes alongside the conversion in electric force measurements.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 27,
  "why": "<p>For a single vacuum plane wave, the divergence equations give <span class=\"fl-inline\">\\mathbf k\\cdot\\mathbf E=\\mathbf k\\cdot\\mathbf B=0</span>. Faraday's law additionally imposes <span class=\"fl-inline\">\\mathbf k\\times\\mathbf E=\\omega\\mathbf B</span>. Thus the electric field, magnetic field and propagation direction are mutually perpendicular wherever the wave fields are nonzero.</p>",
  "other": {
   "A": "<p>A longitudinal electric wave component would give electric divergence in an empty region.</p>",
   "B": "<p>Longitudinal oscillations of either field would violate the vacuum divergence equations for a single plane wave.</p>",
   "D": "<p>If both fields were parallel their cross product would vanish. A traveling plane wave carries energy along its propagation direction.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 28,
  "why": "<p>For a plane wave, <span class=\"fl-inline\">B=kE/\\omega</span> because the electric field is transverse. In vacuum <span class=\"fl-inline\">\\omega/k=c</span>, so</p><span class=\"fl-display\">E=cB.</span><p>For example, <span class=\"fl-inline\">B=10\\,\\mathrm{nT}</span> corresponds to <span class=\"fl-inline\">E\\simeq3.0\\,\\mathrm{V/m}</span>. Both vanish together at a zero crossing.</p>",
  "other": {
   "A": "<p>This inverts the speed factor. The ratio of a volt per metre to a tesla has velocity units.</p>",
   "C": "<p>One power of speed converts the magnetic field to the electric field. A second power supplies an extra velocity unit.</p>",
   "D": "<p>Electric and magnetic fields have different SI units. Their numerical values in volts per metre and teslas differ by the numerical value of <span class=\"fl-inline\">c</span>.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 29,
  "why": "<p>Insert the wave direction and electric vector into the vacuum relation,</p><span class=\"fl-display\">\\mathbf B=\\frac{E}{c}\\,\\hat{\\mathbf x}\\times\\hat{\\mathbf y}</span><span class=\"fl-display\">=\\frac{E}{c}\\,\\hat{\\mathbf z}.</span><p>As a second check, <span class=\"fl-inline\">\\hat{\\mathbf y}\\times\\hat{\\mathbf z}=\\hat{\\mathbf x}</span> puts the energy flow along the specified positive axis.</p>",
  "other": {
   "A": "<p>This sign gives <span class=\"fl-inline\">\\hat{\\mathbf y}\\times(-\\hat{\\mathbf z})=-\\hat{\\mathbf x}</span> and reverses the direction of energy flow.</p>",
   "C": "<p>A field opposite to the electric vector would be collinear with it and make the energy flux vanish.</p>",
   "D": "<p>A field along the positive <span class=\"fl-inline\">x</span> axis would have a longitudinal component, excluded by the plane-wave equations.</p>"
  }
 },
 "MCQ-40": {
  "answer": "A",
  "page": 29,
  "why": "<p>Substitute <span class=\"fl-inline\">B=E/c</span> in the magnetic energy density and use <span class=\"fl-inline\">1/(\\mu_0c^2)=\\epsilon_0</span>,</p><span class=\"fl-display\">u_B=\\frac{B^2}{2\\mu_0}=\\frac{\\epsilon_0 E^2}{2}=u_E.</span><p>The equality holds instant by instant for a single traveling plane wave. Its total energy density is <span class=\"fl-inline\">\\epsilon_0 E^2</span>.</p>",
  "other": {
   "B": "<p>In a single traveling wave the two fields are in phase. Alternating electric and magnetic storage is possible in a standing wave.</p>",
   "C": "<p>The total density equals twice the electric contribution because the magnetic contribution equals the electric one.</p>",
   "D": "<p>A nonzero transverse electric wave must be accompanied by a magnetic field with amplitude <span class=\"fl-inline\">E/c</span>.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 30,
  "why": "<p>In vacuum the Poynting vector is <span class=\"fl-inline\">\\mathbf S=\\mathbf E\\times\\mathbf B/\\mu_0</span>. For a traveling plane wave substitution gives</p><span class=\"fl-display\">\\mathbf S=\\epsilon_0 cE^2\\,\\hat{\\mathbf n}.</span><p>Its direction is the propagation direction and its magnitude equals wave energy density times speed.</p>",
  "other": {
   "A": "<p>Reversing the order of the cross product would yield this sign and describe energy going the wrong way.</p>",
   "B": "<p>The cross product is perpendicular to the electric vector. The electric vector indicates linear polarization in a linearly polarized wave.</p>",
   "D": "<p>Waves transport energy through regions that have no local charge current at all.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 30,
  "why": "<p>Choose <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span>. Its divergence is automatically zero because the two orders of each mixed partial derivative cancel for smooth potentials,</p><span class=\"fl-display\">\\nabla\\cdot(\\nabla\\times\\mathbf A)=0.</span><p>This construction leaves the other field equations to determine which potential fits the sources and data.</p>",
  "other": {
   "A": "<p>The divergence of a negative gradient is a negative Laplacian. That Laplacian need not vanish for an arbitrary scalar.</p>",
   "B": "<p>A vector divergence produces a scalar, so it cannot give the three components of the magnetic field.</p>",
   "D": "<p>Differentiating a vector potential in time yields a contribution to the electric field. Its divergence may be nonzero.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 31,
  "why": "<p>Insert <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span> into Faraday's law to find</p><span class=\"fl-display\">\\nabla\\times(\\mathbf E+\\partial_t\\mathbf A)=0.</span><p>Locally the bracket is a negative scalar gradient. Solving gives <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi-\\partial_t\\mathbf A</span>, including the part that can circulate.</p>",
  "other": {
   "A": "<p>A scalar time derivative cannot specify a vector field. Even a time-independent scalar potential can give a nonzero electric field.</p>",
   "B": "<p>Curl of the vector potential is the magnetic field. Electric induction involves its time dependence.</p>",
   "C": "<p>A pure gradient has zero curl. It cannot reproduce Faraday circulation around changing magnetic flux.</p>"
  }
 },
 "MCQ-44": {
  "answer": "B",
  "page": 32,
  "why": "<p>For a smooth scalar <span class=\"fl-inline\">\\chi</span>, add <span class=\"fl-inline\">\\nabla\\chi</span> to <span class=\"fl-inline\">\\mathbf A</span> and subtract <span class=\"fl-inline\">\\partial_t\\chi</span> from <span class=\"fl-inline\">\\phi</span>. The field changes are</p><span class=\"fl-display\">\\Delta\\mathbf B=\\nabla\\times\\nabla\\chi=0,</span><span class=\"fl-display\">\\Delta\\mathbf E=\\nabla\\partial_t\\chi-\\partial_t\\nabla\\chi=0.</span><p>The mixed derivatives cancel. The transformation works even when the gauge function varies in time.</p>",
  "other": {
   "A": "<p>The magnetic field and charge density have different dimensions and roles from the vector and scalar potentials.</p>",
   "C": "<p>This leaves a change <span class=\"fl-inline\">-\\partial_t\\nabla\\chi</span> in the electric field, generally nonzero for a time-dependent gauge function.</p>",
   "D": "<p>A time derivative of a scalar cannot be subtracted from a vector. A spatial gradient cannot be added to a scalar.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 32,
  "why": "<p>In the potential form of the magnetic curl equation a gradient multiplies a combination of the two potentials. The Lorenz gauge sets this combination to zero,</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf A+c^{-2}\\partial_t\\phi=0.</span><p>The remaining scalar and vector equations are separate wave equations driven by charge and current.</p>",
  "other": {
   "B": "<p>Gauss's law sets the divergence of the electric field equal to <span class=\"fl-inline\">\\rho/\\epsilon_0</span>. It does not set the divergence of a vector potential to that value.</p>",
   "C": "<p>Zero curl of <span class=\"fl-inline\">\\mathbf A</span> would require a vanishing magnetic field. Choosing a gauge cannot impose that physical restriction.</p>",
   "D": "<p>The expression on the left is the negative electric field. Setting it to zero would rule out an electric wave.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 33,
  "why": "<p>Substitute <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi-\\partial_t\\mathbf A</span> into Gauss's law. Using <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A=-c^{-2}\\partial_t\\phi</span> and multiplying through by minus one gives</p><span class=\"fl-display\">(\\nabla^2-c^{-2}\\partial_t^2)\\phi=-\\rho/\\epsilon_0.</span><p>With this choice of operator, the static limit correctly reproduces Poisson's equation.</p>",
  "other": {
   "B": "<p>The current density is a vector. It provides the source for the vector-potential equation.</p>",
   "C": "<p>A charged region contributes even if all sources are stationary. In that limit the scalar potential still satisfies Poisson's equation.</p>",
   "D": "<p>Magnetic divergence vanishes identically, even in a volume containing a net electric charge.</p>"
  }
 },
 "MCQ-47": {
  "answer": "C",
  "page": 34,
  "why": "<p>Use <span class=\"fl-inline\">\\mathbf B=\\nabla\\times\\mathbf A</span> and expand the double curl in the Ampère–Maxwell equation. In Lorenz gauge the gradient of <span class=\"fl-inline\">\\nabla\\cdot\\mathbf A</span> cancels the scalar-potential term, leaving</p><span class=\"fl-display\">(\\nabla^2-c^{-2}\\partial_t^2)\\mathbf A=-\\mu_0\\mathbf j.</span><p>Each Cartesian component is driven by the corresponding current component.</p>",
  "other": {
   "A": "<p>Charge density drives the scalar equation. It supplies no direction for the three components here.</p>",
   "B": "<p>The field cross product determines energy flux. A free wave can carry this flux where the vector equation has zero local source.</p>",
   "D": "<p>A steady current can source a magnetic field with no changing charge density. Continuity determines only the divergence of the current.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 34,
  "why": "<p>Put <span class=\"fl-inline\">\\xi=x-ct</span>. A fixed feature moves along <span class=\"fl-inline\">x=\\xi+ct</span>, so it travels in the positive direction. Differentiating twice gives</p><span class=\"fl-display\">\\partial_x^2 f=f''(\\xi),\\qquad\\partial_t^2 f=c^2f''(\\xi).</span><p>These terms cancel in the one-dimensional homogeneous wave equation for any twice differentiable profile.</p>",
  "other": {
   "A": "<p>The quantity <span class=\"fl-inline\">c/t</span> has acceleration units and cannot be subtracted from a distance.</p>",
   "B": "<p>A feature of constant <span class=\"fl-inline\">xt</span> moves like <span class=\"fl-inline\">1/t</span> for positive times. Its velocity generally changes with time.</p>",
   "D": "<p>This also solves the wave equation, but a fixed argument <span class=\"fl-inline\">x+ct</span> moves toward decreasing <span class=\"fl-inline\">x</span>.</p>"
  }
 },
 "MCQ-49": {
  "answer": "B",
  "page": 35,
  "why": "<p>The zero function solves a homogeneous wave equation, and so does a traveling profile <span class=\"fl-inline\">f(x-ct)</span>. An incoming pulse can therefore cross the source-free region. Compatible initial data and boundary values select the actual solution.</p>",
  "other": {
   "A": "<p>A time-varying profile can have a nonzero second time derivative exactly balanced by its spatial curvature.</p>",
   "C": "<p>The relative coefficients of the spatial and time derivatives set the characteristic wave speed in vacuum.</p>",
   "D": "<p>A vanishing source term leaves the homogeneous solutions available. Even for zero fields the potential representation has gauge freedom.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 35,
  "why": "<p>A signal emitted at <span class=\"fl-inline\">t_s</span> and traveling a distance <span class=\"fl-inline\">R</span> at speed <span class=\"fl-inline\">c</span> arrives at <span class=\"fl-inline\">t=t_s+R/c</span>. Solving for the emission time gives</p><span class=\"fl-display\">t_s=t-R/c.</span><p>At <span class=\"fl-inline\">R=300\\,\\mathrm m</span> the observed response samples the source about one microsecond earlier.</p>",
  "other": {
   "B": "<p>An instantaneous model would sample the source at observation time regardless of distance.</p>",
   "C": "<p>The difference <span class=\"fl-inline\">R/c</span> is a physical flight time. Changing the potential representation does not change a clock's unit.</p>",
   "D": "<p>For positive distance the emission time is earlier than the observation. An advanced argument would have the opposite sign.</p>"
  }
 },
 "FRQ-01": {
  "page": 36,
  "why": "<p><b>(a)</b> Take a fixed volume <span class=\"fl-inline\">V</span> with outward area element <span class=\"fl-inline\">d\\mathbf a</span> and <span class=\"fl-inline\">Q_V=\\int_V\\rho\\,dV</span>. Integrating the divergence equations and using the divergence theorem gives</p><span class=\"fl-display\">\\nabla\\cdot\\mathbf E=\\rho/\\epsilon_0,\\qquad \\nabla\\cdot\\mathbf B=0,</span><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf E\\cdot d\\mathbf a=Q_V/\\epsilon_0,</span><span class=\"fl-display\">\\oint_{\\partial V}\\mathbf B\\cdot d\\mathbf a=0.</span><p>Charge supplies net electric flux. No isolated magnetic charge appears in these equations.</p><p><b>(b)</b> Choose a fixed oriented surface <span class=\"fl-inline\">S</span> and traverse its boundary <span class=\"fl-inline\">C</span> by the right-hand rule. Let <span class=\"fl-inline\">I_S</span> be current through <span class=\"fl-inline\">S</span> and <span class=\"fl-inline\">\\Phi_E,\\Phi_B</span> its signed field fluxes. The curl equations are</p><span class=\"fl-display\">\\nabla\\times\\mathbf E=-\\partial_t\\mathbf B,</span><span class=\"fl-display\">\\nabla\\times\\mathbf B=\\mu_0(\\mathbf j+\\epsilon_0\\partial_t\\mathbf E).</span><p>Stokes's theorem converts them to</p><span class=\"fl-display\">\\oint_C\\mathbf E\\cdot d\\boldsymbol\\ell=-\\frac{d\\Phi_B}{dt},</span><span class=\"fl-display\">\\oint_C\\mathbf B\\cdot d\\boldsymbol\\ell</span><span class=\"fl-display\">=\\mu_0\\left(I_S+\\epsilon_0\\frac{d\\Phi_E}{dt}\\right).</span><p><b>(c)</b> The divergence equations constrain each snapshot of the fields. The curl laws give <span class=\"fl-inline\">\\partial_t\\mathbf B</span> and <span class=\"fl-inline\">\\partial_t\\mathbf E</span> from that snapshot and the current. Taking a divergence of the evolution equations gives</p><span class=\"fl-display\">\\partial_t(\\nabla\\cdot\\mathbf B)=0,</span><span class=\"fl-display\">\\partial_t(\\epsilon_0\\nabla\\cdot\\mathbf E-\\rho)</span><span class=\"fl-display\">=-\\nabla\\cdot\\mathbf j-\\partial_t\\rho=0</span><p>for conserved sources. Thus valid initial constraints persist. Boundary conditions must remain compatible.</p><p><b>(d)</b> Electric flux has units <span class=\"fl-inline\">\\mathrm{V\\,m}</span>, as does charge divided by permittivity. A uniform magnetic field gives zero closed flux by cancellation on opposite faces of a box. In the curl laws both <span class=\"fl-inline\">I_S</span> and <span class=\"fl-inline\">\\epsilon_0\\,d\\Phi_E/dt</span> are amperes. Reversing both normal and traversal reverses each signed equation consistently. With all time derivatives zero we recover the two static curl laws.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State both divergence equations. Give both outward fluxes. Interpret the source difference.</li><li><b>Part (b), 3 points.</b> State both curl laws. Translate each to circulation. Match loop orientation to the normal.</li><li><b>Part (c), 3 points.</b> Identify initial constraints. Explain evolution by curls. Link constraint preservation to continuity.</li><li><b>Part (d), 3 points.</b> Check electric flux units. Check closed magnetic flux. Test orientation, units or the static curl limit.</li></ul><h4>Alternative approach</h4><p>Equivalent integral-first organization receives full credit if all four laws, orientations, and general-versus-static status are correct.</p><h4>Common errors</h4><p>A flux through a closed surface and a circulation around a closed curve use different boundaries. Faraday's minus sign and the electric flux derivative in magnetic circulation both survive a consistent change of orientation.</p>"
 },
 "FRQ-02": {
  "page": 37,
  "why": "<p><b>(a)</b> Apply the divergence operator to the magnetic curl law. The divergence of a smooth curl vanishes identically because mixed spatial derivatives cancel in pairs. Divide by <span class=\"fl-inline\">\\mu_0</span> to get</p><span class=\"fl-display\">0=\\nabla\\cdot\\mathbf j+\\epsilon_0\\nabla\\cdot(\\partial_t\\mathbf E).</span><p><b>(b)</b> Commute the spatial and time derivatives and insert the electric divergence law,</p><span class=\"fl-display\">\\epsilon_0\\partial_t(\\nabla\\cdot\\mathbf E)=\\partial_t\\rho.</span><p>The previous equation then becomes the local charge balance</p><span class=\"fl-display\">\\partial_t\\rho+\\nabla\\cdot\\mathbf j=0.</span><p><b>(c)</b> The volume is fixed, so the derivative can pass outside the integral. With <span class=\"fl-inline\">d\\mathbf a</span> directed outward the divergence theorem gives</p><span class=\"fl-display\">\\frac{d}{dt}\\int_V\\rho\\,dV=-\\oint_{\\partial V}\\mathbf j\\cdot d\\mathbf a.</span><p>The integral on the left counts charge before differentiation. The surface integral measures net outward current. For example, <span class=\"fl-inline\">2\\,\\mathrm{mA}</span> entering and <span class=\"fl-inline\">5\\,\\mathrm{mA}</span> leaving reduce the stored charge by <span class=\"fl-inline\">3\\,\\mathrm{\\mu C}</span> each millisecond.</p><p><b>(d)</b> Without <span class=\"fl-inline\">\\epsilon_0\\partial_t\\mathbf E</span> the divergence calculation would force <span class=\"fl-inline\">\\nabla\\cdot\\mathbf j=0</span>. Charge conservation would then require <span class=\"fl-inline\">\\partial_t\\rho=0</span> everywhere. A plate gaining charge from a lead violates this requirement. The gap field changes precisely as the plate accumulates charge.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Start from the full magnetic curl law. Use the divergence identity. Retain both source terms.</li><li><b>Part (b), 3 points.</b> Justify interchanging derivatives. Substitute Gauss's law. Obtain the local balance with the correct sign.</li><li><b>Part (c), 3 points.</b> Integrate over the fixed volume. Use the outward normal. Relate net current to charge change.</li><li><b>Part (d), 3 points.</b> Find the spurious condition on current. Derive its implication for charge. Exhibit a charging counterexample.</li></ul><h4>Alternative approach</h4><p>An integral proof using two spanning surfaces and a closed volume is acceptable if it reaches the local continuity equation under appropriate smoothness.</p><h4>Common errors</h4><p>The divergence of a curl vanishes exactly. An apparent loss of charge from a selected volume may simply be outward current through the boundary.</p>"
 },
 "FRQ-03": {
  "page": 38,
  "why": "<p><b>(a)</b> On a fixed sphere every area element has the same radial current density. With outward flow positive, integrated continuity gives</p><span class=\"fl-display\">\\partial_t Q(r,t)=-4\\pi r^2 j_r(r,t).</span><p>Positive outward current therefore reduces the enclosed charge at that radius.</p><p><b>(b)</b> The electric field is radial by symmetry. Gauss's law and differentiation with <span class=\"fl-inline\">r</span> held fixed give</p><span class=\"fl-display\">E_r=\\frac{Q(r,t)}{4\\pi\\epsilon_0r^2},</span><span class=\"fl-display\">\\partial_t E_r=\\frac{\\partial_t Q}{4\\pi\\epsilon_0r^2}=-\\frac{j_r}{\\epsilon_0}.</span><p>For outward positive current the signed radial electric field decreases.</p><p><b>(c)</b> Insert the two local densities into the magnetic curl law,</p><span class=\"fl-display\">\\nabla\\times\\mathbf B</span><span class=\"fl-display\">=\\mu_0(j_r+\\epsilon_0\\partial_t E_r)\\hat{\\mathbf r}</span><span class=\"fl-display\">=\\mu_0(j_r-j_r)\\hat{\\mathbf r}=\\mathbf0.</span><p>The cancellation occurs point by point at every regular radius. It is stronger than cancellation of a single integrated current.</p><p><b>(d)</b> With no imposed field and fully spherical initial and boundary data, any rotationally symmetric magnetic field must be radial. The magnetic flux through a sphere would be <span class=\"fl-inline\">4\\pi r^2B_r</span>. Since it must vanish, <span class=\"fl-inline\">\\mathbf B=0</span>. Breaking the angular symmetry can leave a nonzero local effective current, allowing magnetic multipoles or radiation. Charge conservation still holds.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use spherical symmetry. Integrate current over area. Apply the charge-loss sign.</li><li><b>Part (b), 3 points.</b> Solve for the radial field. Differentiate at fixed radius. Substitute the outward current.</li><li><b>Part (c), 3 points.</b> Combine the two densities. Exhibit pointwise cancellation. Conclude zero magnetic curl.</li><li><b>Part (d), 3 points.</b> Apply the symmetry to the allowed field. Exclude radial flux by magnetic Gauss law. Explain what can change with broken symmetry.</li></ul><h4>Alternative approach</h4><p>A symmetry-first answer earns full credit if the local conduction-displacement cancellation is then derived explicitly.</p><h4>Common errors</h4><p>Zero curl alone would permit an applied uniform magnetic field. Excluding that solution uses the boundary data and spherical symmetry.</p>"
 },
 "FRQ-04": {
  "page": 39,
  "why": "<p><b>(a)</b> Fix the contour orientation to count current entering the positive plate as positive. For any fixed spanning surface <span class=\"fl-inline\">S</span> define</p><span class=\"fl-display\">I_{\\rm eff}(S)=\\int_S\\mathbf j\\cdot d\\mathbf a+\\epsilon_0\\frac{d\\Phi_E(S)}{dt}.</span><p>For a small cut across a good lead in the ideal lumped model, the first term is <span class=\"fl-inline\">I(t)</span> and the second is negligible. Hence <span class=\"fl-inline\">\\oint_C\\mathbf B\\cdot d\\boldsymbol\\ell\\simeq\\mu_0 I(t)</span>.</p><p><b>(b)</b> In an ideal vacuum gap no carriers cross between plates. Neglect fringing and take <span class=\"fl-inline\">A</span> as the full plate area. Then <span class=\"fl-inline\">E=Q/(\\epsilon_0 A)</span> and</p><span class=\"fl-display\">\\Phi_E=EA=Q/\\epsilon_0,</span><span class=\"fl-display\">I_{\\rm eff}=\\epsilon_0\\frac{d\\Phi_E}{dt}=\\frac{dQ}{dt}=I.</span><p>The same circulation now comes from changing electric flux.</p><p><b>(c)</b> Orient both surfaces by the same loop. Joining the first to the reversed second gives a closed surface. Its flux of effective current density is</p><span class=\"fl-display\">I_{\\rm eff}(S_1)-I_{\\rm eff}(S_2)</span><span class=\"fl-display\">=\\int_V(\\nabla\\cdot\\mathbf j+\\partial_t\\rho)\\,dV=0.</span><p>Here electric Gauss's law converts the displacement term and continuity makes the integrand vanish. Surface independence is exact for the sum.</p><p><b>(d)</b> Fringing spreads electric flux beyond the geometric plate area; leakage adds conduction through the dielectric; rapid drive introduces retardation, radiation, and nonuniform current. These effects alter the distributions but not the exact Ampere-Maxwell law. One must integrate both source terms over the actual surface.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the signed source. Evaluate conduction through the lead. State the approximation for electric flux and resulting circulation.</li><li><b>Part (b), 3 points.</b> Exclude conduction in the ideal gap. Express flux in terms of plate charge. Differentiate with the permittivity factor.</li><li><b>Part (c), 3 points.</b> Form the closed surface with the correct sign. Use Gauss's law and continuity. Conclude equal circulation around the common edge.</li><li><b>Part (d), 3 points.</b> Explain fringe flux. Include leakage current. Explain the limits of uniform instantaneous fields at high frequency.</li></ul><h4>Alternative approach</h4><p>A differential continuity proof is acceptable for part (c) if it is connected explicitly to the common contour.</p><h4>Common errors</h4><p>Treating the two spanning surfaces as two contributions to add would count the charging current twice. They are two ways to evaluate one loop integral.</p>"
 },
 "FRQ-05": {
  "page": 41,
  "why": "<p><b>(a)</b> In the ideal gap the changing electric flux gives a uniform displacement current density <span class=\"fl-inline\">j_d=I/(\\pi R^2)</span>. Inside the rim a disk of radius <span class=\"fl-inline\">r</span> captures only a fraction of that current,</p><span class=\"fl-display\">I_d(r)=j_d\\pi r^2=I\\frac{r^2}{R^2}.</span><p><b>(b)</b> A circular path in the gap has length <span class=\"fl-inline\">2\\pi r</span> with the same tangential field throughout. The right-hand rule about the axial effective current fixes its azimuthal direction.</p><span class=\"fl-display\">2\\pi r B_\\varphi=\\mu_0 I_d(r),</span><span class=\"fl-display\">B_\\varphi=\\frac{\\mu_0 I r}{2\\pi R^2}\\qquad (r&lt;R).</span><p><b>(c)</b> Outside the plate radius, the effective current stops increasing. Thus</p><span class=\"fl-display\">B_\\varphi=\\frac{\\mu_0 I}{2\\pi r}\\qquad (r&gt;R).</span><p>At <span class=\"fl-inline\">r=R</span> both expressions yield <span class=\"fl-inline\">\\mu_0 I/(2\\pi R)</span>. The ideal field is continuous although its radial derivative changes sign at the edge.</p><p><b>(d)</b> The field is linear in current and vanishes on the axis. At <span class=\"fl-inline\">r=R/2</span> and <span class=\"fl-inline\">r=2R</span> its magnitude is half the rim value in each case. Once charging stops and transients pass, this magnetic contribution vanishes. Fringing smooths the sharp edge of the flux distribution. Fast driving requires the full time-dependent fields.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Find the full displacement current. Divide by plate area. Integrate over the smaller disk.</li><li><b>Part (b), 3 points.</b> Use circular symmetry. Substitute the enclosed current. Give the magnetic magnitude and direction.</li><li><b>Part (c), 3 points.</b> Enclose all the flux. Solve the exterior equation. Match at the rim.</li><li><b>Part (d), 3 points.</b> Test the axis and radial scaling. Check dependence on current. Identify real edge and transient effects.</li></ul><h4>Alternative approach</h4><p>A solution written in terms of <i>dE/dt</i> earns full credit if it is converted consistently to <i>I</i>.</p><h4>Common errors</h4><p>Using the whole plate current for a tiny interior loop predicts an artificial singularity. First compute the changing flux through the portion actually enclosed.</p>"
 },
 "FRQ-06": {
  "page": 42,
  "why": "<p><b>(a)</b> Specify the source charges and currents, material response, chamber geometry, initial fields and boundary data. Solve Maxwell's equations. With the ion's initial position and momentum, evaluate the fields at its location and integrate the motion. Convert the resulting path to a detector position or arrival time and check charge and energy balances.</p><p><b>(b)</b> For ion mass <span class=\"fl-inline\">m</span>, charge <span class=\"fl-inline\">q</span> and velocity <span class=\"fl-inline\">\\mathbf v=\\dot{\\mathbf r}</span>, the relativistic equations are</p><span class=\"fl-display\">\\dot{\\mathbf p}=q(\\mathbf E+\\mathbf v\\times\\mathbf B),</span><span class=\"fl-display\">\\mathbf p=\\frac{m\\mathbf v}{\\sqrt{1-v^2/c^2}}.</span><p>At low speed <span class=\"fl-inline\">\\mathbf p\\simeq m\\mathbf v</span>. The power is <span class=\"fl-inline\">q\\mathbf E\\cdot\\mathbf v</span> because the magnetic force is perpendicular to the velocity.</p><p><b>(c)</b> A moving charge distribution contributes both density <span class=\"fl-inline\">\\rho</span> and current <span class=\"fl-inline\">\\mathbf j=\\rho\\mathbf v</span>. In a coupled model update the sources with the particle motion, conserve charge and use the updated fields in subsequent steps. Neglect this feedback for a test ion only when its effect is small. A point particle's singular self-field calls for a separate self-force treatment.</p><p><b>(d)</b> Matter-wave interference, spin, and microscopic state evolution require quantum mechanics or quantum electrodynamics. Strong gravity requires general relativity rather than Newtonian gravitation. Point-charge self-force and radiation reaction also need refinements beyond the simplest Lorentz-force treatment.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Supply sources and field data. Evolve the particle from its initial state. Connect the path to a measurable prediction.</li><li><b>Part (b), 3 points.</b> State the Lorentz force. Relate force to relativistic momentum. Check a mechanical limit or power balance.</li><li><b>Part (c), 3 points.</b> Relate motion to sources. Explain the field update and continuity. Justify the test-particle limit.</li><li><b>Part (d), 3 points.</b> Identify a microscopic effect and its quantum treatment. Give a distinct limitation. Name the corresponding extension to the model.</li></ul><h4>Alternative approach</h4><p>A continuum charged-fluid chain is acceptable if the force density, motion equation, and source update are all specified.</p><h4>Common errors</h4><p>A field solution does not provide the ion's initial momentum. At relativistic speeds use the derivative of momentum in the force law because the Lorentz factor itself can change.</p>"
 },
 "FRQ-07": {
  "page": 43,
  "why": "<p><b>(a)</b> For smooth fields take the divergence of Faraday's evolution equation. Commuting derivatives gives</p><span class=\"fl-display\">\\partial_t(\\nabla\\cdot\\mathbf B)</span><span class=\"fl-display\">=-\\nabla\\cdot(\\nabla\\times\\mathbf E)=0.</span><p>The initial value of the divergence persists. An initially zero value stays zero, and an initial error also persists under this exact evolution.</p><p><b>(b)</b> Rearrange the magnetic curl law as <span class=\"fl-inline\">\\partial_t\\mathbf E=c^2\\nabla\\times\\mathbf B-\\mathbf j/\\epsilon_0</span>. Taking the divergence and subtracting the charge-density rate gives</p><span class=\"fl-display\">\\partial_t(\\nabla\\cdot\\mathbf E-\\rho/\\epsilon_0)</span><span class=\"fl-display\">=-\\frac{\\nabla\\cdot\\mathbf j+\\partial_t\\rho}{\\epsilon_0}=0.</span><p>Thus the initial electric constraint persists if the sources conserve charge.</p><p><b>(c)</b> Let <span class=\"fl-inline\">D</span> be the grid divergence and <span class=\"fl-inline\">D_t</span> the matching time difference. Monitor cellwise values and norms of</p><span class=\"fl-display\">R_B=D\\mathbf B,\\qquad R_E=D\\mathbf E-\\rho/\\epsilon_0,</span><span class=\"fl-display\">R_Q=D_t\\rho+D\\mathbf j.</span><p>Check total charge including integrated boundary current and the full particle and field energy budget. Under refinement, distinguish identities preserved to roundoff from truncation errors that should decrease at the scheme's convergence rate.</p><p><b>(d)</b> Sum <span class=\"fl-inline\">R_Q</span> over the same cells and time step used by the charge update. Interior face currents should cancel. A change in total charge requires an equal net inward current. Inspect missed boundary faces, opposite sign conventions, inconsistent time levels and particle deposition near cell crossings. A manual correction to the total could hide a local error.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Start from Faraday evolution. Use the divergence of a curl. State the role of the initial condition.</li><li><b>Part (b), 3 points.</b> Isolate the electric rate. Relate the residual rate to continuity. Specify compatible initial data.</li><li><b>Part (c), 3 points.</b> Monitor magnetic divergence. Monitor electric Gauss error. Track local continuity or a complete global balance.</li><li><b>Part (d), 3 points.</b> Write the integrated diagnostic. Locate a possible source or boundary mismatch. Propose a check using the actual discrete update.</li></ul><h4>Alternative approach</h4><p>A constrained-transport or divergence-cleaning analysis earns full credit if the exact identities and diagnostic role remain explicit.</p><h4>Common errors</h4><p>Continuum derivative identities need compatible grid operators. Monitoring only total charge can hide equal and opposite local errors.</p>"
 },
 "FRQ-08": {
  "page": 44,
  "why": "<p><b>(a)</b> The analogy proposes a mechanical picture of how a disturbance might move. The field equations specify measurable relationships between fields and sources. After supplying the source history and boundary data, one obtains a testable prediction such as the delay between transmitter and receiver.</p><p><b>(b)</b> Separate predictions requiring the medium from those obtained directly from the equations. A test that excludes the proposed material motion leaves a quantitative field relation intact if it requires no such motion and continues to fit independent data. Any further prediction tied to that material mechanism must be tested separately.</p><p><b>(c)</b> A weak test adjusts a speed parameter to reproduce a measured travel time. A stronger test fixes the electric and magnetic force constants independently and predicts</p><span class=\"fl-display\">v=\\frac1{\\sqrt{\\mu_0\\epsilon_0}},\\qquad \\Delta t=\\frac{L}{v}.</span><p>Use independent units and data so the comparison is not true by definition. Agreement with measured light propagation and with separate circuit and antenna experiments tests more than the original fit.</p><p><b>(d)</b> Special relativity relates electric and magnetic fields measured in different frames. Quantum electrodynamics describes microscopic amplitudes and corrections, including effects of individual photons. Where quantum fluctuations and microscopic structure can be neglected, classical fields remain accurate for macroscopic measurements. Low photon energy alone does not guarantee a classical experiment.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the imagined mechanism. Distinguish the mathematical laws. Name a measurable consequence.</li><li><b>Part (b), 3 points.</b> Identify a claim specific to the analogy. Trace which assumptions a prediction uses. Explain why independent agreement matters.</li><li><b>Part (c), 3 points.</b> Give a fitted example. Predict a second observable from independent data. Explain the increase in testing power.</li><li><b>Part (d), 3 points.</b> Explain a relativistic connection. Give a quantum extension. Identify a domain of classical success.</li></ul><h4>Alternative approach</h4><p>A philosophy-of-science framing is acceptable if it remains tied to quantitative equations, independent tests, and domain of validity.</p><h4>Common errors</h4><p>An attractive analogy alone cannot establish a physical mechanism. Rejecting a mechanism leaves its independently tested consequences to be judged on their own evidence.</p>"
 },
 "FRQ-09": {
  "page": 45,
  "why": "<p><b>(a)</b> At a time after switch-on, shrink a rectangle across the sheet with long edges <span class=\"fl-inline\">\\ell</span> parallel to <span class=\"fl-inline\">z</span>. The bounded displacement contribution through the shrinking area tends to zero while the sheet current remains <span class=\"fl-inline\">K\\ell</span>. Symmetry makes the opposite-side fields equal in magnitude and opposite in sign,</p><span class=\"fl-display\">2B_0\\ell=\\mu_0 K\\ell,\\qquad B_0=\\mu_0K/2.</span><p><b>(b)</b> With the normal from negative to positive <span class=\"fl-inline\">x</span>, check the vector boundary law</p><span class=\"fl-display\">\\hat{\\mathbf x}\\times(\\mathbf B_+-\\mathbf B_-)=\\mu_0 K\\hat{\\mathbf y}.</span><p>Since <span class=\"fl-inline\">\\hat{\\mathbf x}\\times(-\\hat{\\mathbf z})=\\hat{\\mathbf y}</span>, the fields just behind the fronts are</p><span class=\"fl-display\">\\mathbf B_+=-B_0\\hat{\\mathbf z},\\qquad \\mathbf B_-=B_0\\hat{\\mathbf z}.</span><p>Reversing the sheet current reverses both fields.</p><p><b>(c)</b> An instantaneous static field everywhere would require infinite-speed influence and would create unaccounted time-changing fields. The coupled curl equations instead launch fronts that reach points after <i>|x|/c</i>. Before arrival, each point retains its earlier field.</p><p><b>(d)</b> The agent driving the current supplies the energy carried away on both sides. The outgoing wave relation gives <span class=\"fl-inline\">\\mathbf E=-cB_0\\hat{\\mathbf y}</span> at the sheet. Work supplied per unit area per unit time is therefore</p><span class=\"fl-display\">-\\mathbf K\\cdot\\mathbf E=KcB_0</span><span class=\"fl-display\">=2\\frac{cB_0^2}{\\mu_0}.</span><p>This equals the sum of the two outward energy fluxes. Infinite area demands infinite total power, and a discontinuous step demands unlimited bandwidth. Real edges and finite rise times limit the planar approximation.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Choose a loop crossing the sheet. Evaluate its surviving current and circulation. Obtain the half-jump magnitude.</li><li><b>Part (b), 3 points.</b> Set the normal and current directions. Give the positive-side field. Give the negative-side field.</li><li><b>Part (c), 3 points.</b> Identify the fronts. Calculate the arrival delay. State what happens before arrival.</li><li><b>Part (d), 3 points.</b> Identify the external source. Balance both outgoing fluxes. Explain the finite-size and switching limits.</li></ul><h4>Alternative approach</h4><p>A direct surface-current boundary-condition derivation earns full credit if the factor one half and directions are justified.</p><h4>Common errors</h4><p>The jump is twice the field magnitude on either side. A stationary compensating sheet can cancel static charge effects while the changing current still produces transverse electric fields.</p>"
 },
 "FRQ-10": {
  "page": 46,
  "why": "<p><b>(a)</b> For a rectangular loop of active length <i>L</i>, the magnetized area grows at rate <i>vL</i>. Magnetic flux therefore changes at magnitude <i>BvL</i>. Electric circulation has magnitude <i>EL</i>. Faraday's law with consistent signs gives the magnitude relation <i>E=vB</i>.</p><p><b>(b)</b> Orient a second loop so one long side samples <b><i>B</i></b>. The electric-flux area grows at rate <i>vL</i>. In source-free vacuum, the integral Ampere-Maxwell law gives <i>c<sup>2</sup>BL=EvL</i>, or <i>c<sup>2</sup>B=vE</i>.</p><p><b>(c)</b> Substitute <i>E=vB</i> into <i>c<sup>2</sup>B=vE</i>: <i>c<sup>2</sup>B=v<sup>2</sup>B</i>. For nonzero field, <i>v=c</i> for the outward positive-speed front. The ratio becomes <i>E/B=c</i>. Dimensions agree because electric field divided by magnetic field has velocity units.</p><p><b>(d)</b> For <i>+</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span> propagation, choose <b><i>E</i></b> along <i>+</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span> and <b><i>B</i></b> along <i>+</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>, so <b><i>E</i></b> <i>×</i> <b><i>B</i></b> points forward. Faraday alone permits any paired values with <i>E=vB</i>; only the independent magnetic curl law constrains the same pair enough to select <i>c</i>.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: For a rectangular loop of active length <i>L</i>, the magnetized area grows at rate <i>vL</i>. Magnetic flux therefore changes at magnitude <i>BvL</i>. Electric circulation has magnitude <i>EL</i>. Faraday's law with consistent signs gives the magnitude relation <i>E=vB</i>.</li><li><b>Part (b), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Orient a second loop so one long side samples <b><i>B</i></b>. The electric-flux area grows at rate <i>vL</i>. In source-free vacuum, the integral Ampere-Maxwell law gives <i>c<sup>2</sup>BL=EvL</i>, or <i>c<sup>2</sup>B=vE</i>.</li><li><b>Part (c), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Substitute <i>E=vB</i> into <i>c<sup>2</sup>B=vE</i>: <i>c<sup>2</sup>B=v<sup>2</sup>B</i>. For nonzero field, <i>v=c</i> for the outward positive-speed front. The ratio becomes <i>E/B=c</i>. Dimensions agree because electric field divided by magnetic field has velocity units.</li><li><b>Part (d), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: For <i>+</i> <span class=\"fl-inline\">\\hat{\\mathbf{x}}</span> propagation, choose <b><i>E</i></b> along <i>+</i> <span class=\"fl-inline\">\\hat{\\mathbf{y}}</span> and <b><i>B</i></b> along <i>+</i> <span class=\"fl-inline\">\\hat{\\mathbf{z}}</span>, so <b><i>E</i></b> <i>×</i> <b><i>B</i></b> points forward. Faraday alone permits any paired values with <i>E=vB</i>; only the independent magnetic curl law constrains the same pair enough to select <i>c</i>.</li></ul><p><b>Acceptable alternatives.</b> A differential plane-wave derivation is acceptable if it makes both curl equations and the nonzero-field condition explicit. A reversed normal, traversal, coordinate axis, current direction, or propagation direction is fully acceptable if every dependent sign and cross product is changed consistently. Equivalent algebraic forms and justified approximations receive full credit.</p><p><b>Common errors.</b> Using the same loop for both flux orientations without explanation, losing a factor of <i>c<sup>2</sup></i>, or concluding <i>v=c</i> from only one equation. A formula without a declared regime, source, surface, boundary, or observable earns limited reasoning credit even if a final magnitude happens to match.</p>"
 },
 "FRQ-11": {
  "page": 47,
  "why": "<p><b>(a)</b> If <i>F<sub>0</sub></i> is either signed field component, write <i>F(x,t)=F<sub>0</sub>H(t-x/c)-F<sub>0</sub>H(t-T-x/c)</i>. The first term is the turn-on response. The second is the sign-reversed turn-off response delayed by <i>T</i>. Linearity allows their superposition.</p><p><b>(b)</b> The leading front from switch-on is at <i>x=ct</i>. The trailing front from switch-off is at <i>x=c(t-T)</i>. Fields cancel behind the trailing front, remain equal to <i>F<sub>0</sub></i> between the fronts, and have not arrived ahead of the leading front.</p><p><b>(c)</b> The separation is <i>ct-c(t-T)=cT</i>. Both fronts propagate at the same speed, so the thickness is constant. Doubling source on-time doubles spatial length but does not alter the speed or field amplitude.</p><p><b>(d)</b> After local current is zero, energy remains in the detached fields and moves with the pulse. It can later be absorbed by matter or canceled by superposition, not disappear spontaneously in ideal vacuum. Real switching smooths the edges and finite transverse size produces diffraction and geometric spreading.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: If <i>F<sub>0</sub></i> is either signed field component, write <i>F(x,t)=F<sub>0</sub>H(t-x/c)-F<sub>0</sub>H(t-T-x/c)</i>. The first term is the turn-on response. The second is the sign-reversed turn-off response delayed by <i>T</i>. Linearity allows their superposition.</li><li><b>Part (b), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: The leading front from switch-on is at <i>x=ct</i>. The trailing front from switch-off is at <i>x=c(t-T)</i>. Fields cancel behind the trailing front, remain equal to <i>F<sub>0</sub></i> between the fronts, and have not arrived ahead of the leading front.</li><li><b>Part (c), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: The separation is <i>ct-c(t-T)=cT</i>. Both fronts propagate at the same speed, so the thickness is constant. Doubling source on-time doubles spatial length but does not alter the speed or field amplitude.</li><li><b>Part (d), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: After local current is zero, energy remains in the detached fields and moves with the pulse. It can later be absorbed by matter or canceled by superposition, not disappear spontaneously in ideal vacuum. Real switching smooths the edges and finite transverse size produces diffraction and geometric spreading.</li></ul><p><b>Acceptable alternatives.</b> A spacetime diagram or piecewise field expression is acceptable if all regions and signs are correct. A reversed normal, traversal, coordinate axis, current direction, or propagation direction is fully acceptable if every dependent sign and cross product is changed consistently. Equivalent algebraic forms and justified approximations receive full credit.</p><p><b>Common errors.</b> Putting the trailing front at <i>cT</i> independent of observation time, setting the pulse to zero everywhere at switch-off, or making thickness grow with time. A formula without a declared regime, source, surface, boundary, or observable earns limited reasoning credit even if a final magnitude happens to match.</p>"
 },
 "FRQ-12": {
  "page": 48,
  "why": "<p><b>(a)</b> Take a curl of Faraday's law and use ∇ <i>×(</i> ∇ <i>×</i> <b><i>E</i></b> <i>)=</i> ∇ <i>(</i> ∇ <i>·</i> <b><i>E</i></b> <i>)-</i> ∇ <i><sup>2</sup></i> <b><i>E</i></b>. In source-free vacuum the divergence is zero. Substitute ∇ <i>×</i> <b><i>B</i></b> <i>=μ<sub>0</sub>ε<sub>0</sub>∂</i> <b><i>E</i></b> <i>/∂ t</i> to get ∇ <i><sup>2</sup></i> <b><i>E</i></b> <i>-μ<sub>0</sub>ε<sub>0</sub>∂<sup>2</sup></i> <b><i>E</i></b> <i>/∂ t<sup>2</sup>=0</i>. Comparison with a wave equation gives <i>c=1/√(μ<sub>0</sub>ε<sub>0</sub>)</i>.</p><p><b>(b)</b> The product <i>μ<sub>0</sub>ε<sub>0</sub></i> has units <i>s<sup>2</sup> m<sup>−2</sup></i>. Its square root has units <i>s m<sup>−1</sup></i>, and the reciprocal has <i>m s<sup>−1</sup></i>. This catches a missing reciprocal or square root.</p><p><b>(c)</b> Changing the conventional size of one charge unit changes the numerical electric force constant. A unit current contains that charge per time, so the magnetic force constant changes in the corresponding way. Their product or ratio entering <i>c</i> is invariant. A physical speed cannot depend on the arbitrary label assigned to a unit charge.</p><p><b>(d)</b> Agreement identifies visible light as one frequency range of electromagnetic waves and unifies optics with electricity and magnetism. In material media, phase and group speeds depend on dispersive electric and magnetic response, so one must not replace every material wave speed by the vacuum <i>c</i>.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Take a curl of Faraday's law and use ∇ <i>×(</i> ∇ <i>×</i> <b><i>E</i></b> <i>)=</i> ∇ <i>(</i> ∇ <i>·</i> <b><i>E</i></b> <i>)-</i> ∇ <i><sup>2</sup></i> <b><i>E</i></b>. In source-free vacuum the divergence is zero. Substitute ∇ <i>×</i> <b><i>B</i></b> <i>=μ<sub>0</sub>ε<sub>0</sub>∂</i> <b><i>E</i></b> <i>/∂ t</i> to get ∇ <i><sup>2</sup></i> <b><i>E</i></b> <i>-μ<sub>0</sub>ε<sub>0</sub>∂<sup>2</sup></i> <b><i>E</i></b> <i>/∂ t<sup>2</sup>=0</i>. Comparison with a wave equation gives <i>c=1/√(μ<sub>0</sub>ε<sub>0</sub>)</i>.</li><li><b>Part (b), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: The product <i>μ<sub>0</sub>ε<sub>0</sub></i> has units <i>s<sup>2</sup> m<sup>−2</sup></i>. Its square root has units <i>s m<sup>−1</sup></i>, and the reciprocal has <i>m s<sup>−1</sup></i>. This catches a missing reciprocal or square root.</li><li><b>Part (c), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Changing the conventional size of one charge unit changes the numerical electric force constant. A unit current contains that charge per time, so the magnetic force constant changes in the corresponding way. Their product or ratio entering <i>c</i> is invariant. A physical speed cannot depend on the arbitrary label assigned to a unit charge.</li><li><b>Part (d), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Agreement identifies visible light as one frequency range of electromagnetic waves and unifies optics with electricity and magnetism. In material media, phase and group speeds depend on dispersive electric and magnetic response, so one must not replace every material wave speed by the vacuum <i>c</i>.</li></ul><p><b>Acceptable alternatives.</b> The current-sheet front derivation may replace the differential wave derivation if the constants and unit-invariance argument are still addressed. A reversed normal, traversal, coordinate axis, current direction, or propagation direction is fully acceptable if every dependent sign and cross product is changed consistently. Equivalent algebraic forms and justified approximations receive full credit.</p><p><b>Common errors.</b> Using <i>c=√(μ<sub>0</sub>ε<sub>0</sub>)</i>, treating charge-unit rescaling as a physical change, or claiming all waves in matter propagate at vacuum speed. A formula without a declared regime, source, surface, boundary, or observable earns limited reasoning credit even if a final magnitude happens to match.</p>"
 },
 "FRQ-13": {
  "page": 49,
  "why": "<p><b>(a)</b> For dependence on phase <b><i>k</i></b> <i>·</i> <b><i>r</i></b> <i>-ω t</i>, divergence acts as <i>i</i> <b><i>k</i></b> <i>·</i>. Source-free Gauss laws give <b><i>k</i></b> <i>·</i> <b><i>E</i></b><i><sub>0</sub>=0</i> and <b><i>k</i></b> <i>·</i> <b><i>B</i></b><i><sub>0</sub>=0</i>. Both amplitudes are perpendicular to propagation.</p><p><b>(b)</b> Faraday's law gives <b><i>k</i></b> <i>×</i> <b><i>E</i></b><i><sub>0</sub>=ω</i> <b><i>B</i></b><i><sub>0</sub></i>. With <i>ω=ck</i>, <b><i>B</i></b><i><sub>0</sub>=(1/c)</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>×</i> <b><i>E</i></b><i><sub>0</sub></i>. Thus the three vectors form a right-handed triad and <i>E<sub>0</sub>=cB<sub>0</sub></i>.</p><p><b>(c)</b> Polarization describes how the electric vector evolves in the plane transverse to propagation: fixed line, rotating ellipse, or circle for common cases. If <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> reverses while <b><i>E</i></b><i><sub>0</sub></i> is held fixed, <b><i>B</i></b><i><sub>0</sub></i> must reverse to preserve the cross-product relation and energy direction.</p><p><b>(d)</b> Near a source, fields can contain longitudinal components, reactive stored energy, and different phase relations. A standing wave superposes opposite traveling waves, creating nodes and local energy exchange. Perpendicular components alone do not prove a single free traveling plane wave.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: For dependence on phase <b><i>k</i></b> <i>·</i> <b><i>r</i></b> <i>-ω t</i>, divergence acts as <i>i</i> <b><i>k</i></b> <i>·</i>. Source-free Gauss laws give <b><i>k</i></b> <i>·</i> <b><i>E</i></b><i><sub>0</sub>=0</i> and <b><i>k</i></b> <i>·</i> <b><i>B</i></b><i><sub>0</sub>=0</i>. Both amplitudes are perpendicular to propagation.</li><li><b>Part (b), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Faraday's law gives <b><i>k</i></b> <i>×</i> <b><i>E</i></b><i><sub>0</sub>=ω</i> <b><i>B</i></b><i><sub>0</sub></i>. With <i>ω=ck</i>, <b><i>B</i></b><i><sub>0</sub>=(1/c)</i> <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span><i>×</i> <b><i>E</i></b><i><sub>0</sub></i>. Thus the three vectors form a right-handed triad and <i>E<sub>0</sub>=cB<sub>0</sub></i>.</li><li><b>Part (c), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Polarization describes how the electric vector evolves in the plane transverse to propagation: fixed line, rotating ellipse, or circle for common cases. If <span class=\"fl-inline\">\\hat{\\mathbf{n}}</span> reverses while <b><i>E</i></b><i><sub>0</sub></i> is held fixed, <b><i>B</i></b><i><sub>0</sub></i> must reverse to preserve the cross-product relation and energy direction.</li><li><b>Part (d), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Near a source, fields can contain longitudinal components, reactive stored energy, and different phase relations. A standing wave superposes opposite traveling waves, creating nodes and local energy exchange. Perpendicular components alone do not prove a single free traveling plane wave.</li></ul><p><b>Acceptable alternatives.</b> An integral front argument is acceptable for amplitude and handedness if transverse divergence constraints are also explained. A reversed normal, traversal, coordinate axis, current direction, or propagation direction is fully acceptable if every dependent sign and cross product is changed consistently. Equivalent algebraic forms and justified approximations receive full credit.</p><p><b>Common errors.</b> Making both fields longitudinal, reversing the cross-product order, or applying <i>E=cB</i> indiscriminately to quasistatic near fields. A formula without a declared regime, source, surface, boundary, or observable earns limited reasoning credit even if a final magnitude happens to match.</p>"
 },
 "FRQ-14": {
  "page": 50,
  "why": "<p><b>(a)</b> Write <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>A</i></b>. Then ∇ <i>·</i> <b><i>B</i></b> <i>=</i> ∇ <i>·(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=0</i> identically. This solves the homogeneous magnetic equation locally.</p><p><b>(b)</b> Substitute into Faraday: ∇ <i>×</i> <b><i>E</i></b> <i>=-∂(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)/∂ t</i>. Commute derivatives to obtain ∇ <i>×(</i> <b><i>E</i></b> <i>+∂</i> <b><i>A</i></b> <i>/∂ t)=0</i>. A curl-free vector is a gradient in the stated domain, so <b><i>E</i></b> <i>=-</i> ∇ <i>φ-∂</i> <b><i>A</i></b> <i>/∂ t</i>.</p><p><b>(c)</b> If potentials are time independent, <i>∂</i> <b><i>A</i></b> <i>/∂ t=0</i> and <b><i>E</i></b> <i>=-</i> ∇ <i>φ</i>. During induction, omitting <i>-∂</i> <b><i>A</i></b> <i>/∂ t</i> would force electric curl to zero and contradict changing magnetic flux.</p><p><b>(d)</b> There is one scalar function and three vector components, but coordinated gauge transformations alter them without altering fields. The redundancy means not all four potential components are independently observable. A gauge condition and compatible initial data select a representative.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Write <b><i>B</i></b> <i>=</i> ∇ <i>×</i> <b><i>A</i></b>. Then ∇ <i>·</i> <b><i>B</i></b> <i>=</i> ∇ <i>·(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=0</i> identically. This solves the homogeneous magnetic equation locally.</li><li><b>Part (b), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Substitute into Faraday: ∇ <i>×</i> <b><i>E</i></b> <i>=-∂(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)/∂ t</i>. Commute derivatives to obtain ∇ <i>×(</i> <b><i>E</i></b> <i>+∂</i> <b><i>A</i></b> <i>/∂ t)=0</i>. A curl-free vector is a gradient in the stated domain, so <b><i>E</i></b> <i>=-</i> ∇ <i>φ-∂</i> <b><i>A</i></b> <i>/∂ t</i>.</li><li><b>Part (c), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: If potentials are time independent, <i>∂</i> <b><i>A</i></b> <i>/∂ t=0</i> and <b><i>E</i></b> <i>=-</i> ∇ <i>φ</i>. During induction, omitting <i>-∂</i> <b><i>A</i></b> <i>/∂ t</i> would force electric curl to zero and contradict changing magnetic flux.</li><li><b>Part (d), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: There is one scalar function and three vector components, but coordinated gauge transformations alter them without altering fields. The redundancy means not all four potential components are independently observable. A gauge condition and compatible initial data select a representative.</li></ul><p><b>Acceptable alternatives.</b> A differential-forms derivation is acceptable if exact and closed forms are connected to the same potential relations and topology assumption. A reversed normal, traversal, coordinate axis, current direction, or propagation direction is fully acceptable if every dependent sign and cross product is changed consistently. Equivalent algebraic forms and justified approximations receive full credit.</p><p><b>Common errors.</b> Writing <b><i>B</i></b> <i>=</i> ∇ <i>φ</i>, forgetting the minus time derivative, or treating every potential component as a separate observable. A formula without a declared regime, source, surface, boundary, or observable earns limited reasoning credit even if a final magnitude happens to match.</p>"
 },
 "FRQ-15": {
  "page": 51,
  "why": "<p><b>(a)</b> <b><i>B</i></b> <i>'=</i> ∇ <i>×</i> <b><i>A</i></b> <i>'=</i> ∇ <i>×</i> <b><i>A</i></b> <i>+</i> ∇ <i>×</i> ∇ <i>χ=</i> <b><i>B</i></b>. The curl of a smooth gradient vanishes.</p><p><b>(b)</b> <b><i>E</i></b> <i>'=-</i> ∇ <i>φ'-∂</i> <b><i>A</i></b> <i>'/∂ t=-</i> ∇ <i>φ+</i> ∇ <i>∂<sub>t</sub>χ-∂<sub>t</sub></i> <b><i>A</i></b> <i>-∂<sub>t</sub></i> ∇ <i>χ=</i> <b><i>E</i></b>. Equality of mixed derivatives cancels the two new terms.</p><p><b>(c)</b> If only <b><i>A</i></b> changes, its time derivative adds <i>-∂<sub>t</sub></i> ∇ <i>χ</i> to electric field. A compensating scalar change is necessary unless <i>χ</i> is time independent. Dynamic gauge freedom is coordinated between scalar and vector potentials.</p><p><b>(d)</b> A gauge choice restricts redundant potential representation. A boundary condition specifies physical or computational behavior at a domain boundary. An observable is invariant, such as <b><i>E</i></b> <i>,</i> <b><i>B</i></b>, force, flux, or energy transfer. Gauge and boundary choices must be compatible, but they answer different questions.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: <b><i>B</i></b> <i>'=</i> ∇ <i>×</i> <b><i>A</i></b> <i>'=</i> ∇ <i>×</i> <b><i>A</i></b> <i>+</i> ∇ <i>×</i> ∇ <i>χ=</i> <b><i>B</i></b>. The curl of a smooth gradient vanishes.</li><li><b>Part (b), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: <b><i>E</i></b> <i>'=-</i> ∇ <i>φ'-∂</i> <b><i>A</i></b> <i>'/∂ t=-</i> ∇ <i>φ+</i> ∇ <i>∂<sub>t</sub>χ-∂<sub>t</sub></i> <b><i>A</i></b> <i>-∂<sub>t</sub></i> ∇ <i>χ=</i> <b><i>E</i></b>. Equality of mixed derivatives cancels the two new terms.</li><li><b>Part (c), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: If only <b><i>A</i></b> changes, its time derivative adds <i>-∂<sub>t</sub></i> ∇ <i>χ</i> to electric field. A compensating scalar change is necessary unless <i>χ</i> is time independent. Dynamic gauge freedom is coordinated between scalar and vector potentials.</li><li><b>Part (d), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: A gauge choice restricts redundant potential representation. A boundary condition specifies physical or computational behavior at a domain boundary. An observable is invariant, such as <b><i>E</i></b> <i>,</i> <b><i>B</i></b>, force, flux, or energy transfer. Gauge and boundary choices must be compatible, but they answer different questions.</li></ul><p><b>Acceptable alternatives.</b> A four-potential proof is acceptable if translated back to the stated scalar-vector signs. A reversed normal, traversal, coordinate axis, current direction, or propagation direction is fully acceptable if every dependent sign and cross product is changed consistently. Equivalent algebraic forms and justified approximations receive full credit.</p><p><b>Common errors.</b> Changing scalar and vector potentials with the same sign, claiming fields are gauge dependent, or calling a conductor boundary a gauge condition. A formula without a declared regime, source, surface, boundary, or observable earns limited reasoning credit even if a final magnitude happens to match.</p>"
 },
 "FRQ-16": {
  "page": 52,
  "why": "<p><b>(a)</b> Taking divergence gives ∇ <i>·</i> <b><i>E</i></b> <i>=-</i> ∇ <i><sup>2</sup>φ-∂(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)/∂ t</i>. Gauss' law therefore yields <i>-</i> ∇ <i><sup>2</sup>φ-∂(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)/∂ t=ρ/ε<sub>0</sub></i>. The potentials are still coupled.</p><p><b>(b)</b> The Lorenz condition is ∇ <i>·</i> <b><i>A</i></b> <i>+(1/c<sup>2</sup>)∂φ/∂ t=0</i>. Thus <i>∂(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)/∂ t=-(1/c<sup>2</sup>)∂<sup>2</sup>φ/∂ t<sup>2</sup></i>.</p><p><b>(c)</b> Substitution gives ∇ <i><sup>2</sup>φ-(1/c<sup>2</sup>)∂<sup>2</sup>φ/∂ t<sup>2</sup>=-ρ/ε<sub>0</sub></i>. If all time derivatives vanish, this reduces to Poisson's equation ∇ <i><sup>2</sup>φ=-ρ/ε<sub>0</sub></i>, a strong sign check.</p><p><b>(d)</b> Gauge-related potentials represent the same fields. Imposing Lorenz gauge selects representatives that make source equations symmetric and decoupled. It adds no new electromagnetic measurement and cannot change reconstructed fields.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Taking divergence gives ∇ <i>·</i> <b><i>E</i></b> <i>=-</i> ∇ <i><sup>2</sup>φ-∂(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)/∂ t</i>. Gauss' law therefore yields <i>-</i> ∇ <i><sup>2</sup>φ-∂(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)/∂ t=ρ/ε<sub>0</sub></i>. The potentials are still coupled.</li><li><b>Part (b), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: The Lorenz condition is ∇ <i>·</i> <b><i>A</i></b> <i>+(1/c<sup>2</sup>)∂φ/∂ t=0</i>. Thus <i>∂(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)/∂ t=-(1/c<sup>2</sup>)∂<sup>2</sup>φ/∂ t<sup>2</sup></i>.</li><li><b>Part (c), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Substitution gives ∇ <i><sup>2</sup>φ-(1/c<sup>2</sup>)∂<sup>2</sup>φ/∂ t<sup>2</sup>=-ρ/ε<sub>0</sub></i>. If all time derivatives vanish, this reduces to Poisson's equation ∇ <i><sup>2</sup>φ=-ρ/ε<sub>0</sub></i>, a strong sign check.</li><li><b>Part (d), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Gauge-related potentials represent the same fields. Imposing Lorenz gauge selects representatives that make source equations symmetric and decoupled. It adds no new electromagnetic measurement and cannot change reconstructed fields.</li></ul><p><b>Acceptable alternatives.</b> Starting from a four-dimensional wave operator is acceptable if the SI factors and static Poisson limit are shown. A reversed normal, traversal, coordinate axis, current direction, or propagation direction is fully acceptable if every dependent sign and cross product is changed consistently. Equivalent algebraic forms and justified approximations receive full credit.</p><p><b>Common errors.</b> Using Coulomb gauge inadvertently, losing the minus source sign, or claiming the gauge condition constrains measurable charge. A formula without a declared regime, source, surface, boundary, or observable earns limited reasoning credit even if a final magnitude happens to match.</p>"
 },
 "FRQ-17": {
  "page": 53,
  "why": "<p><b>(a)</b> Use ∇ <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=</i> ∇ <i>(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)-</i> ∇ <i><sup>2</sup></i> <b><i>A</i></b>. The magnetic curl side becomes this expression. The displacement term contains <i>-μ<sub>0</sub>ε<sub>0</sub></i> ∇ <i>∂<sub>t</sub>φ-μ<sub>0</sub>ε<sub>0</sub>∂<sub>t</sub><sup>2</sup></i> <b><i>A</i></b>. Rearrangement leaves a vector Laplacian, a second time derivative, and mixed gradients.</p><p><b>(b)</b> Because ∇ <i>(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)=-(1/c<sup>2</sup>)</i> ∇ <i>∂<sub>t</sub>φ</i> and <i>μ<sub>0</sub>ε<sub>0</sub>=1/c<sup>2</sup></i>, the mixed scalar-vector terms cancel. That is the computational reason for this gauge.</p><p><b>(c)</b> The result is <i>[</i> ∇ <i><sup>2</sup>-(1/c<sup>2</sup>)∂<sub>t</sub><sup>2</sup>]</i> <b><i>A</i></b> <i>=-μ<sub>0</sub></i> <b><i>j</i></b>. Equivalently the source coefficient is <i>-1/(ε<sub>0</sub>c<sup>2</sup>)</i>. Every Cartesian component has the same wave operator.</p><p><b>(d)</b> The component solutions must satisfy the Lorenz gauge condition together, and the sources must obey charge continuity with the scalar equation. Reconstruct <b><i>E</i></b> <i>,</i> <b><i>B</i></b> and verify divergence constraints and boundary conditions; four arbitrary wave-equation solutions need not form a valid electromagnetic potential.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Use ∇ <i>×(</i> ∇ <i>×</i> <b><i>A</i></b> <i>)=</i> ∇ <i>(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)-</i> ∇ <i><sup>2</sup></i> <b><i>A</i></b>. The magnetic curl side becomes this expression. The displacement term contains <i>-μ<sub>0</sub>ε<sub>0</sub></i> ∇ <i>∂<sub>t</sub>φ-μ<sub>0</sub>ε<sub>0</sub>∂<sub>t</sub><sup>2</sup></i> <b><i>A</i></b>. Rearrangement leaves a vector Laplacian, a second time derivative, and mixed gradients.</li><li><b>Part (b), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Because ∇ <i>(</i> ∇ <i>·</i> <b><i>A</i></b> <i>)=-(1/c<sup>2</sup>)</i> ∇ <i>∂<sub>t</sub>φ</i> and <i>μ<sub>0</sub>ε<sub>0</sub>=1/c<sup>2</sup></i>, the mixed scalar-vector terms cancel. That is the computational reason for this gauge.</li><li><b>Part (c), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: The result is <i>[</i> ∇ <i><sup>2</sup>-(1/c<sup>2</sup>)∂<sub>t</sub> <sup>2</sup>]</i> <b><i>A</i></b> <i>=-μ<sub>0</sub></i> <b><i>j</i></b>. Equivalently the source coefficient is <i>-1/(ε<sub>0</sub>c<sup>2</sup>)</i>. Every Cartesian component has the same wave operator.</li><li><b>Part (d), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: The component solutions must satisfy the Lorenz gauge condition together, and the sources must obey charge continuity with the scalar equation. Reconstruct <b><i>E</i></b> <i>,</i> <b><i>B</i></b> and verify divergence constraints and boundary conditions; four arbitrary wave-equation solutions need not form a valid electromagnetic potential.</li></ul><p><b>Acceptable alternatives.</b> A compact four-vector derivation earns full credit if the vector identity and source coefficient are made explicit. A reversed normal, traversal, coordinate axis, current direction, or propagation direction is fully acceptable if every dependent sign and cross product is changed consistently. Equivalent algebraic forms and justified approximations receive full credit.</p><p><b>Common errors.</b> Replacing the vector Laplacian by divergence, forgetting the gauge constraint after decoupling, or sourcing <b><i>A</i></b> with charge density. A formula without a declared regime, source, surface, boundary, or observable earns limited reasoning credit even if a final magnitude happens to match.</p>"
 },
 "FRQ-18": {
  "page": 54,
  "why": "<p><b>(a)</b> Let <i>ξ=x-ct</i>. Then <i>∂<sub>x</sub><sup>2</sup>f=f''(ξ)</i> and <i>∂<sub>t</sub><sup>2</sup>f=c<sup>2</sup>f''(ξ)</i>. Their wave-operator combination vanishes for every twice-differentiable <i>f</i>.</p><p><b>(b)</b> A fixed value of <i>x-ct</i> moves to larger <i>x</i> as time increases, so <i>f(x-ct)</i> travels right. A fixed value of <i>x+ct</i> moves to smaller <i>x</i>, so <i>g(x+ct)</i> travels left.</p><p><b>(c)</b> For <i>F=f(x-ct)+g(x+ct)</i>, initial value is <i>F(x,0)=f(x)+g(x)</i>. Initial time derivative is <i>∂<sub>t</sub>F(x,0)=-cf'(x)+cg'(x)</i>. Thus two initial functions determine the two traveling components under suitable conditions.</p><p><b>(d)</b> The homogeneous equation specifies evolution in a region without local sources. Nonzero initial data or incoming boundary data can produce nonzero waves. The zero solution is only one member of the solution family, not a consequence of setting the source term to zero.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Let <i>ξ=x-ct</i>. Then <i>∂<sub>x</sub><sup>2</sup>f=f''(ξ)</i> and <i>∂<sub>t</sub><sup>2</sup>f=c<sup>2</sup>f''(ξ)</i>. Their wave-operator combination vanishes for every twice-differentiable <i>f</i>.</li><li><b>Part (b), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: A fixed value of <i>x-ct</i> moves to larger <i>x</i> as time increases, so <i>f(x-ct)</i> travels right. A fixed value of <i>x+ct</i> moves to smaller <i>x</i>, so <i>g(x+ct)</i> travels left.</li><li><b>Part (c), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: For <i>F=f(x-ct)+g(x+ct)</i>, initial value is <i>F(x,0)=f(x)+g(x)</i>. Initial time derivative is <i>∂<sub>t</sub>F(x,0)=-cf'(x)+cg'(x)</i>. Thus two initial functions determine the two traveling components under suitable conditions.</li><li><b>Part (d), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: The homogeneous equation specifies evolution in a region without local sources. Nonzero initial data or incoming boundary data can produce nonzero waves. The zero solution is only one member of the solution family, not a consequence of setting the source term to zero.</li></ul><p><b>Acceptable alternatives.</b> A Fourier-mode verification earns full credit if it recovers <i>ω=ck</i> and the same two propagation directions. A reversed normal, traversal, coordinate axis, current direction, or propagation direction is fully acceptable if every dependent sign and cross product is changed consistently. Equivalent algebraic forms and justified approximations receive full credit.</p><p><b>Common errors.</b> Claiming both profiles travel right, forgetting the chain-rule factor <i>c</i>, or equating homogeneous with identically zero. A formula without a declared regime, source, surface, boundary, or observable earns limited reasoning credit even if a final magnitude happens to match.</p>"
 },
 "FRQ-19": {
  "page": 55,
  "why": "<p><b>(a)</b> With <i>R=|</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>'|</i>, retarded time is <i>t<sub>ret</sub>=t-R/c</i>. A detector value at time <i>t</i> depends on each source point at its own earlier time because <i>R</i> varies across the source. It is not one universal delay for an extended object.</p><p><b>(b)</b> The differential wave equation admits retarded, advanced, and superposed mathematical solutions. Physical causality is selected by initial data and an outgoing-radiation boundary condition with no incoming field from the future or infinity. The operator alone does not choose that arrow.</p><p><b>(c)</b> Trigger a localized, time-stamped source pulse and place detectors at two known distances along the same far-field direction. The difference in onset times should equal the distance difference divided by <i>c</i>, after cable and instrument delays are independently calibrated.</p><p><b>(d)</b> Check the Lorenz gauge residual, all four reconstructed Maxwell residuals, charge continuity, energy balance through a control surface, convergence with grid refinement, and reflection from artificial boundaries. Enlarge the domain or improve absorbing boundaries and require the interior signal to converge.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: With <i>R=|</i> <b><i>r</i></b> <i>-</i> <b><i>r</i></b> <i>'|</i>, retarded time is <i>t<sub>ret</sub>=t-R/c</i>. A detector value at time <i>t</i> depends on each source point at its own earlier time because <i>R</i> varies across the source. It is not one universal delay for an extended object.</li><li><b>Part (b), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: The differential wave equation admits retarded, advanced, and superposed mathematical solutions. Physical causality is selected by initial data and an outgoing-radiation boundary condition with no incoming field from the future or infinity. The operator alone does not choose that arrow.</li><li><b>Part (c), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Trigger a localized, time-stamped source pulse and place detectors at two known distances along the same far-field direction. The difference in onset times should equal the distance difference divided by <i>c</i>, after cable and instrument delays are independently calibrated.</li><li><b>Part (d), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Check the Lorenz gauge residual, all four reconstructed Maxwell residuals, charge continuity, energy balance through a control surface, convergence with grid refinement, and reflection from artificial boundaries. Enlarge the domain or improve absorbing boundaries and require the interior signal to converge.</li></ul><p><b>Acceptable alternatives.</b> A retarded Green-function description earns full credit if the boundary-condition choice and varying source distance are clear. A reversed normal, traversal, coordinate axis, current direction, or propagation direction is fully acceptable if every dependent sign and cross product is changed consistently. Equivalent algebraic forms and justified approximations receive full credit.</p><p><b>Common errors.</b> Treating retarded time as a gauge convention, assuming the wave equation forbids advanced solutions mathematically, or ignoring detector delays. A formula without a declared regime, source, surface, boundary, or observable earns limited reasoning credit even if a final magnitude happens to match.</p>"
 },
 "FRQ-20": {
  "page": 56,
  "why": "<p><b>(a)</b> Instantaneous fields violate finite-speed wave propagation and the coupled curl laws. The gap has magnetic circulation from changing electric flux even without carrier crossing. Source-free exterior regions can contain outgoing waves, and zero source does not select unique zero potentials. Repair the model with Ampere-Maxwell displacement current, time-dependent potentials, causal initial-boundary data, and outgoing solutions.</p><p><b>(b)</b> Specify geometry, material permittivity and conductivity, drive waveform, lead currents, and initial charge. Enforce source continuity. Choose fields or Lorenz-gauge potentials, impose conductor and radiation boundaries, solve the full time-dependent equations, reconstruct observables, and couple to the circuit or mechanical sources supplying energy.</p><p><b>(c)</b> Compare magnetic circulation using wire and gap surfaces; monitor electric and magnetic divergence residuals; verify charge plus boundary-current balance; measure front arrival at multiple distances; check reconstructed fields under a gauge transformation; and balance source work, stored energy, dielectric heating, and Poynting flux. Refine the grid or analytic approximation.</p><p><b>(d)</b> When <i>η=ω L/c&lt;&lt;1</i>, propagation phase across size <i>L</i> is small. Fields approach the lumped capacitor result: nearly uniform gap electric field, displacement current matching lead current, and quasistatic azimuthal magnetic field. Time derivatives are not literally zero; neglected radiation and retardation must scale below the stated error tolerance.</p>",
  "review": "<h4>Detailed rubric: 12 points</h4><ul><li><b>Part (a), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Instantaneous fields violate finite-speed wave propagation and the coupled curl laws. The gap has magnetic circulation from changing electric flux even without carrier crossing. Source-free exterior regions can contain outgoing waves, and zero source does not select unique zero potentials. Repair the model with Ampere-Maxwell displacement current, time-dependent potentials, causal initial-boundary data, and outgoing solutions.</li><li><b>Part (b), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Specify geometry, material permittivity and conductivity, drive waveform, lead currents, and initial charge. Enforce source continuity. Choose fields or Lorenz-gauge potentials, impose conductor and radiation boundaries, solve the full time-dependent equations, reconstruct observables, and couple to the circuit or mechanical sources supplying energy.</li><li><b>Part (c), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: Compare magnetic circulation using wire and gap surfaces; monitor electric and magnetic divergence residuals; verify charge plus boundary-current balance; measure front arrival at multiple distances; check reconstructed fields under a gauge transformation; and balance source work, stored energy, dielectric heating, and Poynting flux. Refine the grid or analytic approximation.</li><li><b>Part (d), 3 points:</b> Award 1 point for the governing principle, 1 point for correct connected development, and 1 point for the conclusion with sign, units, interpretation, constraint, or domain. Expected substance: When <i>η=ω L/c&lt;&lt;1</i>, propagation phase across size <i>L</i> is small. Fields approach the lumped capacitor result: nearly uniform gap electric field, displacement current matching lead current, and quasistatic azimuthal magnetic field. Time derivatives are not literally zero; neglected radiation and retardation must scale below the stated error tolerance.</li></ul><p><b>Acceptable alternatives.</b> A frequency-domain finite-element workflow is acceptable if it preserves continuity, includes displacement current, and states causal interpretation and low-frequency limits. A reversed normal, traversal, coordinate axis, current direction, or propagation direction is fully acceptable if every dependent sign and cross product is changed consistently. Equivalent algebraic forms and justified approximations receive full credit.</p><p><b>Common errors.</b> Repairing only one surface, setting all source-free fields to zero, treating gauge choice as a boundary condition, or writing quasistatic without a scale estimate. A formula without a declared regime, source, surface, boundary, or observable earns limited reasoning credit even if a final magnitude happens to match.</p>"
 }
});
