Feynman.add('2-36', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>A spatial variation of neighboring microscopic current loops leaves a circulating current density. In the magnetostatic representation it is <span class=\"fl-inline\">\\mathbf J_b=\\nabla\\times\\mathbf M</span>. The curl converts <span class=\"fl-inline\">\\mathrm{A/m}</span> to <span class=\"fl-inline\">\\mathrm{A/m^2}</span> and automatically has zero divergence in a smooth region.</p>",
  "other": {
   "A": "<p>Divergence produces a scalar. A volume current density must specify both a magnitude and a flow direction.</p>",
   "C": "<p>This product has units of magnetic induction. To obtain amperes per square metre from magnetization, take a spatial derivative.</p>",
   "D": "<p>A stationary magnet can sustain a circulating bound current even when its magnetization has no time dependence.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>Inside a uniformly magnetized piece, neighboring loops cancel across their shared edges. Unmatched edges at the outside form a sheet with <span class=\"fl-inline\">\\mathbf K_b=\\mathbf M\\times\\mathbf n</span> for the outward normal. Its units are amperes per meter. Reversing the cross product reverses the current sense.</p>",
  "other": {
   "A": "<p>This scalar measures the normal magnetization and enters an equivalent magnetic pole description. A sheet current flows tangentially.</p>",
   "C": "<p>This points out of the surface and has no dependence on the actual magnetization. A current sheet must lie in the surface.</p>",
   "D": "<p>A bulk curl has units of amperes per square metre. A current sheet has amperes per metre and can exist even with uniform interior magnetization.</p>"
  }
 },
 "MCQ-03": {
  "answer": "D",
  "page": 4,
  "why": "<p>For a cylinder with <span class=\"fl-inline\">\\mathbf M=M\\hat{\\mathbf z}</span> the side has outward normal <span class=\"fl-inline\">\\hat{\\mathbf r}</span>. The cross product gives <span class=\"fl-inline\">\\mathbf K_b=M\\hat{\\boldsymbol\\phi}</span>. The end normals are along the axis, so the end sheets vanish. Uniform magnetization also gives zero bulk curl.</p>",
  "other": {
   "A": "<p>No free source is required here. A radial current on the cylindrical wall would also point across that wall instead of flowing along it.</p>",
   "B": "<p>A uniform interior has zero bulk curl, but the current loops fail to cancel at the curved surface.</p>",
   "C": "<p>Static electric charge alone cannot supply the circulating source of this magnetic field. The required current follows closed paths around the axis.</p>"
  }
 },
 "MCQ-04": {
  "answer": "D",
  "page": 4,
  "why": "<p>Ampère's law for <span class=\"fl-inline\">\\mathbf B/\\mu_0</span> contains the magnetization current <span class=\"fl-inline\">\\nabla\\times\\mathbf M</span>. Moving this curl to the left defines <span class=\"fl-inline\">\\mathbf H=\\mathbf B/\\mu_0-\\mathbf M</span>. In modern SI both <span class=\"fl-inline\">\\mathbf H</span> and <span class=\"fl-inline\">\\mathbf M</span> have units <span class=\"fl-inline\">\\mathrm{A/m}</span>.</p>",
  "other": {
   "A": "<p>This sum is measured in tesla. The auxiliary field must have the same units as magnetization, and the magnetization contribution must be removed.</p>",
   "B": "<p>Converting a magnetic induction to field strength calls for division by permeability. Magnetization must also be accounted for in matter.</p>",
   "C": "<p>Dividing two vectors does not define this vector field. The curl equation collects the magnetic terms by subtraction.</p>"
  }
 },
 "MCQ-05": {
  "answer": "C",
  "page": 5,
  "why": "<p>When displacement current is negligible, <span class=\"fl-inline\">\\nabla\\times\\mathbf H=\\mathbf J_{\\rm free}</span>. Stokes's theorem makes the integral of <span class=\"fl-inline\">\\mathbf H</span> around the loop equal to the signed free current threading it. Magnetization current is absorbed into the definition of <span class=\"fl-inline\">\\mathbf H</span>.</p>",
  "other": {
   "A": "<p>The bound current appears in the equation for <span class=\"fl-inline\">\\mathbf B/\\mu_0</span>. Its curl contribution is absorbed into the definition of <span class=\"fl-inline\">\\mathbf H</span>.</p>",
   "B": "<p>A magnetic pole representation can describe the divergence of the auxiliary field. The circulation is determined by currents threading the loop.</p>",
   "D": "<p>A coil carrying a nonzero free current can give nonzero circulation even if all nearby material is vacuum.</p>"
  }
 },
 "MCQ-06": {
  "answer": "A",
  "page": 5,
  "why": "<p>This course uses <span class=\"fl-inline\">\\mathbf B=\\mu_0(\\mathbf H+\\mathbf M)</span> in SI. Some older texts denote a rescaled field in magnetic induction units by the same letter <span class=\"fl-inline\">H</span>. A formula can look dimensionally inconsistent if a numerical value from one convention is inserted into the other.</p>",
  "other": {
   "B": "<p>Both magnetic induction and magnetic field strength have defined physical dimensions in SI. They are measured in different units.</p>",
   "C": "<p>In SI even vacuum gives <span class=\"fl-inline\">\\mathbf B=\\mu_0\\mathbf H</span>. Magnetization contributes another term inside matter.</p>",
   "D": "<p>Rescaling the magnetic field variable changes the prefactor in the equations. It leaves the physical charge on every particle unchanged.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 6,
  "why": "<p>A closed path in a tightly wound toroidal core links <span class=\"fl-inline\">N_t</span> copies of the current. Thus <span class=\"fl-inline\">\\oint\\mathbf H\\cdot d\\boldsymbol\\ell=N_t I</span>. Approximating <span class=\"fl-inline\">H</span> by its representative value along the mean path of length <span class=\"fl-inline\">\\ell</span> gives <span class=\"fl-inline\">H\\simeq N_t I/\\ell</span>.</p>",
  "other": {
   "A": "<p>For fixed linked current a longer path reduces the mean field. Increasing the turn count increases the linked current.</p>",
   "B": "<p>Multiplying by cross-sectional area gives a moment scale for a coil. The path integral here is divided by its length.</p>",
   "D": "<p>The ratio of induction to current depends on geometry and material response. Its units also differ from those of field strength.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 6,
  "why": "<p>Follow a specified branch of the hysteresis loop back to <span class=\"fl-inline\">H=0</span> after magnetizing. The remaining <span class=\"fl-inline\">B_r</span> or <span class=\"fl-inline\">M_r</span> is the remanence. Its value depends on the preceding excursion of the material.</p>",
  "other": {
   "A": "<p>Saturation characterizes the high-field response. Remanence is read after returning along the chosen branch to zero magnetizing field.</p>",
   "C": "<p>A slope is a differential permeability or susceptibility. The residual magnetic response is a vertical intercept.</p>",
   "D": "<p>Energy loss per volume over a magnetic cycle comes from a loop integral. A single intercept cannot specify that area.</p>"
  }
 },
 "MCQ-09": {
  "answer": "A",
  "page": 7,
  "why": "<p>Coercivity is read along the field axis of a specified reversal curve. It is the magnitude of reverse field needed for the chosen quantity, usually <span class=\"fl-inline\">B</span> or <span class=\"fl-inline\">M</span>, to reach zero. Which crossing is used matters because <span class=\"fl-inline\">B=\\mu_0(H+M)</span>.</p>",
  "other": {
   "B": "<p>Saturation measures the available magnetic moment per volume at high field. Coercivity measures how difficult it is to reverse the response.</p>",
   "C": "<p>Area converts nearly uniform induction to core flux. The reverse field at a zero crossing has units of amperes per metre.</p>",
   "D": "<p>Vacuum permeability is a universal SI conversion between field strength and induction in vacuum. The reversal field depends on the material and its history.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 7,
  "why": "<p>At a nonzero bias point, a chord from the origin has slope <span class=\"fl-inline\">B/H</span>. A tangent on the active branch has slope <span class=\"fl-inline\">dB/dH</span>. Curvature or a remanent offset lets these slopes differ even when evaluated at the same point.</p>",
  "other": {
   "A": "<p>A curved branch can have a slope at the operating point very different from the slope measured from the origin.</p>",
   "B": "<p>The tangent gives the differential response. A loop area represents an energy density, whereas a chord also defines a slope.</p>",
   "C": "<p>Both ratios use tesla divided by amperes per metre. They have the same SI units of henries per metre.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 8,
  "why": "<p>Saturation means the field-directed material moment has nearly reached its available maximum. Increasing <span class=\"fl-inline\">H</span> gives little further change of <span class=\"fl-inline\">M</span>. The definition <span class=\"fl-inline\">B=\\mu_0(H+M)</span> still contains the applied field term.</p>",
  "other": {
   "B": "<p>Even when the material moment is effectively fixed, the direct term <span class=\"fl-inline\">\\mu_0H</span> in the induction increases with the field.</p>",
   "C": "<p>Saturation means nearly the largest available magnetization in the field direction. Zero net moment can occur in a demagnetized sample.</p>",
   "D": "<p>Saturating one end of a loop leaves its return branch unspecified. Irreversible switching elsewhere in the cycle can still dissipate energy.</p>"
  }
 },
 "MCQ-12": {
  "answer": "A",
  "page": 8,
  "why": "<p>The incremental work delivered per volume is <span class=\"fl-inline\">H\\,dB</span>. Over a closed hysteresis cycle the material returns to its initial state. The magnitude of the remaining loop integral <span class=\"fl-inline\">|\\oint H\\,dB|</span> is the irreversible energy loss per volume per cycle.</p>",
  "other": {
   "B": "<p>Inductance is obtained from the relation between flux linkage and current, with winding geometry included. The material loop area has units of energy per volume.</p>",
   "C": "<p>Magnetization can be inferred from the field coordinates of a single point. Integrating around a loop combines two different field units.</p>",
   "D": "<p>The area gives energy per volume in one traversal. Multiply by volume and cycles per second to obtain average power.</p>"
  }
 },
 "MCQ-13": {
  "answer": "C",
  "page": 9,
  "why": "<p>At fixed current the magnetizing field in a toroid is proportional to turn count <span class=\"fl-inline\">N_t</span>. In a linear core that makes the flux per turn proportional to <span class=\"fl-inline\">N_t</span>. There are also <span class=\"fl-inline\">N_t</span> turns linking that flux, so <span class=\"fl-inline\">\\lambda=N_t\\Phi</span> and <span class=\"fl-inline\">L=\\lambda/I</span> scale as <span class=\"fl-inline\">N_t^2</span>.</p>",
  "other": {
   "A": "<p>This counts only the growth of the flux through one turn. Every turn links that flux, introducing an additional factor.</p>",
   "B": "<p>Increasing the number of turns at fixed current increases the field in the core. It also increases the number of linked loops.</p>",
   "D": "<p>Fixed geometry and permeability set the flux response per ampere-turn. Flux linkage per ampere still depends twice on the turn count.</p>"
  }
 },
 "MCQ-14": {
  "answer": "D",
  "page": 9,
  "why": "<p>A small current change probes the slope of flux linkage, <span class=\"fl-inline\">L_{\\rm inc}=d\\lambda/dI</span>. For a tightly coupled toroid, differentiating <span class=\"fl-inline\">\\lambda=N_t A B</span> and <span class=\"fl-inline\">H=N_t I/\\ell</span> gives <span class=\"fl-inline\">L_{\\rm inc}=(N_t^2A/\\ell)dB/dH</span> at the bias point.</p>",
  "other": {
   "A": "<p>A chord gives a ratio based on the entire bias from zero. A small ripple probes the tangent near the operating point.</p>",
   "B": "<p>A zero-field intercept cannot determine the local slope at the chosen bias. Different branches can have different incremental responses.</p>",
   "C": "<p>In an ungapped core the flux follows the local material response. Its slope can be much larger than <span class=\"fl-inline\">\\mu_0</span> away from saturation.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 10,
  "why": "<p>For a toroid the mean field is <span class=\"fl-inline\">H=N_tI/\\ell</span>. The induction is <span class=\"fl-inline\">B=\\mu H</span> and the flux per turn is <span class=\"fl-inline\">BA</span>. Thus <span class=\"fl-inline\">\\lambda=N_tBA=\\mu N_t^2 AI/\\ell</span>. Dividing by <span class=\"fl-inline\">I</span> yields inductance in henries.</p>",
  "other": {
   "A": "<p>A longer path at fixed current reduces the field. Increasing area or turns increases the flux linkage. This expression reverses all three trends.</p>",
   "C": "<p>A higher permeability increases the flux per turn. This expression divides by permeability and also misses a factor from the linked turns.</p>",
   "D": "<p>The area should multiply the induction to make flux. The winding count enters once in generating the field and again in the flux linkage.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 10,
  "why": "<p>The source supplies incremental work <span class=\"fl-inline\">I\\,d\\lambda</span> to a lossless winding. In a uniform toroid use <span class=\"fl-inline\">I=H\\ell/N_t</span> and <span class=\"fl-inline\">d\\lambda=N_t A\\,dB</span>. Dividing by the core volume <span class=\"fl-inline\">A\\ell</span> gives <span class=\"fl-inline\">dw=H\\,dB</span>. The full reversible path determines the energy.</p>",
  "other": {
   "A": "<p>The product gives the entire rectangle in the field plane. Even a straight line through the origin gives only half that value when starting at zero.</p>",
   "C": "<p>Induction alone does not specify the required driving field without the constitutive law. In SI this integral also lacks the inverse-permeability dimension.</p>",
   "D": "<p>This ratio has units of inverse permeability. Work density must combine field strength and a change of induction by multiplication.</p>"
  }
 },
 "MCQ-17": {
  "answer": "A",
  "page": 11,
  "why": "<p>A section of length <span class=\"fl-inline\">\\ell</span> and area <span class=\"fl-inline\">A</span> has reluctance <span class=\"fl-inline\">\\ell/(\\mu A)</span> in the linear model. For equal areas the ratio of gap to core reluctance is <span class=\"fl-inline\">\\mu_r g/\\ell_c</span>. A sufficiently large core permeability can make this ratio large even for a short gap.</p>",
  "other": {
   "B": "<p>The gap can be a small fraction of the path length. The comparison involves length divided by permeability and area.</p>",
   "C": "<p>Air supports a magnetic field. Normal flux continues across the boundary while field strength changes sharply.</p>",
   "D": "<p>A nonzero gap induction requires a relatively large field strength in air. That is why the gap can consume much of the available ampere-turns.</p>"
  }
 },
 "MCQ-18": {
  "answer": "C",
  "page": 11,
  "why": "<p>A thin pillbox crossing the interface encloses zero magnetic charge since <span class=\"fl-inline\">\\nabla\\cdot\\mathbf B=0</span>. Its two main faces therefore carry equal normal flux per area. With equal area and negligible fringing one can use a common <span class=\"fl-inline\">B</span> for the core and gap.</p>",
  "other": {
   "A": "<p>Tangential magnetic field strength can jump across a free current sheet. The flux law constrains a normal component.</p>",
   "B": "<p>Strongly magnetized iron can face nearly unmagnetized air. Bound sources account for the change in material response.</p>",
   "D": "<p>Permeability is a material property. The interface can separate two different permeabilities while preserving normal magnetic flux.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 12,
  "why": "<p>The magnetic circuit obeys <span class=\"fl-inline\">N_t I=H_c\\ell_c+Bg/\\mu_0</span>. When the gap dominates, the core term is a small correction. Dividing by <span class=\"fl-inline\">g/\\mu_0</span> gives <span class=\"fl-inline\">B\\simeq\\mu_0N_t I/g</span>. This estimate fails as the gap approaches zero.</p>",
  "other": {
   "A": "<p>Dividing ampere-turns by gap length gives field strength. To obtain induction in the gap multiply that strength by <span class=\"fl-inline\">\\mu_0</span>.</p>",
   "B": "<p>A larger current increases the gap induction, whereas a longer air gap at fixed current reduces it. Both dependences are reversed here.</p>",
   "C": "<p>The gap carries flux. Dominant reluctance means the gap uses nearly all of the magnetomotive force, giving <span class=\"fl-inline\">H_g g\\simeq N_tI</span>.</p>"
  }
 },
 "MCQ-20": {
  "answer": "C",
  "page": 12,
  "why": "<p>A nearly uniform field normal to a pole face gives a magnetic pressure <span class=\"fl-inline\">B^2/(2\\mu_0)</span> in the air gap. Multiplying by effective area <span class=\"fl-inline\">A</span> gives the magnitude of the force tending to close the gap. The units are energy per volume times area, or force.</p>",
  "other": {
   "A": "<p>A single power of induction cannot make the required magnetic pressure. Reversing the excitation must leave the attraction unchanged.</p>",
   "B": "<p>For a fixed uniform induction, increasing pole area increases the force. Pressure is multiplied by the face area.</p>",
   "D": "<p>The quantity <span class=\"fl-inline\">B^2/\\mu_0</span> already has pressure units. Dividing by area gives the wrong dimensions and misses the factor of one half.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 13,
  "why": "<p>A fixed current and gap impose the line <span class=\"fl-inline\">H_c=(N_t I-Bg/\\mu_0)/\\ell_c</span>. The core must also obey its own measured <span class=\"fl-inline\">B</span>–<span class=\"fl-inline\">H_c</span> curve. Their intersection determines an operating point that a single constant permeability may miss.</p>",
  "other": {
   "B": "<p>The load line itself follows from the circulation law for field strength. The material relation supplies a second constraint.</p>",
   "C": "<p>With leakage neglected, the same flux traverses core and gap. That conservation is what permits a common induction for equal areas.</p>",
   "D": "<p>For finite current and a finite air gap the field can be large but bounded. The intersection accounts for the core's share of the excitation.</p>"
  }
 },
 "MCQ-22": {
  "answer": "C",
  "page": 13,
  "why": "<p>Exchange can favor collective order below the Curie temperature. In one ordered region the thermal average of the moment can remain nonzero even after the applied field is removed. A macroscopic sample can contain many such regions.</p>",
  "other": {
   "A": "<p>Neighboring domains can point in different directions. Their distant fields can largely cancel even with strong local order.</p>",
   "B": "<p>Heating can disorder the orientations of existing moments. A loss of long-range order need not eliminate the individual moments.</p>",
   "D": "<p>Bound atomic moments can align through interactions even with no current in an external winding.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 14,
  "why": "<p>In the Weiss picture, <span class=\"fl-inline\">H_{\\rm eff}=H+\\lambda M</span>. The thermal response to this field predicts <span class=\"fl-inline\">M</span>, which also occurs inside the field used to make the prediction. A solution must satisfy both requirements at once.</p>",
  "other": {
   "A": "<p>Temperature is normally an independent control variable. The repeated unknown in the mean-field equation is the magnetization.</p>",
   "C": "<p>The effective field includes the externally applied field as well as the contribution from neighboring moments. Both terms can be present.</p>",
   "D": "<p>The coefficient multiplying magnetization is precisely the parameter that models the strength and sign of collective alignment.</p>"
  }
 },
 "MCQ-24": {
  "answer": "D",
  "page": 14,
  "why": "<p>Above <span class=\"fl-inline\">T_C</span>, linearize the independent response in the effective field. This gives <span class=\"fl-inline\">M=C(H+\\lambda M)/T</span>. Solving yields <span class=\"fl-inline\">\\chi=M/H=C/(T-C\\lambda)</span> with <span class=\"fl-inline\">T_C=C\\lambda</span>.</p>",
  "other": {
   "A": "<p>A temperature-independent value misses the rapid growth of the small-field susceptibility on approaching the transition.</p>",
   "B": "<p>This would decrease to zero at the transition. The feedback from the magnetization instead amplifies the response in the Weiss model.</p>",
   "C": "<p>The mean-field feedback subtracts the ordering scale from the temperature. A squared sum stays finite at the predicted transition.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 15,
  "why": "<p>Comparing <span class=\"fl-inline\">\\mu B_{\\rm dip}</span> with <span class=\"fl-inline\">k_BT</span> gives a thermal ordering scale far below that of ordinary iron or nickel. The classical dipole field alone is too weak to account for the observed collective ordering. Quantum exchange supplies a much larger energy scale.</p>",
  "other": {
   "B": "<p>The model starts with permanent atomic dipoles. Its problem is the weakness of their mutual magnetic energy relative to thermal disorder.</p>",
   "C": "<p>Ordinary dipole interactions miss the much larger exchange energy responsible for robust ferromagnetic ordering in these metals.</p>",
   "D": "<p>Magnetic flux conservation holds in the dipole model. Estimating the ordering temperature requires the scale of the aligning interaction.</p>"
  }
 },
 "MCQ-26": {
  "answer": "A",
  "page": 15,
  "why": "<p>All spatial derivatives of the constant magnetization vanish, so its bulk curl is zero. A current sheet can still remain where <span class=\"fl-inline\">\\mathbf M</span> ends at the material surface. The two kinds of current describe different parts of the sample.</p>",
  "other": {
   "B": "<p>Magnetization specifies dipole moment per volume. The corresponding bulk current involves its curl, which vanishes for a constant vector.</p>",
   "C": "<p>The magnetization has no position dependence in the interior. Every small interior loop has zero circulation of this uniform vector.</p>",
   "D": "<p>Free current and magnetization current are distinct sources. A permanent magnet can have nonzero magnetization with no winding at all.</p>"
  }
 },
 "MCQ-27": {
  "answer": "C",
  "page": 16,
  "why": "<p>The normal is parallel or antiparallel to <span class=\"fl-inline\">\\mathbf M</span>. Thus the cross product vanishes and there is no sheet current on that face. Other faces whose normals have a transverse component can still carry current.</p>",
  "other": {
   "A": "<p>A surface current is tangent to the surface. The normal component of magnetization instead sets the effective pole density.</p>",
   "B": "<p>The surface current magnitude contains the sine of the angle to the normal. It vanishes for maximum normal projection.</p>",
   "D": "<p>On a face parallel to the magnetization the normal is perpendicular to it. That face carries a sheet of magnitude <span class=\"fl-inline\">M</span>, unlike this end face.</p>"
  }
 },
 "MCQ-28": {
  "answer": "C",
  "page": 16,
  "why": "<p>An ideal solenoid of the same radius and length has azimuthal sheet current <span class=\"fl-inline\">n_t I</span> when <span class=\"fl-inline\">n_t</span> is the turns per length. Taking <span class=\"fl-inline\">n_t I=M</span> reproduces the side current and its magnetic field, including end effects.</p>",
  "other": {
   "A": "<p>An axial line current produces a magnetic field that circles the axis. The magnetization source here circles the axis itself.</p>",
   "B": "<p>Stationary plate charges create an electric field. Sustained magnetic dipoles are represented by closed currents.</p>",
   "D": "<p>A radial flow crosses cylindrical surfaces and requires a return path. The magnetization current closes around the cylindrical wall.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 17,
  "why": "<p>In vacuum there is no material magnetization, so <span class=\"fl-inline\">\\mathbf M=0</span>. Substitution gives <span class=\"fl-inline\">\\mathbf H=\\mathbf B/\\mu_0</span> or equivalently <span class=\"fl-inline\">\\mathbf B=\\mu_0\\mathbf H</span>. Both fields can be nonzero in vacuum.</p>",
  "other": {
   "A": "<p>Vacuum eliminates magnetization but leaves the SI conversion factor between field strength and magnetic induction.</p>",
   "C": "<p>Division by the vacuum permeability converts <span class=\"fl-inline\">\\mathbf B</span> to <span class=\"fl-inline\">\\mathbf H</span>. The proposed relation applies that operation to the wrong field.</p>",
   "D": "<p>Fields produced by external currents can extend through empty space, where both magnetic fields remain finite.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 18,
  "why": "<p>The electric displacement includes vacuum and polarization terms. Their time derivatives combine as <span class=\"fl-inline\">\\partial_t\\mathbf D=\\epsilon_0\\partial_t\\mathbf E+\\partial_t\\mathbf P</span>. Including this term ensures consistency with free-charge continuity.</p>",
  "other": {
   "B": "<p>Magnetization current was removed from the right side when defining the auxiliary field. Adding its curl again would double count it.</p>",
   "C": "<p>A static charge density is a scalar. The circulation equation needs a vector current density with units of amperes per square metre.</p>",
   "D": "<p>A changing magnetic induction generates electric circulation through Faraday's law. The additional source in the magnetic circulation equation involves electric displacement.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 18,
  "why": "<p>Look at the equation defining <span class=\"fl-inline\">H</span> and the units reported. In modern SI, <span class=\"fl-inline\">H</span> and <span class=\"fl-inline\">M</span> are in <span class=\"fl-inline\">\\mathrm{A/m}</span> while <span class=\"fl-inline\">B</span> is in tesla. If a reference gives its auxiliary field in tesla, translate its definition before comparing the numbers.</p>",
  "other": {
   "A": "<p>A symbol's appearance cannot identify its dimensions. Identical letters can represent quantities differing by a scale factor.</p>",
   "B": "<p>A numerical comparison has no physical meaning until both units and definitions are known. Vacuum alone does not remove the conversion factor.</p>",
   "C": "<p>In SI the magnetic induction is in tesla. The auxiliary field and magnetization have amperes per metre as their common unit.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 19,
  "why": "<p>The enclosed free current is the sum over all linked turns. At fixed <span class=\"fl-inline\">I</span>, doubling <span class=\"fl-inline\">N_t</span> doubles <span class=\"fl-inline\">N_t I/\\ell</span>. The resulting <span class=\"fl-inline\">B</span> can grow by a different factor if the core is nonlinear.</p>",
  "other": {
   "A": "<p>The second factor of turns in inductance comes from linking the flux to the winding. The field circulation counts the turns once.</p>",
   "B": "<p>Each series turn carries the same current. The loop therefore encloses twice the original ampere-turns at the same path length.</p>",
   "D": "<p>Permeability controls the relation between induction and field strength. The linked free current sets the mean field strength in this geometry.</p>"
  }
 },
 "MCQ-33": {
  "answer": "C",
  "page": 19,
  "why": "<p>Starting from saturation, the induction can remain positive when <span class=\"fl-inline\">H</span> returns to zero. Continue to negative <span class=\"fl-inline\">H</span> until <span class=\"fl-inline\">B=0</span>. The magnitude of that intercept is the normal coercive field. The field for zero <span class=\"fl-inline\">M</span> can differ.</p>",
  "other": {
   "A": "<p>Remanence is the value of <span class=\"fl-inline\">B</span> when the magnetizing field has returned to zero. This question asks for the other axis intercept.</p>",
   "B": "<p>Saturation magnetization measures the aligned moment density at large field. It does not specify the reverse field needed to cancel induction.</p>",
   "D": "<p>Differential permeability is a local slope along a branch. The intercept cannot be determined from that slope alone.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 20,
  "why": "<p>A high coercive field lets a magnet retain its chosen magnetization even when it encounters opposing fields. A soft core intended to reverse every cycle normally benefits from a narrow loop and low coercivity.</p>",
  "other": {
   "B": "<p>Repeated reversals favor a narrow hysteresis loop. A large reverse field requirement generally makes a transformer core more costly to cycle.</p>",
   "C": "<p>A weak alternating field must be able to reverse the material. High coercivity can prevent that reversal.</p>",
   "D": "<p>A shield that follows weak reversals benefits from easy domain rearrangement with little residual magnetization. Large coercivity resists that change.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 21,
  "why": "<p>Expanding near <span class=\"fl-inline\">H_0</span> gives <span class=\"fl-inline\">\\Delta B\\simeq(dB/dH)_{H_0}\\Delta H</span>. The local tangent therefore sets the incremental response. If the ripple traverses a hysteretic minor loop, specify the measured incremental behavior on that loop.</p>",
  "other": {
   "A": "<p>A chord describes the full bias relative to the origin. For a curved response it need not point along the tangent at the bias.</p>",
   "C": "<p>The material moment can still vary as the field changes. A vacuum-dominated slope is a special limit deep in saturation.</p>",
   "D": "<p>The two axis intercepts describe reversal history. Neither specifies the slope on the operating branch at an arbitrary bias.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 21,
  "why": "<p>Differentiate the SI definition to get <span class=\"fl-inline\">dB/dH=\\mu_0(1+dM/dH)</span>. As the magnetic contribution to the slope dies away the vacuum term remains. The induction itself can still be much larger than <span class=\"fl-inline\">\\mu_0H</span> because of the offset <span class=\"fl-inline\">\\mu_0 M_s</span>.</p>",
  "other": {
   "A": "<p>A constant magnetization removes its own derivative, leaving the direct <span class=\"fl-inline\">\\mu_0H</span> contribution to the induction.</p>",
   "B": "<p>Spontaneous magnetization has field-strength units. A derivative of induction with respect to field strength has permeability units.</p>",
   "C": "<p>A large magnetization can lie on a nearly horizontal part of the magnetization curve. The derivative can be small there.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 22,
  "why": "<p>Multiplication by <span class=\"fl-inline\">V</span> converts energy density to joules per cycle. Multiplication by <span class=\"fl-inline\">f</span> converts this to joules per second, <span class=\"fl-inline\">P_{\\rm hyst}=fVw_{\\rm loop}</span>. At high frequency other losses and changes in loop shape may matter.</p>",
  "other": {
   "A": "<p>Energy per volume becomes total energy upon multiplication by the volume. Dividing would introduce a second inverse volume factor.</p>",
   "B": "<p>The loss increases with the number of identical cycles completed each second. Dividing by frequency reverses that dependence.</p>",
   "D": "<p>This gives a power density in watts per cubic metre. A larger volume executing the same loop dissipates more total power.</p>"
  }
 },
 "MCQ-38": {
  "answer": "B",
  "page": 22,
  "why": "<p>The formula <span class=\"fl-inline\">L=\\mu N_t^2 A/\\ell</span> contains the turn count twice. Substituting <span class=\"fl-inline\">2N_t</span> multiplies <span class=\"fl-inline\">L</span> by <span class=\"fl-inline\">2^2=4</span>. A real increase in winding resistance is a separate circuit effect.</p>",
  "other": {
   "A": "<p>Each extra turn also contributes to the magnetizing field. Both the flux per turn and the number of linked turns double.</p>",
   "C": "<p>Each turn encircles the same core. The mean magnetic path is fixed and the enclosed ampere-turns increase.</p>",
   "D": "<p>A fixed area converts any increased induction directly to increased flux. The new number of turns links that larger flux.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 23,
  "why": "<p>The slope <span class=\"fl-inline\">dB/dH</span> decreases once additional field produces little extra material magnetization. Since <span class=\"fl-inline\">L_{\\rm inc}</span> is proportional to that slope, it falls toward a smaller value set mainly by the vacuum term.</p>",
  "other": {
   "A": "<p>Incremental inductance measures the change of flux linkage with current. A high flux value can have a small local derivative.</p>",
   "C": "<p>Turns and geometry fix a multiplier of the material slope. The slope can change as the bias changes.</p>",
   "D": "<p>Saturation makes the magnetization derivative small. The induction still changes through the vacuum term, leaving a finite inductance.</p>"
  }
 },
 "MCQ-40": {
  "answer": "D",
  "page": 24,
  "why": "<p>The same current gives the same mean <span class=\"fl-inline\">H</span> and <span class=\"fl-inline\">B</span>. More area then links proportionally more flux through each turn. Thus a doubled area gives twice the flux linkage and twice the inductance.</p>",
  "other": {
   "A": "<p>More cross section reduces the reluctance. At the same current this increases the flux and hence the inductance.</p>",
   "B": "<p>At fixed path length the field strength has no additional factor of area. The area enters just once when converting induction to flux.</p>",
   "C": "<p>Flux linkage is the per-turn flux multiplied by the fixed number of turns. If that flux increases at fixed current, so does inductance.</p>"
  }
 },
 "MCQ-41": {
  "answer": "C",
  "page": 24,
  "why": "<p>In the integral substitute <span class=\"fl-inline\">H(B')=B'/\\mu</span>. The result is <span class=\"fl-inline\">B^2/(2\\mu)=BH/2</span>, the area of a triangle under the linear relation. A nonlinear curve generally requires the full integral.</p>",
  "other": {
   "A": "<p>Using the final field strength throughout the ramp overestimates the integral. Its average over the linear change of induction is half its final value.</p>",
   "B": "<p>In field-strength variables <span class=\"fl-inline\">dB=\\mu\\,dH</span>. Integration therefore multiplies the squared strength by permeability.</p>",
   "D": "<p>In induction variables <span class=\"fl-inline\">H=B/\\mu</span>. The energy then involves the squared induction divided by permeability.</p>"
  }
 },
 "MCQ-42": {
  "answer": "D",
  "page": 25,
  "why": "<p>The gap adds reluctance in series while <span class=\"fl-inline\">L=N_t^2/\\mathcal R_{\\rm total}</span>. The inductance falls. When much of the total reluctance comes from air, a fractional change of core permeability has less effect on the total.</p>",
  "other": {
   "A": "<p>Large field strength in the air consumes much of the available magnetomotive force. For a fixed current the circuit then carries less flux.</p>",
   "B": "<p>Continuity relates the flux in the two regions of the gapped circuit. It does not fix the value relative to the original ungapped core.</p>",
   "C": "<p>When the gap dominates, reluctance grows in proportion to gap length. Inductance depends on the reciprocal of that reluctance.</p>"
  }
 },
 "MCQ-43": {
  "answer": "B",
  "page": 25,
  "why": "<p>For a linear core <span class=\"fl-inline\">H_c=B/\\mu_c</span>, while in air <span class=\"fl-inline\">H_g\\simeq B/\\mu_0</span>. Their ratio is <span class=\"fl-inline\">\\mu_c/\\mu_0</span>. Magnetization in the core accounts for much of its <span class=\"fl-inline\">B</span>, whereas in air the whole induction is supplied by the vacuum term.</p>",
  "other": {
   "A": "<p>Equal normal induction constrains the sum of field strength and magnetization. A large magnetization allows a much smaller field strength.</p>",
   "C": "<p>Continuity of normal induction already satisfies the zero magnetic divergence law. The different responses of iron and air explain the field-strength change.</p>",
   "D": "<p>The winding current flows around the core. The quantity threading successive core and gap cross sections is magnetic flux.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 26,
  "why": "<p>The circulation budget is almost entirely <span class=\"fl-inline\">H_g g</span>. Doubling the distance across which it is spent halves <span class=\"fl-inline\">H_g</span> and hence <span class=\"fl-inline\">B_g=\\mu_0H_g</span>. Fringing can modify this scaling for wide gaps.</p>",
  "other": {
   "B": "<p>Doubling the gap increases its reluctance. The same winding excitation must drive flux through this larger reluctance.</p>",
   "C": "<p>The force at fixed area would fall by that factor because it involves the field squared. The induction itself scales inversely with length.</p>",
   "D": "<p>Flux continuity applies within each configuration. Changing the gap length changes the flux established by the fixed ampere-turns.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 27,
  "why": "<p>Reversal flips the sign of <span class=\"fl-inline\">B</span>, but <span class=\"fl-inline\">B^2</span> and the field energy density stay fixed. The stress still pulls the pole faces together. This argument assumes the field reverses without hysteretic changes in magnitude.</p>",
  "other": {
   "A": "<p>Both pole polarities interchange when the field reverses. Their attraction is preserved because the magnetic stress is quadratic in the field.</p>",
   "C": "<p>Induction is linear in current for this ideal magnet. Magnetic pressure introduces another factor of induction.</p>",
   "D": "<p>A nonzero current of either sign produces a field and a positive attractive pressure at a fixed gap.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 27,
  "why": "<p>The core can retain different magnetization after different previous excursions. Specify its preparation and track the direction and range of the subsequent field changes. The accessible branch and stability then constrain the operating point.</p>",
  "other": {
   "A": "<p>Wire length affects the electrical resistance. For a prescribed current it gives no record of the magnetic state left by the previous excitation.</p>",
   "B": "<p>A geometric distance from the plot origin does not encode which branch was followed during the sweep.</p>",
   "C": "<p>Reversing the surface normal changes signed coordinates. The magnet's history and physical state are unaffected.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 28,
  "why": "<p>Different domains can be magnetized along different favorable axes. Their vector moments can cancel in the volume average. Forming such a domain pattern can reduce the energy of the external stray field.</p>",
  "other": {
   "A": "<p>Inside each ordered domain the moments can be strongly aligned. Summing over regions of different orientation reduces the net moment.</p>",
   "C": "<p>Spontaneous magnetization is local order that can persist at zero applied field below the transition. An applied field can favor particular domains.</p>",
   "D": "<p>Moments add as vectors. Summing magnitudes would count oppositely oriented domains as reinforcing each other.</p>"
  }
 },
 "MCQ-48": {
  "answer": "A",
  "page": 28,
  "why": "<p>The slope of the response map at the origin is <span class=\"fl-inline\">T_C/T&lt;1</span>. The saturating curve rises more slowly than the line <span class=\"fl-inline\">M</span> for positive <span class=\"fl-inline\">M</span>, with the symmetric behavior on the negative side. Their only intersection is at zero.</p>",
  "other": {
   "B": "<p>Above the transition, thermal disorder outweighs the molecular-field feedback near zero. The ordered branches present at low temperature are absent here.</p>",
   "C": "<p>The free-energy cost increases for small departures from zero above the transition. A whole interval of equal stability would require a flat free energy.</p>",
   "D": "<p>A previous preparation can influence transients. Equilibrium above the ordering temperature has a unique zero-field solution in this model.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 29,
  "why": "<p>The positive difference <span class=\"fl-inline\">T-T_C</span> shrinks, so the response to an infinitesimal field grows as <span class=\"fl-inline\">C/(T-T_C)</span>. The divergence is a statement about the initial slope. A finite applied field cannot produce a magnetization beyond saturation.</p>",
  "other": {
   "A": "<p>A decreasing distance above the critical temperature makes the denominator smaller. The resulting response grows as the transition is approached.</p>",
   "B": "<p>The Curie constant and the temperature difference are both positive on the specified side, so the susceptibility stays positive.</p>",
   "C": "<p>As the feedback grows more effective near the transition, a given small change of applied field produces a larger change of magnetization.</p>"
  }
 },
 "MCQ-50": {
  "answer": "A",
  "page": 30,
  "why": "<p>A term proportional to <span class=\"fl-inline\">M</span> can represent the average aligning energy of exchange in a simple equation for one moment. Its coefficient parametrizes an interaction. A large fitted value does not imply an equally large ordinary magnetic induction measurable in an empty cavity.</p>",
  "other": {
   "B": "<p>A fitted alignment energy per moment need not correspond to a field measured by an external probe. The model encodes a microscopic interaction through its energy effect.</p>",
   "C": "<p>Neighboring dipoles do produce ordinary magnetic fields, but their energy scale alone is insufficient to explain the inferred molecular field in a typical strong ferromagnet.</p>",
   "D": "<p>The applied coil field and the term proportional to the magnetization enter separately. Changing temperature can change the latter at fixed current.</p>"
  }
 },
 "FRQ-01": {
  "page": 30,
  "why": "<p><b>(a)</b> In magnetostatics the volume current representing the dipoles is <span class=\"fl-inline\">\\mathbf J_b=\\nabla\\times\\mathbf M</span>. Every component of a uniform axial magnetization is constant in Cartesian coordinates, so its bulk curl is zero. The boundary must still be treated.</p><p><b>(b)</b> At a surface with outward normal <span class=\"fl-inline\">\\mathbf n</span> the sheet is <span class=\"fl-inline\">\\mathbf K_b=\\mathbf M\\times\\mathbf n</span>. On the wall <span class=\"fl-inline\">\\mathbf n=\\hat{\\mathbf r}</span>, so <span class=\"fl-inline\">\\mathbf K_b=M\\hat{\\boldsymbol\\phi}</span>. On the ends the normals are <span class=\"fl-inline\">\\pm\\hat{\\mathbf z}</span> and the sheet vanishes.</p><p><b>(c)</b> The sheet flows around closed azimuthal loops like a solenoid. Its units are <span class=\"fl-inline\">\\mathrm{A/m}</span>, so a strip of axial width <span class=\"fl-inline\">dz</span> carries <span class=\"fl-inline\">dI=M\\,dz</span>. Multiply by the enclosed area and integrate along the cylinder.</p><span class=\"fl-display\">\\mu_z=\\int_0^L\\pi R^2 M\\,dz=M\\pi R^2L</span><p>This is magnetization times volume, the expected total dipole moment.</p><p><b>(d)</b> For <span class=\"fl-inline\">\\mathbf M=M_z(r)\\hat{\\mathbf z}</span> the curl has azimuthal component <span class=\"fl-inline\">J_{b,\\phi}=-dM_z/dr</span>. It has units <span class=\"fl-inline\">\\mathrm{A/m^2}</span>. The outer sheet is still present with value <span class=\"fl-inline\">M_z(R)</span> just inside the wall.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-02": {
  "page": 31,
  "why": "<p><b>(a)</b> Only <span class=\"fl-inline\">\\partial_x M_z=\\alpha</span> survives. The <span class=\"fl-inline\">y</span> component of the curl is <span class=\"fl-inline\">\\partial_z M_x-\\partial_xM_z</span>, giving <span class=\"fl-inline\">\\mathbf J_b=-\\alpha\\hat{\\mathbf y}</span>. Since <span class=\"fl-inline\">M_z</span> has units of <span class=\"fl-inline\">\\mathrm{A/m}</span>, <span class=\"fl-inline\">\\alpha</span> has units of <span class=\"fl-inline\">\\mathrm{A/m^2}</span>.</p><p><b>(b)</b> At <span class=\"fl-inline\">x=0</span> the interior magnetization tends to zero, so the sheet is zero there. At <span class=\"fl-inline\">x=a</span> the outward normal is <span class=\"fl-inline\">\\hat{\\mathbf x}</span>. The sheet is <span class=\"fl-inline\">\\mathbf M\\times\\hat{\\mathbf x}=\\alpha a\\hat{\\mathbf y}</span>.</p><p><b>(c)</b> The current per unit width from the interior is <span class=\"fl-inline\">\\int_0^a(-\\alpha)\\,dx=-\\alpha a</span>. Adding the outer sheet gives zero net transport. In a finite slab the remaining side faces supply the turns that join the outgoing and returning currents.</p><p><b>(d)</b> Add the two sheets built with the opposite outward normals at the shared plane. The net is</p><span class=\"fl-display\">\\mathbf K_b=(M_1-M_2)\\hat{\\mathbf y}.</span><p>Equivalently the discontinuity produces a delta function in <span class=\"fl-inline\">-\\partial_x M_z</span>. Count the sheet once when using this representation.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-03": {
  "page": 32,
  "why": "<p><b>(a)</b> Total material current includes <span class=\"fl-inline\">\\mathbf J_f</span>, <span class=\"fl-inline\">\\partial_t\\mathbf P</span> and <span class=\"fl-inline\">\\nabla\\times\\mathbf M</span>. Add the vacuum displacement term to obtain</p><span class=\"fl-display\">\\frac{\\nabla\\times\\mathbf B}{\\mu_0}=\\mathbf J_f+\\nabla\\times\\mathbf M+\\partial_t(\\epsilon_0\\mathbf E+\\mathbf P).</span><p><b>(b)</b> Move the magnetization curl to the left. The definitions and resulting equation are</p><span class=\"fl-display\">\\begin{aligned}\\mathbf H&amp;=\\mathbf B/\\mu_0-\\mathbf M\\\\\\mathbf D&amp;=\\epsilon_0\\mathbf E+\\mathbf P\\\\\\nabla\\times\\mathbf H&amp;=\\mathbf J_f+\\partial_t\\mathbf D.\\end{aligned}</span><p><b>(c)</b> In vacuum <span class=\"fl-inline\">\\mathbf M=\\mathbf P=0</span>, so <span class=\"fl-inline\">\\mathbf B=\\mu_0\\mathbf H</span> and <span class=\"fl-inline\">\\mathbf D=\\epsilon_0\\mathbf E</span>. Both <span class=\"fl-inline\">H</span> and <span class=\"fl-inline\">M</span> have units <span class=\"fl-inline\">\\mathrm{A/m}</span>. The circulation of <span class=\"fl-inline\">\\mathbf H</span> has units of amperes and equals enclosed free current in magnetostatics.</p><p><b>(d)</b> For example, replace <span class=\"fl-inline\">\\mathbf M</span> by <span class=\"fl-inline\">\\mathbf M-\\Delta\\mathbf M</span> and add <span class=\"fl-inline\">\\nabla\\times\\Delta\\mathbf M</span> to <span class=\"fl-inline\">\\mathbf J_f</span>. Total current stays fixed. For unchanged physical sources and boundaries <span class=\"fl-inline\">\\mathbf B</span> stays fixed, while the newly defined <span class=\"fl-inline\">\\mathbf H</span> increases by <span class=\"fl-inline\">\\Delta\\mathbf M</span>. This illustrates the bookkeeping role of the auxiliary field.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-04": {
  "page": 33,
  "why": "<p><b>(a)</b> Magnetic divergence gives zero net flux through the pillbox. In magnetostatics the circulation of <span class=\"fl-inline\">\\mathbf H</span> around the loop equals the free sheet current through it, here zero. Shrinking the height of each surface gives</p><span class=\"fl-display\">\\begin{aligned}\\mathbf n\\cdot(\\mathbf B_g-\\mathbf B_c)&amp;=0\\\\\\mathbf n\\times(\\mathbf H_g-\\mathbf H_c)&amp;=\\mathbf0 .\\end{aligned}</span><p><b>(b)</b> For nearly normal, uniform flux, take equal normal <span class=\"fl-inline\">B</span> on the two sides. Then <span class=\"fl-inline\">H_g=B/\\mu_0</span> and <span class=\"fl-inline\">H_c=B/\\mu_c</span>. The ratio <span class=\"fl-inline\">H_g/H_c=1000</span> applies to the normal components in this model.</p><p><b>(c)</b> The large normal magnetization in iron supplies most of <span class=\"fl-inline\">B/\\mu_0</span>. Air has negligible magnetization, so almost all of <span class=\"fl-inline\">B/\\mu_0</span> must come from <span class=\"fl-inline\">H_g</span>. Continuity of tangential <span class=\"fl-inline\">\\mathbf H</span> imposes no requirement that these normal strengths be equal.</p><p><b>(d)</b> At an edge the flux spreads and the gap field acquires transverse components. The local boundary laws still apply, but a common uniform <span class=\"fl-inline\">B</span> throughout the geometric areas is only an estimate. An effective gap area or a spatial field solution can account for fringing.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-05": {
  "page": 34,
  "why": "<p><b>(a)</b> The modern definition is <span class=\"fl-inline\">H=B/\\mu_0-M</span>. Multiply by <span class=\"fl-inline\">\\mu_0</span> and compare with the given older equation. For this explicit convention <span class=\"fl-inline\">H_*=\\mu_0H</span>. If a source also rescales magnetization, translate that definition before making the comparison.</p><p><b>(b)</b> Convert the millitesla value to tesla first and divide by the vacuum permeability.</p><span class=\"fl-display\">H=\\frac{2.0\\times10^{-3}}{4\\pi\\times10^{-7}}\\,\\mathrm{A/m}\\simeq1.59\\times10^3\\,\\mathrm{A/m}</span><p><b>(c)</b> Gauss is an induction unit and oersted a magnetic field strength unit. A numerical coincidence in a historical unit system depends on how these quantities are normalized. In SI even the vacuum relation is <span class=\"fl-inline\">B=\\mu_0H</span>, with different units on the two measured fields.</p><p><b>(d)</b> State the constitutive equation and units, the absolute permeability <span class=\"fl-inline\">\\mu=B/H</span> in <span class=\"fl-inline\">\\mathrm{H/m}</span> or the dimensionless relative value <span class=\"fl-inline\">\\mu_r=\\mu/\\mu_0</span>, and whether the quoted quantity is a chord or a local derivative. For a ferromagnet also identify the bias, branch and measurement frequency.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-06": {
  "page": 35,
  "why": "<p><b>(a)</b> The primary links <span class=\"fl-inline\">N_t I</span> ampere-turns. For negligible leakage and a nearly uniform field, <span class=\"fl-inline\">\\oint\\mathbf H\\cdot d\\boldsymbol\\ell\\simeq H\\ell=N_t I</span>. Thus <span class=\"fl-inline\">H=200(0.50)/0.20=500\\,\\mathrm{A/m}</span>.</p><p><b>(b)</b> For approximately uniform <span class=\"fl-inline\">B</span>, the per-turn flux is <span class=\"fl-inline\">BA</span>. Integrate the measured voltage with the stated polarity.</p><span class=\"fl-display\">\\Delta B=\\frac{\\int v_s\\,dt}{N_s A}=\\frac{3.0\\times10^{-3}}{50(10^{-4})}\\,\\mathrm T=0.60\\,\\mathrm T</span><p>The integral measures a difference. The known starting point is what fixes the absolute <span class=\"fl-inline\">B</span> here.</p><p><b>(c)</b> Plot integrated <span class=\"fl-inline\">B</span> vertically against current-derived <span class=\"fl-inline\">H</span> horizontally. Starting from a demagnetized state, increase <span class=\"fl-inline\">H</span> to record the initial curve. Cycle through both saturation directions for the major loop. Its intercepts give remanent <span class=\"fl-inline\">B</span> at zero <span class=\"fl-inline\">H</span> and coercive <span class=\"fl-inline\">H</span> at zero <span class=\"fl-inline\">B</span>. The enclosed area gives energy loss per volume per cycle.</p><p><b>(d)</b> At higher rates induced eddy currents and finite domain-wall response widen the measured loop. Phase error in the sensing or integration circuit can also imitate loss. Compare several sweep rates and calibrate both channels before assigning a quasistatic material curve.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> The chord connects the origin to <span class=\"fl-inline\">(H_0,B_0)</span>, giving <span class=\"fl-inline\">B_0/H_0</span>. The tangent describes the slope along the actual branch at the bias, <span class=\"fl-inline\">dB/dH</span>. Both have units <span class=\"fl-inline\">\\mathrm{T\\,m/A}=\\mathrm{H/m}</span>.</p><p><b>(b)</b> The chord estimate is <span class=\"fl-inline\">1.00/500=2.0\\times10^{-3}\\,\\mathrm{H/m}</span>. The two nearby measurements bracket the operating point and give</p><span class=\"fl-display\">\\mu_{\\rm diff}\\simeq\\frac{1.003-0.997}{510-490}\\,\\mathrm{H/m}=3.0\\times10^{-4}\\,\\mathrm{H/m}.</span><p><b>(c)</b> Use the tangent for a small perturbation. The prediction is <span class=\"fl-inline\">\\Delta B\\simeq0.00030(5)\\,\\mathrm T=1.5\\,\\mathrm{mT}</span>. Using the chord would give <span class=\"fl-inline\">10\\,\\mathrm{mT}</span>, over six times larger. The chord characterizes the ratio of the total fields.</p><p><b>(d)</b> For a finite excursion the forward and return paths can differ. Specify the bias, ripple amplitude, frequency and minor-loop history. The fundamental response may be summarized by a complex permeability giving both amplitude and phase. A single tangent cannot describe the loop area.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> For <span class=\"fl-inline\">N_t</span> turns, uniform cross section <span class=\"fl-inline\">A</span> and path length <span class=\"fl-inline\">\\ell</span>, the source delivers <span class=\"fl-inline\">I\\,d\\lambda=I N_t A\\,dB</span>. Since <span class=\"fl-inline\">N_t I=H\\ell</span>, division by <span class=\"fl-inline\">A\\ell</span> gives <span class=\"fl-inline\">H\\,dB</span>. After a full cycle the stored state has returned and the loss density is <span class=\"fl-inline\">|\\oint H\\,dB|</span>.</p><p><b>(b)</b> Each cubic centimeter is <span class=\"fl-inline\">10^{-6}\\,\\mathrm{m^3}</span>. Multiply the enclosed area by the whole volume.</p><span class=\"fl-display\">W_{\\rm cycle}=420(15\\times10^{-6})\\,\\mathrm J=6.30\\times10^{-3}\\,\\mathrm J</span><p><b>(c)</b> At <span class=\"fl-inline\">50</span> cycles per second, <span class=\"fl-inline\">P=50(0.00630)\\,\\mathrm W=0.315\\,\\mathrm W</span>. The loop area has units <span class=\"fl-inline\">(\\mathrm{A/m})\\mathrm T=\\mathrm{J/m^3}</span>. Multiplication by volume and then frequency produces joules per second.</p><p><b>(d)</b> Eddy currents, dynamic domain motion and winding resistance can contribute additional heating. Compare core loops over frequency and account for winding loss independently. If using a measured dynamic loop that already includes some of these effects, avoid counting the same dissipation twice.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> From Ampère's law <span class=\"fl-inline\">H\\simeq N_t I/\\ell</span> and <span class=\"fl-inline\">B=\\mu H</span>. Each turn links flux <span class=\"fl-inline\">\\Phi=BA</span>. All <span class=\"fl-inline\">N_t</span> turns link this same flux when leakage is neglected. Therefore</p><span class=\"fl-display\">L=\\frac{N_t\\Phi}{I}=\\frac{\\mu N_t^2 A}{\\ell}.</span><p><b>(b)</b> Substitution gives <span class=\"fl-inline\">L\\simeq0.02513\\,\\mathrm H=25.1\\,\\mathrm{mH}</span>. The energy of a linear inductor at <span class=\"fl-inline\">0.50\\,\\mathrm A</span> is <span class=\"fl-inline\">LI^2/2\\simeq3.14\\,\\mathrm{mJ}</span>. The turn count enters both field creation and flux linkage.</p><p><b>(c)</b> Here <span class=\"fl-inline\">H=500\\,\\mathrm{A/m}</span> and <span class=\"fl-inline\">B\\simeq0.628\\,\\mathrm T</span>. The reversible density is <span class=\"fl-inline\">w=\\int_0^B H(B')\\,dB'=BH/2</span>, about <span class=\"fl-inline\">157\\,\\mathrm{J/m^3}</span>. Multiplication by <span class=\"fl-inline\">A\\ell=2.0\\times10^{-5}\\,\\mathrm{m^3}</span> returns about <span class=\"fl-inline\">3.14\\,\\mathrm{mJ}</span>.</p><p><b>(d)</b> For a small perturbation use <span class=\"fl-inline\">L_{\\rm inc}=d\\lambda/dI=(N_t^2A/\\ell)(dB/dH)</span> at the operating point. The total stored energy of a nonlinear core generally requires integrating the actual reversible curve. Replacing <span class=\"fl-inline\">L</span> by one local slope in <span class=\"fl-inline\">LI^2/2</span> need not give that energy.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-10": {
  "page": 38,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">\\lambda(I_0+\\Delta I)\\simeq\\lambda(I_0)+L_{\\rm inc}\\Delta I</span>. The coefficient is <span class=\"fl-inline\">d\\lambda/dI</span> at <span class=\"fl-inline\">I_0</span>. For a common flux, <span class=\"fl-inline\">\\Delta\\lambda=N_t A\\,\\Delta B</span>. The bias value <span class=\"fl-inline\">\\lambda(I_0)/I_0</span> is a separate ratio.</p><p><b>(b)</b> Differentiate <span class=\"fl-inline\">N_t I=\\ell_c H_c+g B/\\mu_0</span> to get <span class=\"fl-inline\">N_t\\,dI=(\\ell_c/\\mu_{\\rm diff}+g/\\mu_0)\\,dB</span>. Hence</p><span class=\"fl-display\">L_{\\rm inc}=\\frac{N_t^2 A}{\\ell_c/\\mu_{\\rm diff}+g/\\mu_0}.</span><p>The effective length <span class=\"fl-inline\">g+\\ell_c/200=0.0020\\,\\mathrm m</span> gives <span class=\"fl-inline\">L_{\\rm inc}\\simeq2.51\\,\\mathrm{mH}</span>.</p><p><b>(c)</b> The effective length becomes <span class=\"fl-inline\">g+\\ell_c/20=0.011\\,\\mathrm m</span>. The incremental inductance falls to about <span class=\"fl-inline\">0.457\\,\\mathrm{mH}</span>. A core near saturation can need a much larger change of current for the same added flux.</p><p><b>(d)</b> A large ripple samples changing local slopes and may traverse a hysteretic minor loop. A relation <span class=\"fl-inline\">\\lambda(I)</span> with history and possibly rate dependence is then needed. One derivative describes only a sufficiently small excursion on a specified branch.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> For matching polarities the induced voltages have the same sign convention, <span class=\"fl-inline\">v_j=N_j\\,d\\Phi/dt</span>. The common derivative cancels. Thus <span class=\"fl-inline\">v_2/v_1=N_2/N_1=1/4</span>, independently of the detailed shape of the flux waveform.</p><p><b>(b)</b> The secondary rms voltage is <span class=\"fl-inline\">12/4=3.0\\,\\mathrm V</span>. Its load current opposes the change of flux. The extra primary current supplies matching ampere-turns, <span class=\"fl-inline\">N_1 I_{1,\\rm load}=N_2 I_2</span>, giving <span class=\"fl-inline\">I_{1,\\rm load}=0.50\\,\\mathrm A</span>.</p><p><b>(c)</b> The load takes <span class=\"fl-inline\">3.0(2.0)=6.0\\,\\mathrm W</span> and the ideal primary load component supplies <span class=\"fl-inline\">12(0.50)=6.0\\,\\mathrm W</span>. A finite-permeability core also needs magnetizing current to maintain its flux. In a lossless model that component exchanges stored energy with the source over a cycle.</p><p><b>(d)</b> Leakage means the two windings no longer link exactly the same flux. Winding resistance causes voltage drop and heating. Finite permeability adds excitation current and hysteresis or eddy currents draw real power. The ideal turns ratio then describes the shared-flux voltage contribution.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> The same flux <span class=\"fl-inline\">\\Phi</span> crosses both regions. Substitute <span class=\"fl-inline\">H_c=\\Phi/(\\mu_c A)</span> and <span class=\"fl-inline\">H_g=\\Phi/(\\mu_0 A)</span> into <span class=\"fl-inline\">N_t I=H_c\\ell_c+H_g g</span>. Factoring out the flux gives</p><span class=\"fl-display\">\\mathcal R=\\frac{\\ell_c}{\\mu_c A}+\\frac{g}{\\mu_0 A}.</span><p><b>(b)</b> Here <span class=\"fl-inline\">g+\\ell_c/1000=0.0012\\,\\mathrm m</span>. The reluctance is about <span class=\"fl-inline\">9.55\\times10^6\\,\\mathrm{A/Wb}</span>. The winding supplies <span class=\"fl-inline\">100</span> ampere-turns, so</p><span class=\"fl-display\">\\Phi=\\frac{N_t I}{\\mathcal R}\\simeq1.05\\times10^{-5}\\,\\mathrm{Wb}.</span><p>The induction is <span class=\"fl-inline\">B=\\Phi/A\\simeq0.105\\,\\mathrm T</span>.</p><p><b>(c)</b> The gap fraction is <span class=\"fl-inline\">g/(g+\\ell_c/1000)=5/6</span>. About <span class=\"fl-inline\">83.3</span> of the available <span class=\"fl-inline\">100</span> ampere-turns are needed across the short air region. The core needs only about <span class=\"fl-inline\">16.7</span> because of its higher permeability.</p><p><b>(d)</b> Use separate reluctances <span class=\"fl-inline\">\\ell_c/(\\mu_c A_c)</span> and <span class=\"fl-inline\">g/(\\mu_0 A_g)</span>. The linked flux remains common if leakage is small, but the average inductions <span class=\"fl-inline\">\\Phi/A_c</span> and <span class=\"fl-inline\">\\Phi/A_g</span> can differ. Fringing makes the effective gap area and the local field nonuniform.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-13": {
  "page": 41,
  "why": "<p><b>(a)</b> With negligible fringing and equal areas, <span class=\"fl-inline\">N_tI=H_c\\ell_c+Bg/\\mu_0</span>. On a graph with <span class=\"fl-inline\">H_c</span> horizontal, solve for the vertical coordinate.</p><span class=\"fl-display\">B=\\frac{\\mu_0}{g}(N_t I-H_c\\ell_c)</span><p>This line has negative slope. The ascending or descending material curve supplies the second condition.</p><p><b>(b)</b> Insert <span class=\"fl-inline\">H_c=(B-B_r)/\\mu_d</span> in the circuit law and collect terms.</p><span class=\"fl-display\">B=\\frac{\\mu_0N_t I+(\\ell_c/1000)B_r}{g+\\ell_c/1000}</span><p>The common term is <span class=\"fl-inline\">0.10472\\,\\mathrm T</span>. The two offsets are <span class=\"fl-inline\">\\pm0.00833\\,\\mathrm T</span>, so the intersections give approximately <span class=\"fl-inline\">0.1131\\,\\mathrm T</span> and <span class=\"fl-inline\">0.0964\\,\\mathrm T</span>.</p><p><b>(c)</b> The circuit fixes a combination of core field strength and gap induction. The core's internal domain configuration depends on its past magnetization. Oppositely prepared branches can meet the same circuit constraint at different points. The branch offsets here describe local fits over a limited range.</p><p><b>(d)</b> Record a calibrated Hall reading near the center of the gap at the same current after positive and negative preparation. Then reduce the current quasistatically to zero, following each branch, and measure any residual field. A nonzero value at zero current is possible. Do not extrapolate the local straight fits beyond their measured range.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-14": {
  "page": 42,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">N_t</span> turns, the common flux is <span class=\"fl-inline\">N_t I/\\mathcal R</span>, where <span class=\"fl-inline\">\\mathcal R=\\mathcal R_c+g/(\\mu_0 A)</span>. The linkage is <span class=\"fl-inline\">N_t\\Phi</span>, so <span class=\"fl-inline\">L(g)=N_t^2/\\mathcal R</span>. The inductance decreases with increasing gap.</p><p><b>(b)</b> At fixed current take the derivative of coenergy <span class=\"fl-inline\">W'=L(g)I^2/2</span>. Since <span class=\"fl-inline\">d\\mathcal R/dg=1/(\\mu_0 A)</span>,</p><span class=\"fl-display\">\\begin{aligned}F_g&amp;=\\tfrac12 I^2\\frac{dL}{dg}\\\\&amp;=-\\frac{(N_t I/\\mathcal R)^2}{2\\mu_0 A}\\\\&amp;=-\\frac{B^2 A}{2\\mu_0}.\\end{aligned}</span><p>Here <span class=\"fl-inline\">\\Phi=BA</span>. The minus sign means attraction toward a smaller gap.</p><p><b>(c)</b> The pressure <span class=\"fl-inline\">B^2/(2\\mu_0)</span> is about <span class=\"fl-inline\">4.39\\times10^3\\,\\mathrm{N/m^2}</span>. The force magnitude is about <span class=\"fl-inline\">0.439\\,\\mathrm N</span>. Reversing the current reverses <span class=\"fl-inline\">B</span> in the ideal linear model and leaves its square unchanged.</p><p><b>(d)</b> If voltage is imposed, the current can change as the armature moves. The terminal equation includes <span class=\"fl-inline\">d(LI)/dt=L\\,dI/dt+I(dL/dg)\\dot g</span>. The mechanical equation must then use the evolving current and gap. Saturation and fringing can also change the field profile.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-15": {
  "page": 43,
  "why": "<p><b>(a)</b> With common flux, each region needs <span class=\"fl-inline\">\\Phi\\mathcal R_j</span> ampere-turns and stores <span class=\"fl-inline\">\\Phi^2\\mathcal R_j/2</span> in the linear approximation. Here <span class=\"fl-inline\">g/(\\ell_c/\\mu_r)=5</span>. Thus the gap contains five times the core's energy and consumes five times its ampere-turn drop, or <span class=\"fl-inline\">5/6</span> of each total.</p><p><b>(b)</b> Total reluctance rises from <span class=\"fl-inline\">\\mathcal R_c</span> to <span class=\"fl-inline\">6\\mathcal R_c</span>. Since <span class=\"fl-inline\">L=N_t^2/\\mathcal R</span>, the gapped inductance is one sixth as large. Reaching the same <span class=\"fl-inline\">B</span> requires the same flux, hence six times the ampere-turns under the stated permeability approximation.</p><p><b>(c)</b> The core contributes only a sixth of the total reluctance, reducing sensitivity to a fractional change of <span class=\"fl-inline\">\\mu_c</span>. To recover the original small-signal inductance one would need about <span class=\"fl-inline\">\\sqrt6</span> times as many turns, with more winding resistance or space. The gap can also produce local fringing.</p><p><b>(d)</b> Multiple small gaps can spread the energy storage and reduce the concentrated fringing near a single large gap. The total low-permeability path largely sets the one-dimensional reluctance. Real differences in flux distribution, manufacture and frequency-dependent losses still matter.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-16": {
  "page": 44,
  "why": "<p><b>(a)</b> Put <span class=\"fl-inline\">a=T_C/T&gt;0</span>. The slope of <span class=\"fl-inline\">f(m)=\\tanh(am)</span> is <span class=\"fl-inline\">a[1-\\tanh^2(am)]</span>, so <span class=\"fl-inline\">f'(0)=a</span>. The response curve first becomes tangent to the line <span class=\"fl-inline\">y=m</span> at the origin when <span class=\"fl-inline\">a=1</span>.</p><p><b>(b)</b> For <span class=\"fl-inline\">T&gt;T_C</span>, <span class=\"fl-inline\">a&lt;1</span> and the curve cannot catch up with the line for <span class=\"fl-inline\">m&gt;0</span>. Zero is the only stable solution. For <span class=\"fl-inline\">T&lt;T_C</span>, <span class=\"fl-inline\">a&gt;1</span> and the curve initially rises above the line but saturates below one. It crosses at a positive <span class=\"fl-inline\">m</span> and a corresponding negative <span class=\"fl-inline\">m</span>. The zero solution remains but is unstable. In a relaxation model <span class=\"fl-inline\">\\dot m\\propto f(m)-m</span>, slopes below one give stability.</p><p><b>(c)</b> For <span class=\"fl-inline\">a=1.25</span> start at <span class=\"fl-inline\">m_0=1</span> and repeatedly set <span class=\"fl-inline\">m_{k+1}=\\tanh(1.25m_k)</span>. The first two estimates are about <span class=\"fl-inline\">0.848</span> and <span class=\"fl-inline\">0.786</span>. They converge toward <span class=\"fl-inline\">m\\simeq0.7104</span>, where <span class=\"fl-inline\">f'\\simeq0.619&lt;1</span>. Odd symmetry gives the equally stable root at <span class=\"fl-inline\">-0.7104</span>.</p><p><b>(d)</b> A positive applied field adds a positive term to the argument of the hyperbolic tangent and lowers the magnetic energy of positive magnetization. This breaks the symmetry between signs and favors the positive equilibrium branch. A metastable opposite branch can persist for a range of field.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-17": {
  "page": 45,
  "why": "<p><b>(a)</b> For small argument <span class=\"fl-inline\">\\tanh x\\simeq x</span>. Define <span class=\"fl-inline\">C=\\mu_0\\mu M_s/k_B</span>. It has units of temperature in this SI convention. The linear equation is <span class=\"fl-inline\">TM=C(H+\\lambda M)</span>.</p><p><b>(b)</b> Move the feedback term to the left. The temperature where the zero-field slope becomes critical is <span class=\"fl-inline\">T_C=C\\lambda</span>. On the high-temperature side,</p><span class=\"fl-display\">(T-T_C)M=CH,\\qquad \\chi=\\frac{C}{T-T_C}.</span><p><b>(c)</b> The two temperature differences are <span class=\"fl-inline\">100\\,\\mathrm K</span> and <span class=\"fl-inline\">200\\,\\mathrm K</span>, so <span class=\"fl-inline\">\\chi(700\\,\\mathrm K)/\\chi(800\\,\\mathrm K)=2</span>. The system closer to the transition responds more strongly. Setting <span class=\"fl-inline\">\\lambda=0</span> restores the independent-moment result <span class=\"fl-inline\">C/T</span>.</p><p><b>(d)</b> The divergence describes an ideal infinitesimal-field response. At finite drive, higher terms in the hyperbolic tangent become important. Demagnetizing fields and sample size can affect a measured slope. Correlated fluctuations near a transition can also change the critical exponent from its mean-field prediction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-18": {
  "page": 46,
  "why": "<p><b>(a)</b> The saturated moment density is <span class=\"fl-inline\">M_s=N\\mu\\simeq8.44\\times10^5\\,\\mathrm{A/m}</span>. The dipole-only cavity approximation makes the critical temperature</p><span class=\"fl-display\">T_{\\rm dip}=\\frac{\\mu_0 N\\mu^2}{3k_B}.</span><p>The numerator has units of energy per magnetic moment carrier, so division by <span class=\"fl-inline\">k_B</span> gives kelvin.</p><p><b>(b)</b> Substitution gives <span class=\"fl-inline\">T_{\\rm dip}\\simeq0.238\\,\\mathrm K</span>, about <span class=\"fl-inline\">0.24\\,\\mathrm K</span>. The ratio <span class=\"fl-inline\">631/0.238\\simeq2.65\\times10^3</span> is far larger than a rounding or geometric-factor correction. Ordinary dipolar alignment alone falls short.</p><p><b>(c)</b> Because <span class=\"fl-inline\">T_C</span> in this model is linear in <span class=\"fl-inline\">\\lambda</span>, multiply <span class=\"fl-inline\">1/3</span> by the discrepancy factor. This gives <span class=\"fl-inline\">\\lambda_{\\rm fit}\\simeq8.85\\times10^2</span> using unrounded values. Such a coefficient represents a much stronger effective interaction. It cannot be identified with the magnetic field of the spherical cavity alone.</p><p><b>(d)</b> The exchange energy depends on the spatial and spin structure of electronic states, the antisymmetry demanded for indistinguishable electrons and their interactions. In a metal, the occupied electronic bands and their spin populations matter. The fitted mean field summarizes the tendency to order without deriving those microscopic energies.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-19": {
  "page": 47,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">f</span> be the fraction magnetized along <span class=\"fl-inline\">+z</span>. The volume average is</p><span class=\"fl-display\">M_z=fM_s-(1-f)M_s=(2f-1)M_s .</span><p>At <span class=\"fl-inline\">f=1/2</span> the average vanishes even though the local magnetization in each domain is large. A mixture of orientations can reduce the external stray-field energy.</p><p><b>(b)</b> At <span class=\"fl-inline\">f=0.70</span> the net magnetization is <span class=\"fl-inline\">0.40M_s</span>. A field along <span class=\"fl-inline\">+z</span> lowers the energy of favorable domains and drives walls to enlarge them. Magnetization may also rotate inside a domain as the applied field competes with crystal anisotropy.</p><p><b>(c)</b> Defects and strain can pin moving walls. When the applied field is removed, the domain pattern can remain biased toward the previously favorable sign, producing remanence. A freely reversible wall motion would reduce that memory.</p><p><b>(d)</b> The demagnetizing field and the energy of external stray fields depend on specimen shape. A long rod magnetized along its axis and a thin plate magnetized normally can have very different internal fields at the same applied field. Domain arrangements and the measured loop versus applied field therefore need not coincide.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 },
 "FRQ-20": {
  "page": 47,
  "why": "<p><b>(a)</b> Specify turns, core and gap lengths, areas, leakage and fringing. The material needs the relevant initial state, measured magnetization and reversal curves, saturation range and rate dependence. A single permeability leaves both operating branch and time scale unspecified.</p><p><b>(b)</b> For a common area and slowly varying drive, solve the magnetic circuit equation on the actual history branch.</p><span class=\"fl-display\">N_t I(t)=\\ell_c H_c(B,\\text{history})+\\frac{Bg}{\\mu_0}</span><p>For small ripple use <span class=\"fl-inline\">dB/dH_c</span> about that branch together with the gap reluctance. The quasistatic core energy lost per cycle is <span class=\"fl-inline\">V_c|\\oint H_c\\,dB|</span>. Account separately for rate-dependent and copper losses if they are absent from this loop.</p><p><b>(c)</b> Compare a calibrated gap probe with the predicted <span class=\"fl-inline\">B(t)</span> and record the current simultaneously. A separate sensing winding gives flux changes from integrated voltage per turn. Comparing input energy, recovered energy and the measured temperature rise can reveal losses missing from the model.</p><p><b>(d)</b> Faster excitation can drive stronger eddy currents, delay domain-wall motion and make the induction nonuniform through the core. Then the dynamic loop and ripple response depend on pulse shape, rate and temperature. Use measured dynamic response on comparable time scales before trusting the static prediction.</p>",
  "review": "<ul><li><b>Part (a), 3 points:</b> 1 point for naming the controlling principle; 1 point for stating the relevant system, geometry, and assumptions; 1 point for a logically connected conclusion.</li><li><b>Part (b), 3 points:</b> 1 point for a valid starting equation; 1 point for correct algebra, vector direction, or geometric counting; 1 point for the stated derived relation with consistent notation.</li><li><b>Part (c), 3 points:</b> 1 point for correct substitution or comparison; 1 point for units, sign, or scale; 1 point for interpreting what an observation would mean.</li><li><b>Part (d), 3 points:</b> 1 point for identifying the changed assumption; 1 point for predicting the resulting trend; 1 point for a justified limit, diagnostic, or experimental consequence.</li></ul><h4>Acceptable alternatives</h4><p>Equivalent amperian-loop, bound-current, magnetic-circuit, flux-linkage, energy, coenergy, or graphical load-line methods earn full credit when the SI <i>B</i>-<i>H</i>-<i>M</i> convention is declared. A different historical convention is acceptable only if its units and conversion are stated and used consistently. A coordinate system or notation different from the model solution earns full credit when it is declared and used consistently. A graphical or conservation-based derivation is acceptable when it reaches the same physical relation and makes the assumptions explicit.</p><h4>Common errors</h4><p>Common errors include treating <i>H</i> as an independent fundamental field without defining it, omitting the magnetization surface current, writing <i>B=μ H</i> through a full hysteresis cycle, confusing chord and differential permeability, taking hysteresis-loop area as dimensionless, neglecting an air-gap reluctance, or attributing ferromagnetic exchange to the ordinary dipole field. Other recurring errors include quoting a result without its domain, treating a vector magnitude as a signed component, dropping a geometric factor, and reporting a number without units or physical interpretation.</p>"
 }
});
