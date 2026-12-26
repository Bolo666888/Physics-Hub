Feynman.add('2-06', 'answers', {
 "MCQ-01": {
  "answer": "C",
  "page": 3,
  "why": "<p>Gauss's law in differential form is <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=\\rho/\\epsilon_0</span>. Substitute <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span>. The divergence of a gradient is the Laplacian, giving</p><span class=\"fl-display\">-\\nabla^2\\phi=\\frac{\\rho}{\\epsilon_0}.</span><p>Moving the minus sign to the source gives Poisson's equation.</p>",
  "other": {
   "A": "<p>Inserting <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span> into Gauss's law brings a minus sign into the Laplacian equation.</p>",
   "B": "<p>The gradient is a vector with units of volts per meter. The source term is a scalar in volts per square meter.</p>",
   "D": "<p>The curl of a smooth gradient vanishes even where charge is present. The source enters through a divergence.</p>"
  }
 },
 "MCQ-02": {
  "answer": "B",
  "page": 3,
  "why": "<p>Each second derivative contributes <span class=\"fl-inline\">-2a</span>, so the Laplacian is <span class=\"fl-inline\">-6a</span>. The source density is <span class=\"fl-inline\">-\\epsilon_0\\nabla^2\\phi=6a\\epsilon_0</span>. As a check the field <span class=\"fl-inline\">2a\\mathbf r</span> points outward, as expected for positive charge.</p>",
  "other": {
   "A": "<p>This uses the sign of the Laplacian itself. Poisson's equation gives <span class=\"fl-inline\">\\rho=-\\epsilon_0\\nabla^2\\phi</span>.</p>",
   "C": "<p>One coordinate gives a second derivative of <span class=\"fl-inline\">-2a</span>. All three contribute, and converting curvature to charge reverses the sign.</p>",
   "D": "<p>The first derivatives vanish at the origin, but the second derivatives are nonzero even there.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 4,
  "why": "<p>Setting <span class=\"fl-inline\">\\rho=0</span> in Poisson's equation gives Laplace's equation. It constrains the sum of second derivatives. A potential linear in position has zero second derivatives and can still produce a uniform field imposed by external electrodes.</p>",
  "other": {
   "A": "<p>A constant potential of <span class=\"fl-inline\">5\\,\\mathrm V</span> has zero Laplacian and is allowed in a charge-free region.</p>",
   "B": "<p>Between oppositely charged plates the gap can contain a uniform nonzero field despite having no volume charge.</p>",
   "D": "<p>A positive Laplacian requires a negative local charge density in vacuum.</p>"
  }
 },
 "MCQ-04": {
  "answer": "A",
  "page": 4,
  "why": "<p>With plane symmetry, Laplace's equation gives <span class=\"fl-inline\">d^2\\phi/dx^2=0</span>. The slope must be constant, so the solution joining the given endpoints is <span class=\"fl-inline\">\\phi(x)=Vx/d</span>. The halfway point is at <span class=\"fl-inline\">V/2</span>. A charge-free gap can sustain a nonzero potential gradient.</p>",
  "other": {
   "B": "<p>This is the value on the left plate. A nonzero potential difference gives a nonzero slope throughout the gap.</p>",
   "C": "<p>The potential reaches <span class=\"fl-inline\">V</span> only at the second plate. The first half of the path supplies half the change.</p>",
   "D": "<p>A quadratic profile <span class=\"fl-inline\">Vx^2/d^2</span> would give this value. It has nonzero curvature and would require volume charge.</p>"
  }
 },
 "MCQ-05": {
  "answer": "B",
  "page": 5,
  "why": "<p>The difference between two solutions with identical sources is harmonic. If both also match the prescribed potential at every boundary point, their difference vanishes there. The maximum principle then makes it zero everywhere. Specifying only part of the boundary would leave the problem incomplete.</p>",
  "other": {
   "A": "<p>A uniform field adds a linear potential that changes some specified voltages on the closed boundary.</p>",
   "C": "<p>The density is given throughout the volume. Together with the boundary data it determines the potential at every interior point.</p>",
   "D": "<p>A constant shift preserves the electric field but offsets every fixed boundary voltage by that constant.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 6,
  "why": "<p>Adding a uniform field <span class=\"fl-inline\">E_0\\hat{\\mathbf x}</span> corresponds to adding <span class=\"fl-inline\">-E_0x+C</span> to the potential. Set <span class=\"fl-inline\">C=0</span> to preserve the left boundary. The change at the right boundary is then <span class=\"fl-inline\">-E_0d</span>. The new field solves the same source equation but violates the voltage data.</p>",
  "other": {
   "A": "<p>Two derivatives of <span class=\"fl-inline\">-E_0x</span> give zero. The term adds no source to Poisson's equation.</p>",
   "B": "<p>The extra field is spatially uniform, so all of its first derivatives vanish.</p>",
   "D": "<p>Only the value at <span class=\"fl-inline\">x=0</span> is preserved. The field gains <span class=\"fl-inline\">E_0\\hat{\\mathbf x}</span> everywhere.</p>"
  }
 },
 "MCQ-07": {
  "answer": "A",
  "page": 6,
  "why": "<p>A uniform change <span class=\"fl-inline\">\\phi\\mapsto\\phi+C</span> leaves the normal derivative and all potential differences unchanged. In a connected region with compatible Neumann data and fixed sources, the gradient is unique. Specifying the potential at one point fixes the remaining constant.</p>",
  "other": {
   "B": "<p>A nonzero prescribed derivative stays nonzero when a constant is added to the potential.</p>",
   "C": "<p>Adding a constant leaves the Laplacian unchanged, so the source density stays fixed as well.</p>",
   "D": "<p>The added constant appears at both endpoints and cancels on subtraction.</p>"
  }
 },
 "MCQ-08": {
  "answer": "D",
  "page": 7,
  "why": "<p>The potential can be <span class=\"fl-inline\">\\phi=ax+C</span>. Its normal derivatives at <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">L</span> are <span class=\"fl-inline\">-a</span> and <span class=\"fl-inline\">+a</span>, respectively, because the two outward normals are opposite. Any common <span class=\"fl-inline\">C</span> works. Prescribing derivatives does not force them to vanish.</p>",
  "other": {
   "A": "<p>A constant would give zero derivative at both ends. The prescribed <span class=\"fl-inline\">a</span> is positive.</p>",
   "B": "<p>At <span class=\"fl-inline\">x=0</span> the outward normal points toward negative <span class=\"fl-inline\">x</span>, turning a slope of <span class=\"fl-inline\">-a</span> into a normal derivative of <span class=\"fl-inline\">+a</span>.</p>",
   "C": "<p>This function has <span class=\"fl-inline\">\\phi''=2a/L</span> throughout the interval. Its outward derivatives would be zero and <span class=\"fl-inline\">2a</span>.</p>"
  }
 },
 "MCQ-09": {
  "answer": "C",
  "page": 7,
  "why": "<p>From <span class=\"fl-inline\">\\mathbf p=\\sum_i q_i\\mathbf r_i</span> the two contributions give <span class=\"fl-inline\">\\mathbf p=q(\\mathbf r_+-\\mathbf r_-)</span> for charges <span class=\"fl-inline\">\\pm q</span> with <span class=\"fl-inline\">q&gt;0</span>. The displacement starts at the negative charge and ends at the positive charge. Its product with <span class=\"fl-inline\">q</span> has units of coulomb meters.</p>",
  "other": {
   "A": "<p>The field between the two charges points this way. The moment is defined by the signed sum of position vectors.</p>",
   "B": "<p>The observation direction changes as a probe moves. The moment belongs to the fixed charge distribution.</p>",
   "D": "<p>Taking the difference of the two charge positions gives a vector along the line joining them.</p>"
  }
 },
 "MCQ-10": {
  "answer": "D",
  "page": 8,
  "why": "<p>The two terms point the same way in the moment sum. The contribution of the negative charge is <span class=\"fl-inline\">(-q)(-2a)=2qa</span> and the contribution of the positive charge is <span class=\"fl-inline\">qa</span>. Their sum is <span class=\"fl-inline\">3qa</span> along <span class=\"fl-inline\">+x</span>. Translating the origin cannot change this moment since the total charge is zero.</p>",
  "other": {
   "A": "<p>The positive charge lies to the right of the negative one. The separation vector from negative to positive has a positive component.</p>",
   "B": "<p>Adding the two coordinates ignores the negative sign of the charge at <span class=\"fl-inline\">-2a</span>.</p>",
   "C": "<p>This includes only the positive charge. The negative charge at negative <span class=\"fl-inline\">x</span> adds another <span class=\"fl-inline\">2qa</span> to the moment.</p>"
  }
 },
 "MCQ-11": {
  "answer": "A",
  "page": 9,
  "why": "<p>The opposite charges cancel the <span class=\"fl-inline\">1/r</span> term. The first surviving term is proportional to the separation times a derivative of <span class=\"fl-inline\">1/r</span>, so it scales as <span class=\"fl-inline\">1/r^2</span>. In vacuum,</p><span class=\"fl-display\">\\phi=\\frac{k\\,\\mathbf p\\cdot\\hat{\\mathbf r}}{r^2}.</span><p>On the equator the numerator vanishes. The question specifies a direction where it is nonzero.</p>",
  "other": {
   "B": "<p>The coefficient of <span class=\"fl-inline\">1/r</span> is proportional to net charge, which vanishes for the dipole.</p>",
   "C": "<p>This is the power for the field. Taking a spatial derivative of the potential supplies the additional inverse distance.</p>",
   "D": "<p>The reference at infinity rules out a nonzero constant. The angle condition also excludes the dipole's nodal plane.</p>"
  }
 },
 "MCQ-12": {
  "answer": "B",
  "page": 9,
  "why": "<p>For a fixed direction the dipole potential scales as <span class=\"fl-inline\">r^{-2}</span>. Increasing radius by a factor of three divides the potential by nine. A factor of three in the denominator alone would describe a nonzero net charge.</p>",
  "other": {
   "A": "<p>Dividing by three uses the potential law for a single point charge. Here the two monopole terms cancel.</p>",
   "C": "<p>The angle stays fixed but the distance grows. The potential falls even on the positive axis.</p>",
   "D": "<p>Dividing by <span class=\"fl-inline\">27</span> applies the dipole <b>field</b> scaling to its potential.</p>"
  }
 },
 "MCQ-13": {
  "answer": "D",
  "page": 10,
  "why": "<p>Take the negative gradient of <span class=\"fl-inline\">kp\\cos\\theta/r^2</span>. The radial derivative gives one extra inverse power of <span class=\"fl-inline\">r</span>. The angular derivative also carries a factor <span class=\"fl-inline\">1/r</span> in the gradient. Both components therefore scale as <span class=\"fl-inline\">r^{-3}</span> at fixed angle.</p>",
  "other": {
   "A": "<p>The inverse square is the leading potential dependence. Differentiating that potential adds another power of <span class=\"fl-inline\">1/r</span>.</p>",
   "B": "<p>This is the potential of a point charge. The dipole has zero net charge, and the field requires an additional derivative.</p>",
   "C": "<p>Growth with distance would make the field large far from a localized neutral source. The two charge contributions nearly cancel there.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 10,
  "why": "<p>Doubling distance multiplies a dipole field by <span class=\"fl-inline\">2^{-3}=1/8</span>. The result is <span class=\"fl-inline\">3.0\\,\\mathrm{N/C}</span>. A prediction of <span class=\"fl-inline\">6.0\\,\\mathrm{N/C}</span> would use the inverse-square power that belongs to the dipole potential or the field of a net point charge.</p>",
  "other": {
   "A": "<p>A factor of two reduction would correspond to an inverse-distance field, as for an infinite charged line.</p>",
   "B": "<p>Dividing by four applies the scaling of dipole potential. The field decreases more rapidly.</p>",
   "D": "<p>Dividing by sixteen uses four inverse powers of distance. The leading dipole field has three.</p>"
  }
 },
 "MCQ-15": {
  "answer": "B",
  "page": 11,
  "why": "<p>The field of an ideal dipole at <span class=\"fl-inline\">r&gt;0</span> is</p><span class=\"fl-display\">\\mathbf E=\\frac{k}{r^3}\\left[3(\\mathbf p\\cdot\\hat{\\mathbf r})\\hat{\\mathbf r}-\\mathbf p\\right].</span><p>In the equatorial plane <span class=\"fl-inline\">\\mathbf p\\cdot\\hat{\\mathbf r}=0</span>. The remaining term <span class=\"fl-inline\">-k\\mathbf p/r^3</span> points opposite to the moment. The potential can vanish there while its normal derivative is nonzero.</p>",
  "other": {
   "A": "<p>The axial field points parallel to the moment. In the equatorial plane the term proportional to <span class=\"fl-inline\">\\mathbf p\\cdot\\hat{\\mathbf r}</span> vanishes.</p>",
   "C": "<p>The potential is constant along the plane. A radial field in that plane would produce a change of potential along a radius.</p>",
   "D": "<p>Zero potential throughout the plane still permits a nonzero derivative across it.</p>"
  }
 },
 "MCQ-16": {
  "answer": "B",
  "page": 11,
  "why": "<p>The moment points from the negative charge to the positive charge, along <span class=\"fl-inline\">+z</span>. At the equatorial observation point the horizontal field contributions cancel. The positive charge repels a positive probe downward, and the negative charge attracts it downward. Their <span class=\"fl-inline\">z</span> components add.</p>",
  "other": {
   "A": "<p>The positive charge repels a positive probe downward and the negative charge attracts it downward. Both vertical components are negative.</p>",
   "C": "<p>The outward horizontal component from the positive charge is canceled by the horizontal attraction toward the negative charge.</p>",
   "D": "<p>The two distances are equal. The negative charge's leftward contribution is balanced by the rightward one from the positive charge.</p>"
  }
 },
 "MCQ-17": {
  "answer": "C",
  "page": 12,
  "why": "<p>On the axis the projection term is <span class=\"fl-inline\">3\\mathbf p</span> on either side, and subtracting <span class=\"fl-inline\">\\mathbf p</span> leaves <span class=\"fl-inline\">2\\mathbf p</span>. On the equator the projection vanishes, leaving <span class=\"fl-inline\">-\\mathbf p</span>. The common factor <span class=\"fl-inline\">k/r^3</span> cancels from the ratio of magnitudes.</p>",
  "other": {
   "A": "<p>This reverses the ratio. On the axis the two terms in <span class=\"fl-inline\">3(\\mathbf p\\cdot\\hat{\\mathbf r})\\hat{\\mathbf r}-\\mathbf p</span> leave <span class=\"fl-inline\">2\\mathbf p</span>.</p>",
   "B": "<p>Equal radii cancel the common radial factor in the ratio. The angular factors remain different.</p>",
   "D": "<p>On either half-axis the projection term has magnitude <span class=\"fl-inline\">3p</span>, so subtracting a vector of magnitude <span class=\"fl-inline\">p</span> cannot give zero.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 13,
  "why": "<p>On the axis the magnitude is <span class=\"fl-inline\">2kp/r^3</span>. On the equator it is <span class=\"fl-inline\">kp/r^3</span>. To match the same reading on the axis, the factor of two must be compensated by a larger cube of distance. Solve <span class=\"fl-inline\">2/r_a^3=1/r_e^3</span>.</p>",
  "other": {
   "B": "<p>The axial field is stronger at a given radius. Moving closer on the axis would increase the mismatch.</p>",
   "C": "<p>At twice the radius the axial field is reduced by eight. This gives only a quarter of the equatorial magnitude at <span class=\"fl-inline\">r_e</span>.</p>",
   "D": "<p>This quotient would give <span class=\"fl-inline\">r_e/r_a</span>. The axial point must be farther from the origin.</p>"
  }
 },
 "MCQ-19": {
  "answer": "D",
  "page": 13,
  "why": "<p>The dot product <span class=\"fl-inline\">\\mathbf p\\cdot\\hat{\\mathbf r}=p\\cos\\theta</span> is a signed scalar. It selects the part of the dipole moment along the observation direction. To obtain the vector projection, multiply this scalar by <span class=\"fl-inline\">\\hat{\\mathbf r}</span>. A cross product would give a perpendicular vector.</p>",
  "other": {
   "A": "<p>A perpendicular vector can be constructed with a cross product. The dot here gives a single signed number.</p>",
   "B": "<p>The hat indicates a unit vector. The dot pairs corresponding components of that vector and the dipole moment.</p>",
   "C": "<p>The charge distribution is fixed. Only the orientation of the observation direction enters the projection.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 14,
  "why": "<p>The projection is <span class=\"fl-inline\">p\\cos120^\\circ=-p/2</span>. It is negative because the angle is obtuse. This sign also makes the potential relative to infinity negative at that point. The cross product magnitude <span class=\"fl-inline\">p\\sin120^\\circ</span> answers a different question.</p>",
  "other": {
   "A": "<p>A positive half would correspond to an angle of <span class=\"fl-inline\">60^\\circ</span>. The specified direction has a negative projection.</p>",
   "C": "<p>This uses <span class=\"fl-inline\">\\sin120^\\circ</span>, which gives the magnitude of the transverse component as a fraction of <span class=\"fl-inline\">p</span>.</p>",
   "D": "<p>The projection reaches <span class=\"fl-inline\">-p</span> only for antiparallel vectors at <span class=\"fl-inline\">180^\\circ</span>.</p>"
  }
 },
 "MCQ-21": {
  "answer": "C",
  "page": 14,
  "why": "<p>Put <span class=\"fl-inline\">+q</span> at <span class=\"fl-inline\">\\mathbf d/2</span> and <span class=\"fl-inline\">-q</span> at <span class=\"fl-inline\">-\\mathbf d/2</span>. Their potential is the difference of two shifted functions multiplied by <span class=\"fl-inline\">q</span>. To first order in <span class=\"fl-inline\">\\mathbf d</span>, the shifts contribute with the same sign.</p><span class=\"fl-display\">\\phi\\simeq-q\\,\\mathbf d\\cdot\\nabla G=-\\mathbf p\\cdot\\nabla G.</span><p>Here <span class=\"fl-inline\">\\nabla</span> differentiates with respect to the observation position. A source-coordinate derivative has the opposite sign.</p>",
  "other": {
   "A": "<p>The cross product gives a vector perpendicular to the gradient. The electrostatic potential must be a scalar.</p>",
   "B": "<p>This loses the orientation of the dipole and would make its potential smaller as the moment grows.</p>",
   "D": "<p>Differentiating the constant moment gives zero. The spatial dependence is carried by <span class=\"fl-inline\">G</span>.</p>"
  }
 },
 "MCQ-22": {
  "answer": "B",
  "page": 15,
  "why": "<p>Since <span class=\"fl-inline\">\\nabla(1/r)=-\\mathbf r/r^3</span>, taking <span class=\"fl-inline\">-p\\partial_z(k/r)</span> gives <span class=\"fl-inline\">kpz/r^3</span>. This is a scalar and is positive on the positive axis. A cross product would yield a vector and vanish on that axis.</p>",
  "other": {
   "A": "<p>The derivative of <span class=\"fl-inline\">1/r</span> already contributes a minus sign, which cancels the one in the dipole operator.</p>",
   "C": "<p>This expression stays the same under <span class=\"fl-inline\">z\\mapsto-z</span>. The potential must reverse sign when the two poles are interchanged.</p>",
   "D": "<p>At fixed angle <span class=\"fl-inline\">z</span> grows with <span class=\"fl-inline\">r</span>, so this expression would decay as <span class=\"fl-inline\">1/r</span>, like a monopole potential.</p>"
  }
 },
 "MCQ-23": {
  "answer": "B",
  "page": 15,
  "why": "<p>Far outside a localized distribution each source contributes <span class=\"fl-inline\">kq_i/r</span> at leading order because all distances are approximately <span class=\"fl-inline\">r</span>. The coefficient of <span class=\"fl-inline\">1/r</span> is therefore <span class=\"fl-inline\">k\\sum_iq_i=kQ</span>. A dipole correction falls as <span class=\"fl-inline\">1/r^2</span>, so even a small nonzero total charge dominates sufficiently far away.</p>",
  "other": {
   "A": "<p>The dipole term decays as <span class=\"fl-inline\">1/r^2</span>. Even a small net charge eventually dominates at large enough distance.</p>",
   "C": "<p>A quadrupole potential scales as <span class=\"fl-inline\">1/r^3</span>. Its ratio to a nonzero monopole contribution falls as <span class=\"fl-inline\">1/r^2</span>.</p>",
   "D": "<p>A sphere enclosing the distribution has flux <span class=\"fl-inline\">Q/\\epsilon_0</span> however large its radius. The field cannot vanish everywhere outside.</p>"
  }
 },
 "MCQ-24": {
  "answer": "C",
  "page": 16,
  "why": "<p>With <span class=\"fl-inline\">Q\\ne0</span> the potential begins with <span class=\"fl-inline\">kQ/r</span> and the dipole term adds <span class=\"fl-inline\">k(\\mathbf p\\cdot\\hat{\\mathbf r})/r^2</span>. Multiplying by <span class=\"fl-inline\">r</span> leaves a constant plus a correction that falls to zero. The chosen reference at infinity removes an arbitrary constant potential.</p>",
  "other": {
   "A": "<p>The potential approaches zero, but multiplication by <span class=\"fl-inline\">r</span> cancels the leading inverse distance.</p>",
   "B": "<p>After multiplication by <span class=\"fl-inline\">r</span> the dipole term still contains one inverse power of distance. Its limit is zero.</p>",
   "D": "<p>Shifting the origin can change the dipole moment of a charged source, but the leading coefficient depends only on total charge.</p>"
  }
 },
 "MCQ-25": {
  "answer": "C",
  "page": 17,
  "why": "<p>Moving the origin by <span class=\"fl-inline\">\\mathbf a</span> changes each position to <span class=\"fl-inline\">\\mathbf r_i-\\mathbf a</span>. The total dipole moment becomes</p><span class=\"fl-display\">\\mathbf p'=\\sum_iq_i(\\mathbf r_i-\\mathbf a)=\\mathbf p-Q\\mathbf a.</span><p>For a neutral distribution <span class=\"fl-inline\">Q=0</span>, so all translations give the same moment even when it is nonzero.</p>",
  "other": {
   "A": "<p>Each shift enters multiplied by the corresponding charge. Summing gives a correction proportional to the total charge, which is zero here.</p>",
   "B": "<p>A separated pair of equal and opposite charges retains its nonzero separation in any translated coordinate system.</p>",
   "D": "<p>Reversal would require changing the relative orientation of the charge pair and axes. A translation keeps both orientations fixed.</p>"
  }
 },
 "MCQ-26": {
  "answer": "D",
  "page": 17,
  "why": "<p>Assign the coordinates relative to the new origin before summing. The new positions are <span class=\"fl-inline\">-3a</span> and <span class=\"fl-inline\">-a</span>. Thus <span class=\"fl-inline\">p'_x=(-q)(-3a)+q(-a)=2qa</span>. The original moment was also <span class=\"fl-inline\">2qa</span>. The origin shift multiplies the total charge, which is zero here.</p>",
  "other": {
   "A": "<p>Neutrality cancels the origin-dependent correction. The signed separation is still <span class=\"fl-inline\">2a</span>.</p>",
   "B": "<p>Moving the origin beyond both charges leaves the positive one to the right of the negative one, so the moment still points toward positive <span class=\"fl-inline\">x</span>.</p>",
   "C": "<p>The new distances from the origin are <span class=\"fl-inline\">3a</span> and <span class=\"fl-inline\">a</span>. Both coordinates are negative, so the signed charge contributions oppose each other.</p>"
  }
 },
 "MCQ-27": {
  "answer": "D",
  "page": 18,
  "why": "<p>Just outside the metal the normal field is <span class=\"fl-inline\">E_n=-\\partial\\phi/\\partial n</span>. The interior field is zero and the normal jump is <span class=\"fl-inline\">\\sigma/\\epsilon_0</span>. Equating the two expressions gives the signed density. An absolute potential value alone carries no information about the local slope.</p>",
  "other": {
   "A": "<p>Shifting the voltage reference would change this expression even though the physical surface charge stays the same.</p>",
   "B": "<p>The ordinary exterior Laplacian can be zero right up to a charged surface. A surface source appears through the jump in normal derivative.</p>",
   "C": "<p>An equipotential surface has zero tangential field. Its normal field can vary from one surface point to another.</p>"
  }
 },
 "MCQ-28": {
  "answer": "D",
  "page": 18,
  "why": "<p>The potential falls by <span class=\"fl-inline\">4.0\\,\\mathrm V</span> over <span class=\"fl-inline\">0.0020\\,\\mathrm m</span> in the outward direction. Thus the normal derivative is <span class=\"fl-inline\">-2.0\\times10^3\\,\\mathrm{V/m}</span>. The outward field is positive, so the charge density is also positive.</p><span class=\"fl-display\">\\sigma=\\epsilon_0 E_n\\simeq1.77\\times10^{-8}\\,\\mathrm{C/m^2}.</span>",
  "other": {
   "A": "<p>Falling voltage in the outward direction means a positive outward electric field and hence positive surface charge.</p>",
   "B": "<p>Both the sign and the length scale need correction. The voltage slope is negative and the distance is <span class=\"fl-inline\">0.0020\\,\\mathrm m</span>.</p>",
   "C": "<p>The outward field is positive, but dividing by <span class=\"fl-inline\">2</span> meters instead of <span class=\"fl-inline\">0.0020</span> meters underestimates it by a thousand.</p>"
  }
 },
 "MCQ-29": {
  "answer": "A",
  "page": 19,
  "why": "<p>The candidate potential has the actual charge singularities in the physical domain and the required conductor potential on the entire boundary. With the far condition also satisfied, uniqueness gives the physical solution there. The fictitious singularity must lie outside the solution region.</p>",
  "other": {
   "B": "<p>The actual charge in the metal redistributes over its surface. The image position is chosen to reproduce the exterior field.</p>",
   "C": "<p>The real induced charge generally spreads over many surface points. A mathematical image can be placed behind that surface.</p>",
   "D": "<p>Boundary conditions determine which image arrangement works. The constructed potential must still be tested on the entire boundary.</p>"
  }
 },
 "MCQ-30": {
  "answer": "C",
  "page": 20,
  "why": "<p>The image reproduces the field in the exterior domain. Inside the conducting material the true electrostatic field vanishes. Continuing the two-charge solution through the boundary gives an artificial singularity in that excluded region, so the image cannot be interpreted as a hidden particle.</p>",
  "other": {
   "A": "<p>The potential is singular at that artificial point, which lies outside the physical domain of this solution.</p>",
   "B": "<p>The field in the equilibrium metal vanishes. Extending the two-charge expression through the boundary gives a fictitious interior field.</p>",
   "D": "<p>The image already represents the effect of induced charge. Including an additional real source would change the apparatus.</p>"
  }
 },
 "MCQ-31": {
  "answer": "D",
  "page": 20,
  "why": "<p>The candidate already has the right sources in the region, solves the field equation there and satisfies the condition at infinity. To use uniqueness it must also match the prescribed voltage on the entire conducting boundary. One matching point leaves the values at other boundary points untested.</p>",
  "other": {
   "A": "<p>This establishes the required Dirichlet data throughout the grounded surface. With the other checks in the question, uniqueness applies.</p>",
   "B": "<p>An identity on the entire boundary covers even the points far from the real charge. It supplies the full voltage condition.</p>",
   "C": "<p>Once constancy has been proved, a single measured value fixes the common potential everywhere on that boundary.</p>"
  }
 },
 "MCQ-32": {
  "answer": "D",
  "page": 21,
  "why": "<p>Matching every boundary point is necessary, but a fictitious charge inside the physical region adds a source to Poisson's equation. A potential with that extra singularity does not solve the same boundary-value problem. The candidate must reproduce exactly the physical sources in the solution region.</p>",
  "other": {
   "A": "<p>Grounding fixes the potential on the surface. The normal field can vary as induced charge redistributes.</p>",
   "B": "<p>Uniqueness applies to many shapes. The difficulty for an irregular surface is finding images that satisfy its boundary condition.</p>",
   "C": "<p>A nearby point source commonly induces more charge per area on the nearest part of a grounded surface.</p>"
  }
 },
 "MCQ-33": {
  "answer": "A",
  "page": 21,
  "why": "<p>Every point of the plane is the same distance from the source and its reflected point. Opposite charges give equal and opposite potentials there. The image lies below the plane, so the upper half-space contains only the real charge singularity.</p>",
  "other": {
   "B": "<p>Equal distances and equal signs make the potentials add at every point of the plane.</p>",
   "C": "<p>A point charge on the boundary creates a singular potential there. The grounded plane must be at zero voltage everywhere.</p>",
   "D": "<p>The external charge still produces a field. Grounding allows the conductor to exchange charge to maintain its specified voltage.</p>"
  }
 },
 "MCQ-34": {
  "answer": "A",
  "page": 22,
  "why": "<p>The two distances to the observation point are equal. With the same sign the two potentials add, giving <span class=\"fl-inline\">2kq/\\sqrt{s^2+a^2}</span>. This value varies along the plane, so even subtracting a single constant cannot make the plane an equipotential. Changing the image sign cancels the potential everywhere on it.</p>",
  "other": {
   "B": "<p>Cancellation would require opposite signs. The proposed charges are both positive.</p>",
   "C": "<p>The separation <span class=\"fl-inline\">2a</span> measures the distance from one source to the other. The observation point on the plane is at a different distance.</p>",
   "D": "<p>This gives zero at <span class=\"fl-inline\">s=0</span>. Directly below the source the two positive contributions each equal <span class=\"fl-inline\">kq/a</span>.</p>"
  }
 },
 "MCQ-35": {
  "answer": "B",
  "page": 23,
  "why": "<p>The actual charge is at <span class=\"fl-inline\">z=a</span> and the image at <span class=\"fl-inline\">z=-a</span>. Subtraction gives <span class=\"fl-inline\">a-(-a)=2a</span>. The factor of two in distance becomes a factor of four in the force denominator because the Coulomb magnitude varies as inverse distance squared.</p>",
  "other": {
   "A": "<p>This is the distance to the conducting surface. The effective source of the induced field lies the same distance behind it.</p>",
   "C": "<p>The plane bisects the line joining the real and image charges. The given height is already half the full separation.</p>",
   "D": "<p>The reflected source coincides with the real one only in the excluded limit <span class=\"fl-inline\">a=0</span>.</p>"
  }
 },
 "MCQ-36": {
  "answer": "D",
  "page": 23,
  "why": "<p>The external charge feels the field of the induced charge, represented by a single opposite image. The separation is <span class=\"fl-inline\">2a</span>, so the force has magnitude <span class=\"fl-inline\">kq^2/(4a^2)</span> and points toward the plane. Reversing <span class=\"fl-inline\">q</span> reverses the induced charge as well, preserving attraction.</p>",
  "other": {
   "A": "<p>This places the image at the nearest point of the metal. Reflection puts it another distance <span class=\"fl-inline\">a</span> behind the plane.</p>",
   "B": "<p>The image has the opposite sign for either choice of <span class=\"fl-inline\">q</span>. The force points downward toward the conductor.</p>",
   "C": "<p>Doubling the separation divides the Coulomb force by four. A factor of two alone misses the square.</p>"
  }
 },
 "MCQ-37": {
  "answer": "A",
  "page": 24,
  "why": "<p>A large hemisphere above the plane encloses the real charge. Far from the origin the real charge and its image have dipole behavior. Their field falls as <span class=\"fl-inline\">1/r^3</span>, so the curved-surface flux tends to zero. All the remaining outward flux crosses the flat base into the conductor, giving total induced charge <span class=\"fl-inline\">-q</span> on the plane.</p>",
  "other": {
   "B": "<p>The normal field just above the plane points into it for a positive external charge. The induced surface density then has the opposite sign.</p>",
   "C": "<p>A grounded conductor can draw charge from its reservoir. Its induced surface charge need not sum to zero.</p>",
   "D": "<p>The field of the source and image together crosses the plane. Counting the downward flux of the real charge alone misses the image contribution.</p>"
  }
 },
 "MCQ-38": {
  "answer": "A",
  "page": 24,
  "why": "<p>The sign is negative for a positive external charge. Integrating the given surface density over annuli of radius <span class=\"fl-inline\">s</span> and width <span class=\"fl-inline\">ds</span> gives</p><span class=\"fl-display\">Q(b)=-qa\\int_0^b\\frac{s\\,ds}{(s^2+a^2)^{3/2}}</span><span class=\"fl-display\">=-q\\left(1-\\frac{a}{\\sqrt{a^2+b^2}}\\right).</span><p>At <span class=\"fl-inline\">b=\\sqrt3a</span> the square root equals <span class=\"fl-inline\">2a</span>, so the disk contains half the total induced charge. As <span class=\"fl-inline\">b</span> tends to infinity the total tends to <span class=\"fl-inline\">-q</span>.</p>",
  "other": {
   "B": "<p>The density is negative at every radius, so the disk cannot contain positive net charge.</p>",
   "C": "<p>This includes the whole plane. The density extends outside the disk, where the remaining induced charge lies.</p>",
   "D": "<p>The magnitude accounts for the correct fraction of the plane, but the density has a minus sign.</p>"
  }
 },
 "MCQ-39": {
  "answer": "B",
  "page": 25,
  "why": "<p>For a surface point at polar angle <span class=\"fl-inline\">\\theta</span>, the real distance squared is <span class=\"fl-inline\">R^2+a^2-2Ra\\cos\\theta</span>. The image at <span class=\"fl-inline\">b=R^2/a</span> gives a squared distance exactly <span class=\"fl-inline\">R^2/a^2</span> times as large. The ratio is independent of angle and the image lies inside the metal.</p>",
  "other": {
   "A": "<p>A point at <span class=\"fl-inline\">a^2/R</span> lies beyond the real source and would introduce a spurious singularity into the exterior solution.</p>",
   "C": "<p>A central image adds the same potential everywhere on the sphere. It cannot cancel the angular variation from a nearby charge.</p>",
   "D": "<p>A point image on the sphere would give an infinite potential at one point on a zero-voltage boundary.</p>"
  }
 },
 "MCQ-40": {
  "answer": "C",
  "page": 25,
  "why": "<p>The image distance <span class=\"fl-inline\">b</span> from the center satisfies <span class=\"fl-inline\">ab=R^2</span>. Putting <span class=\"fl-inline\">a=3R</span> gives <span class=\"fl-inline\">b=R/3</span>, smaller than <span class=\"fl-inline\">R</span>. Using <span class=\"fl-inline\">a^2/R</span> would put an unphysical singularity outside the sphere.</p>",
  "other": {
   "A": "<p>This is <span class=\"fl-inline\">a^2/R</span> and lies outside the sphere. The inversion point must be inside.</p>",
   "B": "<p>The source itself is at this distance. Its image must lie on the interior segment of the same radius.</p>",
   "D": "<p>This squares the ratio <span class=\"fl-inline\">R/a</span>. Inversion requires only one factor of <span class=\"fl-inline\">R/a</span> multiplying <span class=\"fl-inline\">R</span>.</p>"
  }
 },
 "MCQ-41": {
  "answer": "B",
  "page": 26,
  "why": "<p>For the image at distance <span class=\"fl-inline\">R^2/a</span> from the center, a surface point lies <span class=\"fl-inline\">R/a</span> times as far from the image as from the real charge. Write the distances <span class=\"fl-inline\">d'</span> and <span class=\"fl-inline\">d</span> respectively. Zero potential requires <span class=\"fl-inline\">q/d+q'/d'=0</span>, giving <span class=\"fl-inline\">q'=-qR/a</span>. The magnitude approaches <span class=\"fl-inline\">|q|</span> as the source approaches the surface.</p>",
  "other": {
   "A": "<p>Equal signs reinforce the surface potentials. To maintain zero voltage the image contribution must oppose the source everywhere on the sphere.</p>",
   "C": "<p>At each surface point the image is <b>nearer</b> than the real charge. Cancellation therefore requires a smaller charge magnitude.</p>",
   "D": "<p>Equal image and source magnitudes work for a plane with equal distances. The sphere gives a distance ratio <span class=\"fl-inline\">R/a</span>.</p>"
  }
 },
 "MCQ-42": {
  "answer": "B",
  "page": 27,
  "why": "<p>The image has opposite sign to make the two surface potentials cancel. Its charge is the negative of the real charge multiplied by the ratio <span class=\"fl-inline\">R/a</span>. Here <span class=\"fl-inline\">a=4R</span>, so <span class=\"fl-inline\">q'=-(8.0\\,\\mathrm{nC})/4=-2.0\\,\\mathrm{nC}</span>.</p>",
  "other": {
   "A": "<p>The magnitude is reduced by the right factor of four, but a positive image would raise the voltage of the sphere.</p>",
   "C": "<p>This uses the plane-image result. The image in the sphere is one quarter as far from each surface point as the real charge.</p>",
   "D": "<p>This multiplies the charge by <span class=\"fl-inline\">a/R</span>. Since the image lies closer to the boundary, its magnitude must decrease.</p>"
  }
 },
 "MCQ-43": {
  "answer": "D",
  "page": 27,
  "why": "<p>An isolated neutral sphere must stay equipotential with zero total conductor charge. Keep the grounded-sphere image <span class=\"fl-inline\">q'=-qR/a</span> and add <span class=\"fl-inline\">-q'</span> at the center. This changes the surface voltage by the same amount at every point, and the two interior images sum to zero.</p>",
  "other": {
   "A": "<p>Even an uncharged sphere polarizes. The real source by itself gives different potentials at the nearest and farthest surface points.</p>",
   "B": "<p>Moving the external charge would remove the required singularity at its specified location and change the physical problem.</p>",
   "C": "<p>A grounded sphere can exchange charge to maintain zero potential. An isolated neutral sphere must retain zero total charge.</p>"
  }
 },
 "MCQ-44": {
  "answer": "A",
  "page": 28,
  "why": "<p>The original <span class=\"fl-inline\">-3\\,\\mathrm{nC}</span> image enforces the angular cancellation on the surface. Keeping it and adding <span class=\"fl-inline\">+3\\,\\mathrm{nC}</span> at the center restores neutrality while adding a constant to the surface potential. Removing the off-center image would leave an angle-dependent potential from the real charge.</p>",
  "other": {
   "B": "<p>With no images the external point charge would produce a tangential field over much of the metal surface.</p>",
   "C": "<p>Reversing the off-center image destroys the cancellation of angular variation. It also leaves a nonzero image charge sum.</p>",
   "D": "<p>The two images would sum to <span class=\"fl-inline\">-6\\,\\mathrm{nC}</span>, implying a net charge on the originally neutral sphere.</p>"
  }
 },
 "MCQ-45": {
  "answer": "A",
  "page": 28,
  "why": "<p>For charges <span class=\"fl-inline\">\\pm Q</span> on large parallel plates, the field magnitude in the gap is <span class=\"fl-inline\">Q/(\\epsilon_0 A)</span>. Multiply by <span class=\"fl-inline\">d</span> to get the voltage and use the definition of capacitance.</p><span class=\"fl-display\">C=\\frac QV=\\frac{Q}{Qd/(\\epsilon_0 A)}=\\frac{\\epsilon_0 A}{d}.</span><p>Increasing the area lets more charge fit at fixed voltage. Increasing the separation reduces the capacitance.</p>",
  "other": {
   "B": "<p>Increasing the area allows more charge at fixed voltage. This expression instead decreases with area and has units of farads per square meter.</p>",
   "C": "<p><span class=\"fl-inline\">Qd</span> has the dimensions of a dipole moment and varies with the amount of charge placed on the plates.</p>",
   "D": "<p>Voltage per area has different dimensions from capacitance. Use the ratio of plate charge to voltage difference.</p>"
  }
 },
 "MCQ-46": {
  "answer": "D",
  "page": 29,
  "why": "<p>The capacitance is proportional to area and inversely proportional to separation. Replacing <span class=\"fl-inline\">A</span> by <span class=\"fl-inline\">2A</span> multiplies <span class=\"fl-inline\">C</span> by two. Replacing <span class=\"fl-inline\">d</span> by <span class=\"fl-inline\">d/2</span> contributes another factor of two, giving <span class=\"fl-inline\">4C</span>.</p>",
  "other": {
   "A": "<p>This reverses both changes. A larger area and a smaller gap each increase the amount of charge stored at the same voltage.</p>",
   "B": "<p>The factors would cancel if both area and gap doubled. Halving the denominator doubles the ratio again.</p>",
   "C": "<p>This accounts for one change alone. The increased area supplies one factor of two and the smaller spacing supplies another.</p>"
  }
 },
 "MCQ-47": {
  "answer": "A",
  "page": 30,
  "why": "<p>Charging from zero, an intermediate charge <span class=\"fl-inline\">q</span> requires voltage <span class=\"fl-inline\">q/C</span>. The work of adding <span class=\"fl-inline\">dq</span> is <span class=\"fl-inline\">(q/C)\\,dq</span>. Integrate over the full charge range.</p><span class=\"fl-display\">U=\\int_0^Q\\frac{q}{C}\\,dq=\\frac{Q^2}{2C}=\\frac12CV^2.</span><p>Using the final voltage for every charge increment would double the work.</p>",
  "other": {
   "B": "<p>This assigns every charge element the final voltage. The charging voltage rises linearly from zero, so its mean is half as large.</p>",
   "C": "<p>The stored energy vanishes at zero voltage. An inverse square would instead diverge there.</p>",
   "D": "<p>Charge divided by voltage is the capacitance itself. The energy is the area under the voltage versus charge curve.</p>"
  }
 },
 "MCQ-48": {
  "answer": "B",
  "page": 30,
  "why": "<p>The mean assembly voltage is half the final voltage for a capacitor with fixed <span class=\"fl-inline\">C</span>. With <span class=\"fl-inline\">Q=CV=12\\,\\mu\\mathrm C</span>, the stored energy is <span class=\"fl-inline\">Q(3.0\\,\\mathrm V)/2=18\\,\\mu\\mathrm J</span>. Multiplying <span class=\"fl-inline\">Q</span> by the full voltage would give <span class=\"fl-inline\">36\\,\\mu\\mathrm J</span>.</p>",
  "other": {
   "A": "<p>This gives the work of moving all the charge through <span class=\"fl-inline\">3.0\\,\\mathrm V</span>. Early charge elements enter at lower voltages.</p>",
   "C": "<p>The product <span class=\"fl-inline\">CV</span> is <span class=\"fl-inline\">12\\,\\mu\\mathrm C</span>, a charge. Multiply by the mean charging voltage to get energy.</p>",
   "D": "<p>Half of <span class=\"fl-inline\">CV</span> still has units of charge. A second factor of voltage is needed to obtain joules.</p>"
  }
 },
 "MCQ-49": {
  "answer": "A",
  "page": 31,
  "why": "<p>The gap voltage is an integral of the field, so <span class=\"fl-inline\">V/d</span> gives an average along a straight gap. Near an exposed tip, equipotentials can crowd together and the local exterior field can greatly exceed this average. Whether a discharge develops depends on local carrier multiplication and gas conditions.</p>",
  "other": {
   "B": "<p>Mobile charges redistribute until the electrostatic field in the conducting bulk vanishes. The gas just outside a tip can still experience a strong field.</p>",
   "C": "<p>Geometry can enhance the field that accelerates charge carriers. Whether collisions lead to ionization still depends on the gas and the energies involved.</p>",
   "D": "<p>The voltage difference between the electrodes remains well defined. The average field <span class=\"fl-inline\">V/d</span> can miss a much larger peak.</p>"
  }
 },
 "MCQ-50": {
  "answer": "C",
  "page": 31,
  "why": "<p>In equilibrium the field in the metal is zero. Just outside, equipotential spacing sets the normal gradient. For a fixed small voltage step the magnitude is approximately <span class=\"fl-inline\">|\\Delta V|/\\Delta n</span>. Reducing that distance to one quarter multiplies the estimated exterior field by four.</p><p>The concentrated exterior field acts on the barrier at the tip. A fourfold field ratio does not imply a fourfold emission rate or screen brightness. The tunneling probability also depends on the surface barrier, and the screen response depends on the electron trajectories. The same field concentration can favor breakdown in a gas, where the mechanism involves carrier collisions.</p>",
  "other": {
   "A": "<p>The potential is constant inside an equilibrium conductor. The closely spaced equipotentials in this map are outside the metal.</p>",
   "B": "<p>For a fixed voltage drop the field magnitude scales inversely with distance. A smaller field would give a larger spacing.</p>",
   "D": "<p>The surface potential fixes the tangential derivative. Its outward normal derivative can vary along the same surface.</p>"
  }
 },
 "FRQ-01": {
  "page": 32,
  "why": "<p><b>(a)</b> The gap contains no volume charge, so <span class=\"fl-inline\">\\nabla\\cdot\\mathbf E=0</span>. Substituting <span class=\"fl-inline\">\\mathbf E=-\\nabla\\phi</span> gives <span class=\"fl-inline\">\\nabla^2\\phi=0</span>. The specified end values are <span class=\"fl-inline\">\\phi(0)=V_A</span> and <span class=\"fl-inline\">\\phi(d)=V_B</span>. Neglecting edges, assume the potential is independent of the coordinates parallel to the plates.</p><p><b>(b)</b> In the plane model <span class=\"fl-inline\">\\phi''(x)=0</span>, so <span class=\"fl-inline\">\\phi=A+Bx</span>. The left value fixes <span class=\"fl-inline\">A=V_A</span> and the right gives <span class=\"fl-inline\">B=(V_B-V_A)/d</span>. Therefore</p><span class=\"fl-display\">\\phi(x)=V_A+(V_B-V_A)\\frac{x}{d},</span><span class=\"fl-display\">\\mathbf E=\\frac{V_A-V_B}{d}\\hat{\\mathbf x}.</span><p>The field points toward the lower potential, along <span class=\"fl-inline\">-x</span> when <span class=\"fl-inline\">V_B&gt;V_A</span>.</p><p><b>(c)</b> The difference <span class=\"fl-inline\">w</span> between any two such harmonic solutions is harmonic and zero on the complete boundary. Its maximum and minimum are attained on the boundary by the maximum principle. Both are zero. Therefore <span class=\"fl-inline\">w=0</span> everywhere and the field obtained by differentiation is unique.</p><p><b>(d)</b> The shifted solution <span class=\"fl-inline\">\\phi+C</span> satisfies the shifted boundary data and the same field equation. Uniqueness selects it. Since <span class=\"fl-inline\">\\nabla C=0</span> the electric field stays fixed. If charge density <span class=\"fl-inline\">\\rho</span> is then introduced, the equation becomes <span class=\"fl-inline\">\\nabla^2\\phi=-\\rho/\\epsilon_0</span>. The linear solution generally needs revision. The constant-shift argument still works when comparing two problems with identical fixed <span class=\"fl-inline\">\\rho</span>.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Combine the source and gradient laws, give both wall values and justify the one-dimensional limit.</li><li><b>(b)</b> Solve the linear profile, differentiate and interpret the direction.</li><li><b>(c)</b> Form a harmonic difference, apply complete zero boundary data and deduce uniqueness.</li><li><b>(d)</b> Give the shifted solution, assess the field and state the new source equation.</li></ul><p><b>Alternative approach.</b> Integrate <span class=\"fl-inline\">|\\nabla w|^2</span> over the bounded region and show it vanishes using Green's identity and the zero boundary values.</p><p><b>Common errors.</b> Unspecified side walls in a finite device can change the exact answer. Plane symmetry is an additional approximation for the plate example.</p>"
 },
 "FRQ-02": {
  "page": 33,
  "why": "<p><b>(a)</b> Map potentials on a fixed grid relative to an independent reference. Keep geometry and source density fixed, record all electrode voltages and measure a field component with a separate probe. Repeat after adding <span class=\"fl-inline\">C</span> to every prescribed boundary value, including the side electrodes. Allow equilibrium to return.</p><p><b>(b)</b> The shifted potential has the same Laplacian and matches every new boundary value. Uniqueness implies</p><span class=\"fl-display\">\\phi_2(\\mathbf r)=\\phi_1(\\mathbf r)+C,\\qquad</span><span class=\"fl-display\">\\mathbf E_2-\\mathbf E_1=\\mathbf0.</span><p>Plot <span class=\"fl-inline\">\\phi_2</span> in volts versus <span class=\"fl-inline\">\\phi_1</span> in volts. The slope is one and the intercept is <span class=\"fl-inline\">C</span>. Any potential difference between two interior points remains unchanged.</p><p><b>(c)</b> A meter reference that follows the same shift subtracts <span class=\"fl-inline\">C</span> from the new readings, masking the intercept. Verify the reference independently. A side electrode left fixed changes the relative boundary voltages. Look for a spatially varying difference and a change in field near that electrode.</p><p><b>(d)</b> At an interior grid point with equal step <span class=\"fl-inline\">h</span> in three dimensions, compare the potential with the mean of its six nearest neighbors. The discrete Laplacian is</p><span class=\"fl-display\">\\frac{\\sum_{i=1}^6\\phi_i-6\\phi_0}{h^2}.</span><p>It should approach zero for smooth charge-free data as resolution improves and measurement noise is controlled. Many different harmonic functions pass this test. Verify the wall voltages separately.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Use a fixed reference, shift the complete boundary and obtain independent field data.</li><li><b>(b)</b> Plot paired voltages, predict the unit slope and offset and check unchanged field.</li><li><b>(c)</b> Explain a moving reference, predict a local wall error and give distinguishing measurements.</li><li><b>(d)</b> Form the discrete Laplacian, discuss refinement and identify the need for a boundary check.</li></ul><p><b>Alternative approach.</b> Use a graph of <span class=\"fl-inline\">\\phi_2-\\phi_1</span> versus position. Its horizontal value should be <span class=\"fl-inline\">C</span>, with the gradient of this difference zero throughout.</p><p><b>Common errors.</b> Shifting one boundary while a second remains grounded changes the voltage difference. A voltmeter with both terminals inside measures only differences.</p>"
 },
 "FRQ-03": {
  "page": 34,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">\\mathbf d=d\\hat{\\mathbf z}</span> point from <span class=\"fl-inline\">-q</span> to <span class=\"fl-inline\">+q</span> and set <span class=\"fl-inline\">\\mathbf p=q\\mathbf d</span>. With <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span> the exact superposition is</p><span class=\"fl-display\">\\phi=kq\\left(\\frac1{|\\mathbf r-\\mathbf d/2|}-\\frac1{|\\mathbf r+\\mathbf d/2|}\\right).</span><p><b>(b)</b> For the positive source the reciprocal distance is <span class=\"fl-inline\">1/r+d\\cos\\theta/(2r^2)</span> to first order. For the negative source the linear term reverses. The two <span class=\"fl-inline\">1/r</span> terms cancel and the linear terms add.</p><span class=\"fl-display\">\\phi\\simeq\\frac{kp\\cos\\theta}{r^2}=\\frac{k\\,\\mathbf p\\cdot\\hat{\\mathbf r}}{r^2}.</span><p><b>(c)</b> Differentiate the potential before choosing the angle. The radial and polar components are</p><span class=\"fl-display\">E_r=\\frac{2kp\\cos\\theta}{r^3},\\qquad E_\\theta=\\frac{kp\\sin\\theta}{r^3}.</span><p>The positive axis gives <span class=\"fl-inline\">2kp\\hat{\\mathbf z}/r^3</span>. At the equator <span class=\"fl-inline\">\\hat{\\boldsymbol\\theta}=-\\hat{\\mathbf z}</span>, so the field is <span class=\"fl-inline\">-kp\\hat{\\mathbf z}/r^3</span>, even though the potential is zero there.</p><p><b>(d)</b> Along the positive axis beyond both sources, subtract the two exact reciprocal distances.</p><span class=\"fl-display\">\\phi_{\\rm exact}=\\frac{kp}{r^2-d^2/4}</span><span class=\"fl-display\">=\\frac{kp}{r^2}\\left[1+\\frac{d^2}{4r^2}+O((d/r)^4)\\right].</span><p>The first omitted potential term is proportional to <span class=\"fl-inline\">r^{-4}</span> on this axis. The fractional error scales as <span class=\"fl-inline\">(d/r)^2</span>. Even powers of the source displacement cancel in the difference of the two shifted source functions.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Orient the moment, place both sources and add their signed potentials.</li><li><b>(b)</b> Expand both distances, cancel the monopole and identify the projection.</li><li><b>(c)</b> Differentiate radially, differentiate angularly and compare the field vectors.</li><li><b>(d)</b> Simplify the exact axial expression, expand one more term and identify the relative error.</li></ul><p><b>Alternative approach.</b> Use the directional derivative <span class=\"fl-inline\">-\\mathbf p\\cdot\\nabla(k/r)</span> for the leading potential and verify the next correction by expanding the exact axial fraction.</p><p><b>Common errors.</b> An expansion for a centered opposite pair has no quadrupole term. Setting the equatorial potential to zero before taking the transverse derivative loses the field.</p>"
 },
 "FRQ-04": {
  "page": 34,
  "why": "<p><b>(a)</b> Mark the midpoint, axis and equatorial plane with a known separation <span class=\"fl-inline\">d</span>. Keep <span class=\"fl-inline\">q</span> and <span class=\"fl-inline\">d</span> fixed during a radial scan. Measure the signed axial potential relative to a common remote reference. Record field components separately on the axis and equator at matching radii.</p><p><b>(b)</b> Plot <span class=\"fl-inline\">\\phi_{\\rm axis}</span> in volts against <span class=\"fl-inline\">1/r^2</span> in <span class=\"fl-inline\">\\mathrm{m^{-2}}</span> on the positive axis. Its leading slope is <span class=\"fl-inline\">kp</span> with zero intercept. Plot <span class=\"fl-inline\">E_z</span> in <span class=\"fl-inline\">\\mathrm{V/m}</span> against <span class=\"fl-inline\">1/r^3</span> in <span class=\"fl-inline\">\\mathrm{m^{-3}}</span>. The axial slope is <span class=\"fl-inline\">2kp</span> and the equatorial slope is <span class=\"fl-inline\">-kp</span>, both with zero intercept in the ideal limit.</p><p><b>(c)</b> If the true distance is <span class=\"fl-inline\">r-\\Delta</span>, replacing it by <span class=\"fl-inline\">r</span> biases the potential by a relative amount about <span class=\"fl-inline\">2\\Delta/r</span>. Scan both ends of the axis to locate the midpoint. A charge mismatch adds a term <span class=\"fl-inline\">kQ/r</span> that decays more slowly than a dipole. Check for an even contribution by averaging opposite axial potential readings at equal radii.</p><p><b>(d)</b> Use the exact axial value <span class=\"fl-inline\">kp/(r^2-d^2/4)</span>. Divide the difference from the point approximation by that exact value.</p><span class=\"fl-display\">1-\\frac{kp/r^2}{\\phi_{\\rm exact}}=\\frac{d^2}{4r^2}.</span><p>Plot this dimensionless residual against <span class=\"fl-inline\">(d/r)^2</span>. It should have slope <span class=\"fl-inline\">1/4</span> and pass through zero. Doubling <span class=\"fl-inline\">r</span> quarters the fractional error. Use an independently measured <span class=\"fl-inline\">p=qd</span> and retain the measurement uncertainty.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Fix the midpoint, control charge and separation and compare equal-radius directions.</li><li><b>(b)</b> Label both plots, give the two axial slopes and predict the equatorial direction and slope.</li><li><b>(c)</b> Show the origin bias, identify the slower charge term and test opposite directions.</li><li><b>(d)</b> Normalize by the exact potential, derive the line and predict the doubled-radius result.</li></ul><p><b>Alternative approach.</b> Plot <span class=\"fl-inline\">r^2\\phi_{\\rm axis}/(kp)</span> against <span class=\"fl-inline\">(d/r)^2</span>. The intercept tends to one and the initial slope to one quarter.</p><p><b>Common errors.</b> A relative potential error on the equator is undefined because both the exact and approximated potentials vanish there. Use the axial potential or a nonzero field component.</p>"
 },
 "FRQ-05": {
  "page": 35,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">\\mathbf p=q\\mathbf d</span> with <span class=\"fl-inline\">\\mathbf d</span> directed from the negative charge to the positive one. In a uniform field the forces <span class=\"fl-inline\">\\pm q\\mathbf E</span> sum to zero. About the midpoint the two moments add.</p><span class=\"fl-display\">\\boldsymbol\\tau=\\frac{\\mathbf d}{2}\\times q\\mathbf E</span><span class=\"fl-display\">\\quad+\\left(-\\frac{\\mathbf d}{2}\\right)\\times(-q\\mathbf E)</span><span class=\"fl-display\">=\\mathbf p\\times\\mathbf E.</span><p><b>(b)</b> Positive angular displacement increases <span class=\"fl-inline\">\\theta</span>. The field torque tends to decrease it, so <span class=\"fl-inline\">\\tau_\\theta=-pE\\sin\\theta</span>. Since <span class=\"fl-inline\">\\tau_\\theta=-dU/d\\theta</span>,</p><span class=\"fl-display\">U(\\theta)=\\int_{\\pi/2}^{\\theta}pE\\sin u\\,du=-pE\\cos\\theta.</span><p><b>(c)</b> The first derivative vanishes at <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">\\pi</span>. The curvature <span class=\"fl-inline\">pE\\cos\\theta</span> is positive at zero and negative at <span class=\"fl-inline\">\\pi</span>. Alignment is stable, opposition unstable. A slow external turn with no losses requires <span class=\"fl-inline\">U(\\pi)-U(0)=2pE</span>.</p><p><b>(d)</b> With <span class=\"fl-inline\">\\mathbf p=p\\hat{\\mathbf x}</span> and a positive axial field <span class=\"fl-inline\">E_x(x)</span>, subtract the forces at the two ends.</p><span class=\"fl-display\">F_x=q[E_x(x+d/2)-E_x(x-d/2)]</span><span class=\"fl-display\">\\simeq p\\,\\frac{dE_x}{dx}.</span><p>If the field varies little over <span class=\"fl-inline\">d</span>, the dipole is pulled toward larger field magnitude while its leading torque remains zero. The gradient produces an imbalance of collinear forces.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Orient the moment, cancel the forces and add their moments.</li><li><b>(b)</b> Sign the torque, integrate the work and fix the reference.</li><li><b>(c)</b> Locate equilibria, classify curvature and calculate reversal work.</li><li><b>(d)</b> Subtract endpoint forces, expand to first order and distinguish force from torque.</li></ul><p><b>Alternative approach.</b> Expand the two charge potentials in the external field to obtain <span class=\"fl-inline\">U=-\\mathbf p\\cdot\\mathbf E</span>. Differentiating with respect to orientation and position gives the same results.</p><p><b>Common errors.</b> Equal and opposite forces applied at separate points need not have zero torque. Zero torque at <span class=\"fl-inline\">\\pi</span> does not imply stable alignment.</p>"
 },
 "FRQ-06": {
  "page": 36,
  "why": "<p><b>(a)</b> Place the dipole on a calibrated torsion suspension near the uniform center of the field. Mark the moment direction and measure <span class=\"fl-inline\">\\theta</span> from the field toward the dipole. Record the signed torque required to hold it still. Measure the unpowered suspension torque at the same orientations for subtraction.</p><p><b>(b)</b> The external torque cancels the field torque, so a plot of <span class=\"fl-inline\">\\tau_{\\rm hold}</span> in <span class=\"fl-inline\">\\mathrm{N\\,m}</span> against <span class=\"fl-inline\">\\sin\\theta</span> has slope <span class=\"fl-inline\">pE</span> and zero intercept.</p><span class=\"fl-display\">\\tau_{\\rm hold}=pE\\sin\\theta.</span><p>Doubling the field doubles the slope. Both <span class=\"fl-inline\">0</span> and <span class=\"fl-inline\">\\pi</span> still give zero torque. A small free displacement distinguishes stable alignment from unstable opposition.</p><p><b>(c)</b> A fixed offset adds the same torque at both zero settings. An angle error <span class=\"fl-inline\">\\delta</span> gives a residual <span class=\"fl-inline\">pE\\sin\\delta</span> at the nominal aligned setting and its negative at the opposite setting. The average of the two readings estimates the fixed offset. Repeat at a different field to check how the difference scales.</p><p><b>(d)</b> With the moment held along the positive axis the leading torque vanishes, but <span class=\"fl-inline\">F_x\\simeq p\\,\\partial_x E_x</span>. Reverse the gradient while holding the central field and orientation fixed. The force should reverse. Measure it with a separate support and check that the dipole is small relative to the field variation length.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Define the signed angle, calibrate holding torque and remove background.</li><li><b>(b)</b> Use the sine axis, predict the slope change and give the zero angles.</li><li><b>(c)</b> Give the offset signature, derive the angular signature and separate them.</li><li><b>(d)</b> Predict the force, distinguish the zero torque and specify a controlled gradient reversal.</li></ul><p><b>Alternative approach.</b> Plot the field torque inferred from initial angular acceleration against <span class=\"fl-inline\">\\sin\\theta</span>. The slope has the opposite sign to that of the holding torque.</p><p><b>Common errors.</b> Mixing the field torque with the external torque reverses the graph. Rotating the dipole while changing position can introduce a gradient dependence.</p>"
 },
 "FRQ-07": {
  "page": 36,
  "why": "<p><b>(a)</b> Choose an origin near the source and let <span class=\"fl-inline\">a</span> bound the charge positions. At an observation point <span class=\"fl-inline\">\\mathbf r</span> with <span class=\"fl-inline\">r\\gg a</span>, the expansion parameter is at most <span class=\"fl-inline\">a/r</span>. Use <span class=\"fl-inline\">\\phi(\\infty)=0</span> and <span class=\"fl-inline\">k=1/(4\\pi\\epsilon_0)</span>.</p><span class=\"fl-display\">\\phi(\\mathbf r)=k\\sum_i\\frac{q_i}{|\\mathbf r-\\mathbf r_i|}.</span><p><b>(b)</b> Factor <span class=\"fl-inline\">r</span> out of the distance and expand <span class=\"fl-inline\">(1+u)^{-1/2}=1-u/2+O(u^2)</span>. Here <span class=\"fl-inline\">u=-2\\hat{\\mathbf r}\\cdot\\mathbf r_i/r+r_i^2/r^2</span>. Thus</p><span class=\"fl-display\">\\frac1{|\\mathbf r-\\mathbf r_i|}=\\frac1r+\\frac{\\hat{\\mathbf r}\\cdot\\mathbf r_i}{r^2}</span><span class=\"fl-display\">\\quad+O(a^2/r^3).</span><p>Define <span class=\"fl-inline\">Q=\\sum_i q_i</span> and <span class=\"fl-inline\">\\mathbf p=\\sum_i q_i\\mathbf r_i</span>. Summation gives</p><span class=\"fl-display\">\\phi=k\\left(\\frac Qr+\\frac{\\mathbf p\\cdot\\hat{\\mathbf r}}{r^2}\\right)+O(r^{-3}).</span><p><b>(c)</b> Nonzero <span class=\"fl-inline\">Q</span> gives the leading <span class=\"fl-inline\">1/r</span> behavior. For a neutral distribution with nonzero dipole, the <span class=\"fl-inline\">1/r^2</span> term leads in directions with nonzero projection. If both moments vanish, a quadrupole term of order <span class=\"fl-inline\">1/r^3</span> can lead. Symmetry may remove that term too.</p><p><b>(d)</b> Each coordinate becomes <span class=\"fl-inline\">\\mathbf r_i'=\\mathbf r_i-\\mathbf b</span>. Hence</p><span class=\"fl-display\">\\mathbf p'=\\mathbf p-Q\\mathbf b.</span><p>Only for <span class=\"fl-inline\">Q=0</span> is the dipole moment invariant under every translation. The observation coordinate also shifts. The exact distance <span class=\"fl-inline\">|\\mathbf r'-\\mathbf r_i'|</span> is unchanged, so the physical potential is the same. A truncated expansion can differ at orders omitted.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Set a source scale, identify the expansion parameter and write the potential sum.</li><li><b>(b)</b> Expand the reciprocal distance, define both moments and assemble the potential.</li><li><b>(c)</b> Identify the charged limit, qualify the neutral limit by direction and discuss higher moments.</li><li><b>(d)</b> Shift coordinates, derive the moment change and verify unchanged physical separations.</li></ul><p><b>Alternative approach.</b> Taylor expand the point-charge Green function in the source position and keep the sign difference between source and observation derivatives.</p><p><b>Common errors.</b> Cancellation of a dipole projection on one ray does not establish a vanishing dipole vector. Compare several directions.</p>"
 },
 "FRQ-08": {
  "page": 37,
  "why": "<p><b>(a)</b> Record a set of fixed probe positions on several spheres with radii much greater than the source size. Include opposite directions along each chosen axis. Use a common voltage reference, subtract any measured background and keep charge signs and positions fixed.</p><p><b>(b)</b> For a unit vector <span class=\"fl-inline\">\\hat{\\mathbf n}</span> let <span class=\"fl-inline\">V_\\pm=\\phi(\\pm r\\hat{\\mathbf n})</span>. Define <span class=\"fl-inline\">S=(V_++V_-)/2</span> and <span class=\"fl-inline\">D=(V_+-V_-)/2</span>. At large <span class=\"fl-inline\">r</span>,</p><span class=\"fl-display\">S\\simeq\\frac{kQ}{r},\\qquad D\\simeq\\frac{k\\mathbf p\\cdot\\hat{\\mathbf n}}{r^2}.</span><p>Plot <span class=\"fl-inline\">S</span> in volts against <span class=\"fl-inline\">1/r</span>, and <span class=\"fl-inline\">D</span> in volts against <span class=\"fl-inline\">1/r^2</span>. With zero potential at infinity, the large-distance slopes approach <span class=\"fl-inline\">kQ</span> and <span class=\"fl-inline\">k\\mathbf p\\cdot\\hat{\\mathbf n}</span>. Three orthogonal projections determine the dipole vector.</p><p><b>(c)</b> A common offset shifts <span class=\"fl-inline\">S</span> and cancels in <span class=\"fl-inline\">D</span>. Check the reference with a source-off reading. With a net charge, sampling <span class=\"fl-inline\">V_+</span> at <span class=\"fl-inline\">r+\\Delta</span> and <span class=\"fl-inline\">V_-</span> at <span class=\"fl-inline\">r-\\Delta</span> leaks a term close to <span class=\"fl-inline\">-kQ\\Delta/r^2</span> into <span class=\"fl-inline\">D</span>. This has dipole scaling. Survey the paired radii independently.</p><p><b>(d)</b> Recompute all probe coordinates in the second frame. The fitted <span class=\"fl-inline\">Q</span> should agree. For the moment, <span class=\"fl-inline\">\\mathbf p'-\\mathbf p=-Q\\mathbf b</span>, which vanishes for a neutral source. Increase the minimum fitting radius and check whether deviations shrink as neglected higher moments become smaller.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Use distant radii, pair opposite directions and fix the reference.</li><li><b>(b)</b> Separate the half-sum, separate the half-difference and give labeled axes with slopes.</li><li><b>(c)</b> Diagnose the offset, compute charge leakage and propose calibration checks.</li><li><b>(d)</b> Transform observation coordinates, compare total charge and predict both moment cases.</li></ul><p><b>Alternative approach.</b> Compare <span class=\"fl-inline\">rS</span> and <span class=\"fl-inline\">r^2D</span> with their large-radius plateaus. Repeat the fits in independent directions to test the reconstructed vector.</p><p><b>Common errors.</b> Measuring at the same coordinate labels after changing origin samples different physical points. A constant distance mismatch can imitate a genuine dipole.</p>"
 },
 "FRQ-09": {
  "page": 38,
  "why": "<p><b>(a)</b> The metal is equipotential and its interior field vanishes. A thin pillbox across a smooth surface gives <span class=\"fl-inline\">E_{\\rm out,n}-E_{\\rm in,n}=\\sigma/\\epsilon_0</span> for the normal pointing into the vacuum. Since <span class=\"fl-inline\">E_{\\rm out,n}=-\\partial_n\\phi</span>,</p><span class=\"fl-display\">\\sigma=-\\epsilon_0\\left.\\frac{\\partial\\phi}{\\partial n}\\right|_{\\rm out}.</span><p><b>(b)</b> The forward slope is <span class=\"fl-inline\">(11.82-12.00)/0.001=-180\\,\\mathrm{V/m}</span>. Therefore <span class=\"fl-inline\">\\sigma\\simeq180\\epsilon_0\\,\\mathrm{V/m}\\simeq1.59\\times10^{-9}\\,\\mathrm{C/m^2}</span>. The positive sign follows from the outward fall in voltage.</p><p><b>(c)</b> Write <span class=\"fl-inline\">V_j=\\phi(jh)</span>. The Taylor series begins <span class=\"fl-inline\">V_j=V_0+jhV'_0+(jh)^2V''_0/2+O(h^3)</span>. Multiply the <span class=\"fl-inline\">j=1</span> difference by four and subtract the <span class=\"fl-inline\">j=2</span> difference to cancel the curvature.</p><span class=\"fl-display\">V'_0=\\frac{-3V_0+4V_1-V_2}{2h}+O(h^2).</span><p>The estimate is <span class=\"fl-inline\">-200\\,\\mathrm{V/m}</span>, giving <span class=\"fl-inline\">\\sigma\\simeq1.77\\times10^{-9}\\,\\mathrm{C/m^2}</span> for <span class=\"fl-inline\">\\epsilon_0\\simeq8.85\\times10^{-12}\\,\\mathrm{F/m}</span>.</p><p><b>(d)</b> The steepest outward decrease gives the largest positive density. Sum <span class=\"fl-inline\">\\sigma_j A_j</span> over the surface and compare with the known conductor charge or with <span class=\"fl-inline\">\\epsilon_0</span> times the flux on a separate enclosing surface containing no other charges. Refine the normal steps and surface patches near high curvature.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Orient the normal, use zero interior field and derive the derivative sign.</li><li><b>(b)</b> Convert the spacing, estimate the slope and give a signed density with units.</li><li><b>(c)</b> Expand the readings, cancel the second derivative and evaluate the corrected density.</li><li><b>(d)</b> Locate high density, sum the surface charge and give an independent refinement test.</li></ul><p><b>Alternative approach.</b> Fit the unique quadratic through the three data values and take its slope at the surface. The result is the same one-sided formula.</p><p><b>Common errors.</b> A centered stencil straddling the metal would mix the zero interior derivative with the exterior one. Use samples on the vacuum side.</p>"
 },
 "FRQ-10": {
  "page": 38,
  "why": "<p><b>(a)</b> Start with a conductor of independently known net charge <span class=\"fl-inline\">Q</span>. Select patches near a high-curvature tip and on a flatter part, defining the normals from the geometry. Solve on a sequence of meshes with step <span class=\"fl-inline\">h,h/2,h/4</span> while holding the geometry, charge and far boundary fixed.</p><p><b>(b)</b> Plot <span class=\"fl-inline\">\\sigma_h</span> in <span class=\"fl-inline\">\\mathrm{C/m^2}</span> against <span class=\"fl-inline\">h^2</span> in <span class=\"fl-inline\">\\mathrm{m^2}</span>. For <span class=\"fl-inline\">\\sigma_h=\\sigma+Ch^2</span> the intercept is the limiting density. Subtract the two spacings after multiplying the finer result by four.</p><span class=\"fl-display\">\\sigma\\simeq\\frac{4\\sigma_{h/2}-\\sigma_h}{3}.</span><p>The difference between successive estimates should shrink by a factor of four on the next halving, provided other errors are negligible.</p><p><b>(c)</b> Reversing a normal in the field projection flips the estimated sign. Check the orientation on a positively charged sphere. A footprint comparable with the tip radius can smear a maximum. Shrink both normal spacing and surface patches until the peak height and location stabilize.</p><p><b>(d)</b> Form <span class=\"fl-inline\">Q_h=\\sum_i\\sigma_i A_i</span>. On a separate closed surface in vacuum enclosing only this conductor, compute</p><span class=\"fl-display\">Q_{\\rm flux}=\\epsilon_0\\oint\\mathbf E\\cdot d\\mathbf a.</span><p>Compare both estimates with <span class=\"fl-inline\">Q</span>. Local errors can cancel in the sum, so also check the tip and flat-area convergence separately. An outer-boundary truncation error can persist even when the local grid has been refined.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Fix physical data, choose regions of contrasting curvature and define a mesh sequence.</li><li><b>(b)</b> Plot against squared step, derive the extrapolation and predict the difference ratio.</li><li><b>(c)</b> Diagnose the sign error, diagnose a smeared tip and check both.</li><li><b>(d)</b> Integrate with area weights, compare a separate flux and explain local cancellation.</li></ul><p><b>Alternative approach.</b> Test the algorithm on a sphere at a prescribed potential, where the exact surface density is uniform, before comparing curved patches of the unknown geometry.</p><p><b>Common errors.</b> A small integrated error can coexist with a poorly resolved peak. The factor-of-four test applies only when the leading quadratic error dominates.</p>"
 },
 "FRQ-11": {
  "page": 39,
  "why": "<p><b>(a)</b> Let <span class=\"fl-inline\">D</span> be the vacuum outside the prescribed conductors. It contains the real charge <span class=\"fl-inline\">q</span> at <span class=\"fl-inline\">\\mathbf r_0</span>. The physical potential has the Coulomb singularity there, is harmonic elsewhere in <span class=\"fl-inline\">D</span>, matches the prescribed conductor voltages and tends to the chosen reference at infinity.</p><p><b>(b)</b> Put each image singularity strictly outside <span class=\"fl-inline\">D</span>. Match the position and strength of the one real source. The real-source terms in <span class=\"fl-inline\">\\phi_{\\rm trial}-\\phi_{\\rm phys}</span> cancel exactly. The remaining difference <span class=\"fl-inline\">w</span> extends smoothly through the real source position, so <span class=\"fl-inline\">\\nabla^2 w=0</span> in the entire exterior.</p><p><b>(c)</b> Verify the trial potential at every boundary point and at infinity. Then <span class=\"fl-inline\">w=0</span> on each conductor and <span class=\"fl-inline\">w\\to0</span> at large distance. Truncate the exterior with a large sphere. The maximum principle applied to <span class=\"fl-inline\">w</span> and <span class=\"fl-inline\">-w</span> bounds <span class=\"fl-inline\">|w|</span> by its largest value on that sphere. As the sphere expands this bound tends to zero, proving</p><span class=\"fl-display\">\\phi_{\\rm trial}=\\phi_{\\rm phys}\\quad\\text{in }D.</span><p>Their exterior gradients agree away from the real source.</p><p><b>(d)</b> At an image position the continued expression can diverge even though the metal has constant physical potential. That position is outside the proof domain. Putting an uncanceled fictitious source in <span class=\"fl-inline\">D</span> changes the source equation there. Matching wall values would no longer establish the desired solution.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Define the domain, specify the real singularity and state all boundary data.</li><li><b>(b)</b> Locate images outside, cancel the real singularity and obtain a harmonic difference.</li><li><b>(c)</b> Establish zero boundary values, apply uniqueness with the far condition and infer field equality.</li><li><b>(d)</b> Explain continuation into metal, identify a false singularity and explain the effect of an interior image.</li></ul><p><b>Alternative approach.</b> For a bounded cavity with fixed wall potential one can instead integrate the squared gradient of the harmonic difference and obtain zero from the boundary term.</p><p><b>Common errors.</b> Verifying one surface point gives no guarantee about the remaining wall. Agreement of exterior fields does not make image charges physical particles.</p>"
 },
 "FRQ-12": {
  "page": 40,
  "why": "<p><b>(a)</b> Hold the electrode voltages and real-source position fixed. Measure potentials on several exterior paths with a common reference. Use a separate set of surface coordinates to evaluate the proposed potential, especially near the source and where the geometry curves sharply. Keep some locations out of any parameter fit.</p><p><b>(b)</b> Plot <span class=\"fl-inline\">R(s)=\\phi_{\\rm trial}(\\mathbf r_s)-V_{\\rm wall}</span> in volts against surface position <span class=\"fl-inline\">s</span> along multiple cuts. For the grounded wall <span class=\"fl-inline\">V_{\\rm wall}=0</span> and every cut should lie on zero. Plot the exterior difference <span class=\"fl-inline\">\\phi_{\\rm trial}-\\phi_{\\rm measured}</span> in volts versus distance. It should stay within uncertainty and approach zero for a common far reference.</p><p><b>(c)</b> A reference error translates all measured voltages by the same constant while leaving measured voltage differences intact. Calibrate against ground. Moving an image changes distances to different wall points unequally, usually producing a position-dependent residual. Compare values on opposite sides and near the closest approach.</p><p><b>(d)</b> The singular continuation in the metal has no physical interpretation there. Check the actual metal for constant potential. Finite samples can disprove a candidate or support it within resolution. Exact equality follows only after verifying the real sources, absence of extra exterior singularities, the entire boundary and the far condition, then invoking uniqueness.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Control sources, choose independent exterior points and sample the whole boundary geometry.</li><li><b>(b)</b> Define and label a wall residual, predict its null and test the far reference.</li><li><b>(c)</b> Predict a constant bias, predict a spatial bias and give discriminating checks.</li><li><b>(d)</b> Exclude the image location, distinguish data from proof and state the uniqueness conditions.</li></ul><p><b>Alternative approach.</b> Differentiate the exterior trial function and compare with separately measured field components. This removes a constant potential offset while remaining sensitive to misplaced images.</p><p><b>Common errors.</b> Sampling only a symmetry axis can miss large errors elsewhere. The image expression must never be used as a model of a singular physical charge inside the metal.</p>"
 },
 "FRQ-13": {
  "page": 41,
  "why": "<p><b>(a)</b> Work above <span class=\"fl-inline\">z=0</span> and let <span class=\"fl-inline\">s</span> denote radial distance from the source axis. Reflect the real charge through the plane and reverse its sign. The candidate is</p><span class=\"fl-display\">r_\\mp=\\sqrt{s^2+(z\\mp a)^2},\\qquad</span><span class=\"fl-display\">\\phi(s,z)=kq\\left(\\frac1{r_-}-\\frac1{r_+}\\right).</span><p>The two distances coincide on the plane, so the potential is zero there. The image lies outside <span class=\"fl-inline\">z&gt;0</span> and the potential tends to zero at infinity. Uniqueness gives the physical potential above the plane.</p><p><b>(b)</b> Exclude the real particle's own field. The image lies at distance <span class=\"fl-inline\">2a</span> directly below it and has charge <span class=\"fl-inline\">-q</span>. Coulomb's force in the upper half-space gives</p><span class=\"fl-display\">F_z=-\\frac{kq^2}{(2a)^2}=-\\frac{q^2}{16\\pi\\epsilon_0a^2}.</span><p>Both signs of the real charge lead to attraction.</p><p><b>(c)</b> With outward normal <span class=\"fl-inline\">+\\hat{\\mathbf z}</span>, the derivatives of the two terms add at <span class=\"fl-inline\">z=0^+</span>. Therefore</p><span class=\"fl-display\">\\sigma(s)=-\\epsilon_0\\partial_z\\phi(s,0^+)</span><span class=\"fl-display\">=-\\frac{qa}{2\\pi(s^2+a^2)^{3/2}}.</span><p>Sum the charge on circular rings. The substitution <span class=\"fl-inline\">u=s^2+a^2</span> gives</p><span class=\"fl-display\">Q_{\\rm ind}=-qa\\int_0^\\infty\\frac{s\\,ds}{(s^2+a^2)^{3/2}}</span><span class=\"fl-display\">=-qa\\left[-\\frac1{\\sqrt{s^2+a^2}}\\right]_0^\\infty=-q.</span><p><b>(d)</b> An isolated neutral conductor must have zero total induced charge. Opposite charge near the source is balanced elsewhere, including the far face. Its equipotential value is unknown, edges matter and the single plane image no longer supplies the exact solution.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Place the opposite image, write the potential and verify all boundary conditions.</li><li><b>(b)</b> Remove self-force, use separation <span class=\"fl-inline\">2a</span> and find the attractive force.</li><li><b>(c)</b> Derive the density, integrate with the ring area and obtain the net charge.</li><li><b>(d)</b> State neutrality, account for compensating charge and revise the boundary conditions.</li></ul><p><b>Alternative approach.</b> Integrate electric stress over the grounded surface to check the attraction. A hemispherical flux argument provides a separate check of the total induced charge.</p><p><b>Common errors.</b> The distance to the plane is only half the separation used for force. The fictitious charge does not contribute an additional physical force beyond the induced field.</p>"
 },
 "FRQ-14": {
  "page": 41,
  "why": "<p><b>(a)</b> Calibrate the source-center height <span class=\"fl-inline\">a</span> from the metal face. Hold its charge magnitude fixed and measure the change in vertical support force when the charge is applied. Subtract the zero-charge baseline and convert support force to force on the charge. Work far from the edges of a large grounded plate.</p><p><b>(b)</b> Plot <span class=\"fl-inline\">F_z</span> in newtons against <span class=\"fl-inline\">1/a^2</span> in <span class=\"fl-inline\">\\mathrm{m^{-2}}</span>. The ideal intercept is zero and the slope is <span class=\"fl-inline\">-q^2/(16\\pi\\epsilon_0)</span>. The force stays negative under <span class=\"fl-inline\">q\\to-q</span>. Doubling <span class=\"fl-inline\">a</span> reduces the magnitude to a quarter.</p><p><b>(c)</b> With true height <span class=\"fl-inline\">a+\\delta</span>, the ratio to the modeled force is <span class=\"fl-inline\">(1+\\delta/a)^{-2}</span>. The fractional bias is largest at small <span class=\"fl-inline\">a</span>. A fixed background field produces an additional <span class=\"fl-inline\">qE_z</span> odd in charge. The half-sum of opposite-charge forces keeps the image term while the half-difference selects the background force.</p><p><b>(d)</b> On a finite isolated initially neutral plate the surface charge sums to zero. Measure or model both faces to find the compensating charge. Compare force curves at fixed <span class=\"fl-inline\">a</span> as the lateral dimensions increase. Far from edges and with the charge size small compared with <span class=\"fl-inline\">a</span>, the local response should approach the plane prediction. The total induced charge still obeys the isolation constraint.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Measure center height, control size and charge and subtract the force baseline.</li><li><b>(b)</b> Label the linear plot, give slope and intercept and predict charge reversal.</li><li><b>(c)</b> Derive the height bias, identify the charge-odd force and isolate it by reversal.</li><li><b>(d)</b> State the isolated total, locate compensation and test the large-plate limit.</li></ul><p><b>Alternative approach.</b> Plot <span class=\"fl-inline\">a^2F_z</span> versus <span class=\"fl-inline\">a</span> and compare with the expected constant. Deviations at small gaps can reveal the finite size of the probe.</p><p><b>Common errors.</b> A mechanical support reads the force needed to hold the source. Include the sign change when inferring the electric force acting on it.</p>"
 },
 "FRQ-15": {
  "page": 42,
  "why": "<p><b>(a)</b> Put the real charge on the positive <span class=\"fl-inline\">z</span> axis and seek an image at <span class=\"fl-inline\">b&lt;R</span> on the same axis. For a point on the sphere at polar angle <span class=\"fl-inline\">\\theta</span>, the squared distances to the real and image charges are</p><span class=\"fl-display\">d^2=R^2+a^2-2Ra\\cos\\theta,\\qquad</span><span class=\"fl-display\">d'^2=R^2+b^2-2Rb\\cos\\theta.</span><p>To cancel at all angles with one fixed image charge, require <span class=\"fl-inline\">d'=\\alpha d</span> with constant <span class=\"fl-inline\">\\alpha&gt;0</span>.</p><p><b>(b)</b> Matching the cosine and constant terms gives <span class=\"fl-inline\">b=\\alpha^2a</span> and <span class=\"fl-inline\">R^2+b^2=\\alpha^2(R^2+a^2)</span>. Elimination of <span class=\"fl-inline\">\\alpha</span> gives</p><span class=\"fl-display\">(a-b)(R^2-ab)=0.</span><p>Reject <span class=\"fl-inline\">b=a</span> because it lies at the real source. Thus <span class=\"fl-inline\">b=R^2/a</span> and <span class=\"fl-inline\">\\alpha=R/a</span>. The condition <span class=\"fl-inline\">q/d+q'/d'=0</span> fixes <span class=\"fl-inline\">q'=-qR/a</span>. The potential vanishes at infinity, so uniqueness validates the exterior solution.</p><p><b>(c)</b> Take outward along the source axis as positive. The source feels only the field of the image.</p><span class=\"fl-display\">F_z=\\frac{kqq'}{(a-b)^2}</span><span class=\"fl-display\">=-\\frac{kq^2Ra}{(a^2-R^2)^2}.</span><p>For <span class=\"fl-inline\">g=a-R\\ll R</span>, <span class=\"fl-inline\">a^2-R^2\\simeq2Rg</span>. This gives <span class=\"fl-inline\">F_z\\simeq-kq^2/(4g^2)</span>, the attractive plane limit.</p><p><b>(d)</b> Add a central image <span class=\"fl-inline\">q_0=+qR/a</span> so the interior images sum to zero, matching the conductor charge. It adds <span class=\"fl-inline\">kq_0/R=kq/a</span> at every surface point. The sphere is now equipotential at that value instead of being grounded.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Specify the axis, write both distances and require a constant ratio.</li><li><b>(b)</b> Match coefficients, reject the exterior root and fix the image strength.</li><li><b>(c)</b> Compute the image separation, obtain the signed force and check the small gap.</li><li><b>(d)</b> Enforce zero total, place the central charge and give the new constant surface value.</li></ul><p><b>Alternative approach.</b> Verify the inversion distance by direct substitution, then integrate the exterior flux just around the sphere to relate the sum of image charges to the physical conductor charge.</p><p><b>Common errors.</b> The image is inside the sphere. The real charge is outside. Using the gap <span class=\"fl-inline\">a-R</span> as the image separation overestimates the attraction.</p>"
 },
 "FRQ-16": {
  "page": 43,
  "why": "<p><b>(a)</b> Hold <span class=\"fl-inline\">q</span> and <span class=\"fl-inline\">R</span> fixed. Measure the source-center distance <span class=\"fl-inline\">a</span> independently from the sphere-center position. For the same choices of <span class=\"fl-inline\">a</span>, record the signed force first with a grounded sphere and then with a neutral isolated sphere. Restore the stated electrical condition at every point and monitor the surface potential without drawing appreciable charge.</p><p><b>(b)</b> Let positive force mean repulsion and define <span class=\"fl-inline\">X=Ra/(a^2-R^2)^2</span> in <span class=\"fl-inline\">\\mathrm{m^{-2}}</span>. Plot <span class=\"fl-inline\">F_g</span> in newtons versus <span class=\"fl-inline\">X</span>. The line has slope <span class=\"fl-inline\">-kq^2</span> and passes through zero. For small gap <span class=\"fl-inline\">g=a-R</span>, <span class=\"fl-inline\">F_g</span> approaches <span class=\"fl-inline\">-kq^2/(4g^2)</span>.</p><p><b>(c)</b> A distance offset has a large fractional effect for small gaps. Calibrate the physical center independently of the force curve. A fixed excess sphere charge <span class=\"fl-inline\">Q</span> adds <span class=\"fl-inline\">kqQ/a^2</span> to the ideal isolated force. That part reverses with <span class=\"fl-inline\">q</span> while the ideal induced force is even in <span class=\"fl-inline\">q</span>. Compare matched runs with opposite source signs.</p><p><b>(d)</b> The isolating correction is the central image <span class=\"fl-inline\">qR/a</span>. Its repulsion changes the force by</p><span class=\"fl-display\">F_{\\rm iso}-F_g=\\frac{kq^2R}{a^3}.</span><p>At <span class=\"fl-inline\">a\\gg R</span>, the grounded attraction begins with <span class=\"fl-inline\">-kq^2R/a^3</span>. Expanding <span class=\"fl-inline\">(1-R^2/a^2)^{-2}</span> shows that the central term cancels this leading contribution. The remaining attraction is approximately <span class=\"fl-inline\">-2kq^2R^3/a^5</span>.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Set a force sign, control distances and restore both sphere conditions.</li><li><b>(b)</b> Give the horizontal variable, predict the slope and intercept and test the plane limit.</li><li><b>(c)</b> Explain the distance bias, identify a charge-odd contribution and design reversal tests.</li><li><b>(d)</b> Derive the central repulsion, cancel the leading power and recover the residual attraction.</li></ul><p><b>Alternative approach.</b> A plot of <span class=\"fl-inline\">a^3(F_{\\rm iso}-F_g)</span> against <span class=\"fl-inline\">a</span> should be constant at <span class=\"fl-inline\">kq^2R</span>. Compare it with the directly measured surface potential of the isolated sphere.</p><p><b>Common errors.</b> Disconnecting a grounded sphere while the source is already nearby can leave charge on it. Prepare neutrality independently for the isolated run.</p>"
 },
 "FRQ-17": {
  "page": 43,
  "why": "<p><b>(a)</b> Take <span class=\"fl-inline\">\\sigma=Q/A</span> with <span class=\"fl-inline\">Q&gt;0</span>. Each sheet produces a field of magnitude <span class=\"fl-inline\">\\sigma/(2\\epsilon_0)</span>. In the gap the two fields point from the positive plate to the negative plate and add. Outside they cancel in the infinite-sheet approximation.</p><span class=\"fl-display\">E=\\frac{Q}{\\epsilon_0 A},\\qquad V=Ed.</span><p><b>(b)</b> Divide the charge by the potential difference to obtain <span class=\"fl-inline\">C=\\epsilon_0 A/d</span>. Charging at fixed geometry requires voltage <span class=\"fl-inline\">q/C</span> at intermediate charge <span class=\"fl-inline\">q</span>. Thus the stored energy is</p><span class=\"fl-display\">U_0=\\int_0^Q\\frac{q}{C}\\,dq=\\frac{Q^2}{2C}=\\frac12CV^2.</span><p><b>(c)</b> Doubling <span class=\"fl-inline\">d</span> halves <span class=\"fl-inline\">C</span>. With fixed <span class=\"fl-inline\">Q</span>, the voltage doubles and the final energy is <span class=\"fl-inline\">2U_0</span>. There is no electrical work at the terminals, so the external agent does positive work <span class=\"fl-inline\">U_0</span> against the attraction.</p><p><b>(d)</b> At fixed voltage the charge decreases to <span class=\"fl-inline\">Q/2</span> and the field energy falls to <span class=\"fl-inline\">U_0/2</span>. Let <span class=\"fl-inline\">W_s</span> count work by the source on the capacitor.</p><span class=\"fl-display\">W_s=V\\Delta Q=-VQ/2=-U_0.</span><span class=\"fl-display\">W_{\\rm ext}=\\Delta U-W_s=U_0/2.</span><p>The source receives <span class=\"fl-inline\">U_0</span>. Half comes from the field and half from the external work. The attractive force persists in both experiments.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Add the gap fields, cancel the exterior and compute the voltage.</li><li><b>(b)</b> Derive capacitance, integrate the charging work and express the energy.</li><li><b>(c)</b> Hold charge fixed, compute voltage and energy and infer external work.</li><li><b>(d)</b> Find the new charge and energy, include source work and obtain mechanical work.</li></ul><p><b>Alternative approach.</b> Integrate the attractive pressure over the plate area and then through the motion. At fixed voltage the force magnitude falls as the inverse square of the gap.</p><p><b>Common errors.</b> Differentiating field energy alone at fixed voltage misses work at the terminals. Set the sign of source work before solving for mechanical work.</p>"
 },
 "FRQ-18": {
  "page": 44,
  "why": "<p><b>(a)</b> Use parallel plates of fixed overlap. Measure the gap independently and vary it over distances small compared with each plate dimension. Find <span class=\"fl-inline\">C</span> from the slope of a small charge versus voltage sweep at each fixed gap. Measure any parallel wiring capacitance separately.</p><p><b>(b)</b> For ideal plates a plot of <span class=\"fl-inline\">1/C</span> in <span class=\"fl-inline\">\\mathrm{F^{-1}}</span> against <span class=\"fl-inline\">d</span> in meters has slope <span class=\"fl-inline\">1/(\\epsilon_0 A)</span> and zero intercept. With a constant parallel contribution <span class=\"fl-inline\">C_s</span>,</p><span class=\"fl-display\">C_{\\rm measured}=\\epsilon_0A(1/d)+C_s.</span><p>Plotting the measured capacitance against <span class=\"fl-inline\">1/d</span> gives intercept <span class=\"fl-inline\">C_s</span>. Remove this contribution before comparing isolated plate energies.</p><p><b>(c)</b> If the true gap is <span class=\"fl-inline\">d+\\delta</span>, the corrected inverse capacitance has a constant vertical offset <span class=\"fl-inline\">\\delta/(\\epsilon_0A)</span>. Check several positions with a mechanical gauge. Fringing tends to grow in relative importance for larger gaps. Compare different plate widths at the same gap or use a guard electrode to assess edge effects.</p><p><b>(d)</b> Let <span class=\"fl-inline\">U_0</span> be the initial field energy. Integrate the external pulling force against separation. The ideal fixed-charge run gives <span class=\"fl-inline\">W_{\\rm ext}=U_0</span>. For the fixed-voltage run,</p><span class=\"fl-display\">W_{\\rm ext}=\\int_d^{2d}\\frac{\\epsilon_0 A V^2}{2s^2}\\,ds</span><span class=\"fl-display\">=\\frac{\\epsilon_0 A V^2}{4d}=\\frac{U_0}{2}.</span><p>Integrate <span class=\"fl-inline\">VI</span> over time with <span class=\"fl-inline\">I</span> positive into the positive plate. The result is <span class=\"fl-inline\">-U_0</span> for fixed voltage, confirming that energy returns to the source. Check isolation by monitoring charge leakage in the disconnected run.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Control overlap and alignment, measure the gap and infer capacitance at fixed geometry.</li><li><b>(b)</b> Give the inverse plot, obtain its slope and isolate the parallel offset.</li><li><b>(c)</b> Diagnose a gap offset, describe fringing and give independent checks.</li><li><b>(d)</b> Predict fixed-charge work, integrate fixed-voltage work and measure signed terminal energy.</li></ul><p><b>Alternative approach.</b> A force scan can test the separate predictions directly. The magnitude is constant at fixed charge and proportional to <span class=\"fl-inline\">1/d^2</span> at fixed voltage.</p><p><b>Common errors.</b> Stray capacitance and a gap offset enter different plots. A meter connected during the isolated run may also change the intended charge constraint.</p>"
 },
 "FRQ-19": {
  "page": 45,
  "why": "<p><b>(a)</b> The voltage magnitude across a gap is the integral of the field component along a chosen path between electrodes. For a straight path of length <span class=\"fl-inline\">d</span>, <span class=\"fl-inline\">V/d</span> is its average. The field need not be uniform. Define the dimensionless enhancement <span class=\"fl-inline\">\\beta=E_{\\max}/(V/d)</span> using the electrostatic solution before appreciable gas conduction.</p><p><b>(b)</b> Take a carrier of charge magnitude <span class=\"fl-inline\">e</span> moving along the electric force over distance <span class=\"fl-inline\">\\ell</span>. If the field is nearly constant over that flight, the work is approximately</p><span class=\"fl-display\">\\Delta K\\sim eE_{\\max}\\ell=e\\beta\\frac{V}{d}\\ell.</span><p>Field times distance is voltage, so multiplication by charge gives energy. Actual flight lengths and directions vary. The expression gives an energy scale.</p><p><b>(c)</b> In the stipulated local-threshold model, solve <span class=\"fl-inline\">E_{\\max}=E_*</span> to find</p><span class=\"fl-display\">V_{\\rm on}=\\frac{E_*d}{\\beta}.</span><p>If rounding the tip halves the enhancement at unchanged <span class=\"fl-inline\">d</span> and <span class=\"fl-inline\">E_*</span>, the predicted onset voltage doubles. The model places the first local effect where the field is largest.</p><p><b>(d)</b> A large energy gain can permit an ionizing collision. Sustained multiplication also depends on the likelihood of such collisions, available path length and carrier losses. Compare at fixed gas composition, pressure, gap, surface condition and voltage waveform. Once space charge alters the field, the original insulating solution need no longer apply. This model alone supplies no equipment rating.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Interpret the voltage integral, define the peak and identify the enhancement.</li><li><b>(b)</b> Use field work, give the energy scale and state its flight assumptions.</li><li><b>(c)</b> Solve the threshold equation, compare the tips and locate the peak effect.</li><li><b>(d)</b> Distinguish ionization from sustained growth, list controls and identify feedback on the field.</li></ul><p><b>Alternative approach.</b> Compare the dimensionless ratios <span class=\"fl-inline\">eE_{\\max}\\ell/W</span> for a chosen excitation energy <span class=\"fl-inline\">W</span>. Interpret them as a comparison of scales rather than an exact threshold.</p><p><b>Common errors.</b> A field value in the metal would be zero in electrostatic equilibrium. The carrier energy estimate uses the field in the gas outside the surface.</p>"
 },
 "FRQ-20": {
  "page": 46,
  "why": "<p><b>(a)</b> Use the archived geometries to calculate the pre-discharge field maps for a common voltage normalization. Read the maximum field in the gas and independently compute <span class=\"fl-inline\">\\beta=dE_{\\max}/V</span>. Compare records with matched gap, gas state, surface condition, voltage waveform and definition of inception. Keep the measured onset values out of the field fit.</p><p><b>(b)</b> Plot <span class=\"fl-inline\">V_{\\rm on}</span> in volts against <span class=\"fl-inline\">d/\\beta</span> in meters. The trial prediction is a line through zero with slope <span class=\"fl-inline\">E_*</span> in <span class=\"fl-inline\">\\mathrm{V/m}</span>. For an almost uniform field <span class=\"fl-inline\">\\beta\\simeq1</span>, so <span class=\"fl-inline\">V_{\\rm on}/d</span> approaches <span class=\"fl-inline\">E_*</span>. Compare the spread of repeats with the departure from this line.</p><p><b>(c)</b> A coarse field map can smear a narrow peak and underestimate <span class=\"fl-inline\">\\beta</span>. It then places the point too far to the right and underestimates the inferred <span class=\"fl-inline\">\\beta V_{\\rm on}/d</span>. Compare refined maps of the same rounded geometry. Pressure changes the flight-length distribution, so sort records by pressure before attributing a shift to curvature.</p><p><b>(d)</b> A lower <span class=\"fl-inline\">\\beta</span> at fixed gap predicts a higher onset voltage with ratio</p><span class=\"fl-display\">\\frac{V_{\\rm round}}{V_{\\rm sharp}}=\\frac{\\beta_{\\rm sharp}}{\\beta_{\\rm round}}.</span><p>Systematic differences in inferred <span class=\"fl-inline\">E_*</span> beyond the repeat spread and geometric uncertainty would challenge the hypothesis. Equal peaks can accompany different lengths of strongly ionizing region. Local inception data alone do not determine whether a discharge will span the whole gap.</p>",
  "review": "<p><b>12 points.</b> Assign one point for each step in each part.</p><ul><li><b>(a)</b> Select matched records, compute an exterior peak and infer enhancement independently.</li><li><b>(b)</b> Label axes, obtain slope and intercept and give the uniform limit.</li><li><b>(c)</b> Predict the direction of peak bias, test resolution and account for pressure.</li><li><b>(d)</b> Calculate the voltage ratio, compare with uncertainty and discuss a missing physical scale.</li></ul><p><b>Alternative approach.</b> Plot <span class=\"fl-inline\">\\beta V_{\\rm on}/d</span> against curvature radius. A horizontal trend within the stated uncertainty supports a shared local scale over those records.</p><p><b>Common errors.</b> Fitting a separate enhancement to each measured onset guarantees apparent agreement. The field map must supply the enhancement independently.</p>"
 }
});
