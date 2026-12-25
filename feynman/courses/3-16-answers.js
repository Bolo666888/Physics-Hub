Feynman.add('3-16', 'answers', {
 "MCQ-01": {
  "answer": "B",
  "page": 3,
  "why": "<p>After removing the constant energy, expand the centered difference on a smooth wave,</p><span class=\"fl-display\">\\psi(x+b)-2\\psi(x)+\\psi(x-b)</span><span class=\"fl-display\">=b^2\\psi''+\\tfrac{b^4}{12}\\psi^{(4)}+\\cdots.</span><p>Multiplication by <span class=\"fl-inline\">-A</span> identifies <span class=\"fl-inline\">Ab^2=\\hbar^2/(2m)</span>. At fixed mass the leading error in the kinetic term is <span class=\"fl-inline\">-\\hbar^2b^2\\psi^{(4)}/(24m)</span>.</p>",
  "other": {
   "A": "<p>The kinetic coefficient has units of energy times length squared. This ratio has units of energy per length.</p>",
   "C": "<p>Symmetric hopping cancels first derivatives, leaving a term proportional to the square of the spacing.</p>",
   "D": "<p>A fixed hopping makes <span class=\"fl-inline\">Ab^2</span> tend to zero and removes the desired kinetic coefficient.</p>"
  }
 },
 "MCQ-02": {
  "answer": "D",
  "page": 3,
  "why": "<p>For a free Fourier mode the time factor is <span class=\"fl-inline\">e^{-i\\hbar k^2t/(2m)}</span>, which has unit magnitude. Under the formal substitution <span class=\"fl-inline\">t=-i\\tau</span> it becomes <span class=\"fl-inline\">e^{-\\hbar k^2\\tau/(2m)}</span>. The latter is a real diffusion factor that damps short wavelengths.</p>",
  "other": {
   "A": "<p>The quantum factor rotates a complex amplitude at fixed modulus, so mode weights are preserved.</p>",
   "B": "<p>Both equations have a second spatial derivative. Its coefficient in the time-evolution equation matters.</p>",
   "C": "<p>Relative phases evolve deterministically and can be detected through interference.</p>"
  }
 },
 "MCQ-03": {
  "answer": "C",
  "page": 3,
  "why": "<p>Put <span class=\"fl-inline\">\\rho=|\\psi|^2</span>. For a smooth density, integration over a small positive interval gives</p><span class=\"fl-display\">P=\\int_x^{x+h}\\rho(u)\\,du</span><span class=\"fl-display\">=\\rho(x)h+\\tfrac12\\rho'(x)h^2+O(h^3).</span><p>Thus <span class=\"fl-inline\">|\\psi(x)|^2 dx</span> is the first-order probability, with a slope correction for a finite bin.</p>",
  "other": {
   "A": "<p>This is probability per length. It must be integrated over the detector interval.</p>",
   "B": "<p>A complex amplitude times a width can be complex or negative, unlike a probability.</p>",
   "D": "<p>This scales as the square of the detector width and has an extra length dimension.</p>"
  }
 },
 "MCQ-04": {
  "answer": "C",
  "page": 4,
  "why": "<p>Disjoint position bins have probabilities that add. Summing and taking the continuum limit requires</p><span class=\"fl-display\">\\int_{-\\infty}^{\\infty}|\\psi(x)|^2\\,dx=1.</span><p>In three dimensions the same rule uses <span class=\"fl-inline\">d^3r=dx\\,dy\\,dz</span>. A narrow wave can have a large peak with the same integrated weight.</p>",
  "other": {
   "A": "<p>A normalized odd wavefunction can integrate to zero while its squared magnitude integrates to one.</p>",
   "B": "<p>The wavefunction carries units. Even a numerical upper bound in selected units would not fix the total weight.</p>",
   "D": "<p>Squaring a complex amplitude without conjugation would make the integral depend on a global phase.</p>"
  }
 },
 "MCQ-05": {
  "answer": "A",
  "page": 4,
  "why": "<p>A one-dimensional detector probability <span class=\"fl-inline\">|\\psi|^2dx</span> is dimensionless. Thus <span class=\"fl-inline\">[\\psi]^2=L^{-1}</span> and <span class=\"fl-inline\">[\\psi]=L^{-1/2}</span>. For <span class=\"fl-inline\">N</span> particles in three dimensions the normalization volume has units <span class=\"fl-inline\">L^{3N}</span>, so the joint amplitude has units <span class=\"fl-inline\">L^{-3N/2}</span>.</p>",
  "other": {
   "B": "<p>This is the dimension of the probability density <span class=\"fl-inline\">|\\psi|^2</span>.</p>",
   "C": "<p>A discrete site amplitude can be dimensionless. A continuum amplitude must compensate the length measure.</p>",
   "D": "<p>With this dimension the norm integral would have units of area.</p>"
  }
 },
 "MCQ-06": {
  "answer": "C",
  "page": 5,
  "why": "<p>Insert the position identity into <span class=\"fl-inline\">\\langle p|\\psi\\rangle</span>. The overlap <span class=\"fl-inline\">\\langle p|x\\rangle=e^{-ipx/\\hbar}</span> gives</p><span class=\"fl-display\">\\phi(p)=\\int e^{-ipx/\\hbar}\\psi(x)\\,dx.</span><p>Conversely, inserting momentum completeness into <span class=\"fl-inline\">\\langle x|\\psi\\rangle</span> gives the inverse</p><span class=\"fl-display\">\\psi(x)=\\int\\frac{dp}{2\\pi\\hbar}e^{ipx/\\hbar}\\phi(p).</span>",
  "other": {
   "A": "<p>Transforming the density erases the position-dependent phase that can shift the momentum distribution.</p>",
   "B": "<p>The positive sign belongs to <span class=\"fl-inline\">\\langle x|p\\rangle</span>. The requested projection uses its complex conjugate.</p>",
   "D": "<p>Here <span class=\"fl-inline\">p</span> labels the result. The completeness integral must run over <span class=\"fl-inline\">x</span>.</p>"
  }
 },
 "MCQ-07": {
  "answer": "C",
  "page": 5,
  "why": "<p>The identity <span class=\"fl-inline\">\\int |p\\rangle\\langle p|\\,dp/(2\\pi\\hbar)=I</span> gives</p><span class=\"fl-display\">dP=|\\phi(p)|^2\\frac{dp}{2\\pi\\hbar}.</span><p>The unscaled transform has units <span class=\"fl-inline\">L^{1/2}</span>, and <span class=\"fl-inline\">dp/\\hbar</span> has units <span class=\"fl-inline\">L^{-1}</span>. Rescaling to <span class=\"fl-inline\">\\tilde\\phi=\\phi/\\sqrt{2\\pi\\hbar}</span> gives units of inverse square root of momentum and <span class=\"fl-inline\">dP=|\\tilde\\phi|^2dp</span>.</p>",
  "other": {
   "A": "<p>This measure requires a prefactor in the transform itself, absent from the stated convention.</p>",
   "B": "<p>Probability uses the modulus squared of the amplitude to remove its arbitrary overall phase.</p>",
   "D": "<p>The bin is in momentum, so the integration variable is <span class=\"fl-inline\">p</span> and its measure must match that basis.</p>"
  }
 },
 "MCQ-08": {
  "answer": "B",
  "page": 5,
  "why": "<p>Put <span class=\"fl-inline\">u=x-x_0</span> in the Fourier transform. Then</p><span class=\"fl-display\">\\phi_{\\rm new}(p)=e^{-ipx_0/\\hbar}\\phi(p).</span><p>The modulus is unchanged. If the original and translated packets are coherently combined, their relative phase can give momentum fringes spaced by <span class=\"fl-inline\">2\\pi\\hbar/|x_0|</span>.</p>",
  "other": {
   "A": "<p>A shift in position gives a phase in momentum space. A position-dependent phase in real space can instead give a momentum shift.</p>",
   "C": "<p>Every momentum weight stays fixed, including those that determine the variance.</p>",
   "D": "<p>A translated packet alone has the same momentum peaks. A coherent superposition would be a different preparation.</p>"
  }
 },
 "MCQ-09": {
  "answer": "B",
  "page": 6,
  "why": "<p>Combining the added phase with the Fourier kernel gives <span class=\"fl-inline\">e^{-i(p-p_0)x/\\hbar}</span> and hence</p><span class=\"fl-display\">\\phi_{\\rm new}(p)=\\phi(p-p_0).</span><p>The position density is unchanged. Superposing the original and shifted-momentum waves in the same region can give position fringes spaced by <span class=\"fl-inline\">2\\pi\\hbar/|p_0|</span> for <span class=\"fl-inline\">p_0\\ne0</span>.</p>",
  "other": {
   "A": "<p>Multiplication by a unit-modulus phase leaves <span class=\"fl-inline\">|\\psi(x)|^2</span> fixed.</p>",
   "C": "<p>A peak originally at <span class=\"fl-inline\">p_c</span> occurs where <span class=\"fl-inline\">p-p_0=p_c</span>, which places it at <span class=\"fl-inline\">p_c+p_0</span>.</p>",
   "D": "<p>The width of a translated distribution is unchanged.</p>"
  }
 },
 "MCQ-10": {
  "answer": "C",
  "page": 6,
  "why": "<p>For <span class=\"fl-inline\">\\psi\\propto e^{-x^2/(4\\sigma^2)}</span> the density has variance <span class=\"fl-inline\">\\sigma^2</span>, and the transformed amplitude is proportional to <span class=\"fl-inline\">e^{-\\sigma^2p^2/\\hbar^2}</span>. Comparing its squared modulus with a Gaussian gives</p><span class=\"fl-display\">\\Delta p=\\frac{\\hbar}{2\\sigma},\\quad \\Delta x\\Delta p=\\frac\\hbar2.</span><p>A phase <span class=\"fl-inline\">e^{iax^2}</span> adds <span class=\"fl-inline\">4a^2\\hbar^2\\sigma^2</span> to the momentum variance while leaving position weights unchanged.</p>",
  "other": {
   "A": "<p>The extra factor of two can arise from reading a width off the amplitude before squaring it.</p>",
   "B": "<p>A packet with finite position width needs a nonzero spread of momentum components.</p>",
   "D": "<p>Fourier conventions move normalization factors between kernels and measures. They leave the physical standard deviations fixed.</p>"
  }
 },
 "MCQ-11": {
  "answer": "D",
  "page": 6,
  "why": "<p>A delta distribution is specified by its integral against a test function. One approximation of width <span class=\"fl-inline\">s</span> is</p><span class=\"fl-display\">g_s(x)=\\frac{e^{-(x-a)^2/(2s^2)}}{\\sqrt{2\\pi}s}.</span><p>Its total area is one. With <span class=\"fl-inline\">u=(x-a)/s</span>, the weighted average of <span class=\"fl-inline\">f(a+su)</span> tends to <span class=\"fl-inline\">f(a)</span> as <span class=\"fl-inline\">s\\to0^+</span>.</p>",
  "other": {
   "A": "<p>A derivative of the test function comes from a derivative of the delta, with a sign set by integration by parts.</p>",
   "B": "<p>A smooth function equal to one near <span class=\"fl-inline\">a</span> has a unit integral against this distribution.</p>",
   "C": "<p>The argument <span class=\"fl-inline\">x-a</span> vanishes at <span class=\"fl-inline\">a</span>. The reflected evaluation would require <span class=\"fl-inline\">x+a</span>.</p>"
  }
 },
 "MCQ-12": {
  "answer": "D",
  "page": 7,
  "why": "<p>Exact position kets are generalized basis states. Expanding a packet gives</p><span class=\"fl-display\">\\langle x'|\\psi\\rangle=\\int\\delta(x'-x)\\psi(x)\\,dx</span><span class=\"fl-display\">=\\psi(x').</span><p>Likewise, plane waves normalized to one in a finite periodic box have Kronecker overlaps. The continuum convention here uses <span class=\"fl-inline\">2\\pi\\hbar\\delta(p-p')</span> instead.</p>",
  "other": {
   "A": "<p>Evaluating a delta at zero is not a finite norm calculation. Ordinary unit normalization applies to suitable packets.</p>",
   "B": "<p>A packet's coefficients determine the probabilities and can vary strongly across position.</p>",
   "C": "<p>Basis normalization does not specify how a finite detector averages the density.</p>"
  }
 },
 "MCQ-13": {
  "answer": "B",
  "page": 7,
  "why": "<p>The identity <span class=\"fl-inline\">\\int\\delta(x)\\,dx=1</span> requires the delta to cancel the length measure. Equivalently, <span class=\"fl-inline\">\\delta(ax)=\\delta(x)/|a|</span> for nonzero real scale <span class=\"fl-inline\">a</span>. A momentum delta has units of inverse momentum because it is integrated against <span class=\"fl-inline\">dp</span>.</p>",
  "other": {
   "A": "<p>The integrated weight is dimensionless. The integrand must compensate the units of <span class=\"fl-inline\">dx</span>.</p>",
   "C": "<p>Multiplication by <span class=\"fl-inline\">dx</span> would then give area.</p>",
   "D": "<p>This is the dimension of a normalizable one-dimensional position wavefunction, whose squared modulus is the density.</p>"
  }
 },
 "MCQ-14": {
  "answer": "C",
  "page": 7,
  "why": "<p>The three independent deltas pick out <span class=\"fl-inline\">x',y',z'</span> successively in a volume integral. In spherical coordinates with <span class=\"fl-inline\">r'&gt;0</span>, the same distribution takes the form</p><span class=\"fl-display\">\\delta^{(3)}(\\mathbf r-\\mathbf r')=\\frac{\\delta(r-r')}{r^2}\\delta_\\Omega(\\Omega,\\Omega').</span><p>The angular delta has unit weight under <span class=\"fl-inline\">d\\Omega</span> and the radial denominator cancels the Jacobian <span class=\"fl-inline\">r^2</span>.</p>",
  "other": {
   "A": "<p>A sum constrains only one coordinate at a time and has units of inverse length instead of inverse volume.</p>",
   "B": "<p>This imposes a single plane constraint and leaves two independent coordinates free.</p>",
   "D": "<p>Fixing the radius alone leaves every direction on a sphere available.</p>"
  }
 },
 "MCQ-15": {
  "answer": "D",
  "page": 8,
  "why": "<p>A pair of positions requires three coordinates for each particle. The joint density <span class=\"fl-inline\">|\\psi(\\mathbf r_1,\\mathbf r_2)|^2</span> lives on this six-dimensional configuration space. Integrating out <span class=\"fl-inline\">\\mathbf r_2</span> gives a marginal for particle one. Fixing the second result and dividing the joint density by its nonzero marginal gives a conditional density.</p>",
  "other": {
   "A": "<p>The center of mass leaves the relative position undetermined.</p>",
   "B": "<p>The complex value assigned to a configuration does not double the number of independent input coordinates.</p>",
   "C": "<p>The separation is already determined by the difference of the two position vectors.</p>"
  }
 },
 "MCQ-16": {
  "answer": "D",
  "page": 8,
  "why": "<p>A product state gives a sampled amplitude array <span class=\"fl-inline\">M_{ij}=\\phi(x_i)\\chi(y_j)</span> with rank one. Any two rows must therefore obey</p><span class=\"fl-display\">M_{ij}M_{kl}-M_{il}M_{kj}=0</span><p>for every pair of columns. A single nonzero minor rules out a product. A finite sample that passes this test cannot by itself establish factorization everywhere.</p>",
  "other": {
   "A": "<p>Entangled states also have unit norm.</p>",
   "B": "<p>Separated regions can support correlated superpositions of different local wave packets.</p>",
   "C": "<p>A linear equation permits sums of product states, which need not be products themselves.</p>"
  }
 },
 "MCQ-17": {
  "answer": "B",
  "page": 9,
  "why": "<p>A local scalar potential acts by multiplication. In kernel notation,</p><span class=\"fl-display\">\\int V(x)\\delta(x-x')\\psi(x')\\,dx'</span><span class=\"fl-display\">=V(x)\\psi(x).</span><p>For a general Hermitian kernel <span class=\"fl-inline\">W(x,x')=W^*(x',x)</span>, which requires a real <span class=\"fl-inline\">V</span> in this local case.</p>",
  "other": {
   "A": "<p>Integration would sample the integral of the state over all positions.</p>",
   "C": "<p>Differentiating the kernel twice brings in a second derivative of the wavefunction.</p>",
   "D": "<p>This evaluates the packet at the reflected coordinate <span class=\"fl-inline\">-x</span>.</p>"
  }
 },
 "MCQ-18": {
  "answer": "A",
  "page": 9,
  "why": "<p>The plane wave <span class=\"fl-inline\">e^{ipx/\\hbar}</span> is returned with eigenvalue <span class=\"fl-inline\">p</span> by <span class=\"fl-inline\">-i\\hbar\\partial_x</span>. Squaring this momentum operator gives</p><span class=\"fl-display\">T=\\frac{(-i\\hbar\\partial_x)^2}{2m}=-\\frac{\\hbar^2}{2m}\\partial_x^2.</span><p>On <span class=\"fl-inline\">e^{ikx}</span> its eigenvalue is <span class=\"fl-inline\">\\hbar^2k^2/(2m)</span>, nonnegative for positive mass.</p>",
  "other": {
   "B": "<p>The second derivative of <span class=\"fl-inline\">e^{ikx}</span> supplies <span class=\"fl-inline\">-k^2</span>, so this option gives a negative kinetic energy.</p>",
   "C": "<p>This is the momentum operator and has momentum units.</p>",
   "D": "<p>This gives twice the kinetic energy on a plane wave.</p>"
  }
 },
 "MCQ-19": {
  "answer": "C",
  "page": 9,
  "why": "<p>For a separated wave <span class=\"fl-inline\">a(x)T(t)</span>, the time equation <span class=\"fl-inline\">i\\hbar\\dot T=ET</span> integrates to <span class=\"fl-inline\">T(t)=T(0)e^{-iEt/\\hbar}</span>. A single energy gives a fixed density. For two components a nonzero interference term beats at angular frequency <span class=\"fl-inline\">|E_2-E_1|/\\hbar</span>, the corresponding spectroscopic frequency scale.</p>",
  "other": {
   "A": "<p>A real exponential changes the norm for nonzero real energy.</p>",
   "B": "<p>This sign gives <span class=\"fl-inline\">-E</span> upon applying <span class=\"fl-inline\">i\\hbar\\partial_t</span>.</p>",
   "D": "<p>A cosine alone is a sum of opposite temporal frequencies and does not satisfy the first-order time equation at general <span class=\"fl-inline\">E</span>.</p>"
  }
 },
 "MCQ-20": {
  "answer": "B",
  "page": 10,
  "why": "<p>For <span class=\"fl-inline\">V&gt;E</span> the stationary equation is <span class=\"fl-inline\">a''=\\kappa^2a</span> with <span class=\"fl-inline\">\\kappa=\\sqrt{2m(V-E)}/\\hbar</span>. Thus</p><span class=\"fl-display\">a(x)=Ce^{\\kappa x}+De^{-\\kappa x}.</span><p>A right-hand exterior tail retains only the decaying term. A finite barrier can require both. For <span class=\"fl-inline\">E&gt;V</span> the coefficient of <span class=\"fl-inline\">a</span> reverses sign and oscillations result.</p>",
  "other": {
   "A": "<p>The curvature equation has a positive coefficient, so its characteristic exponents are real.</p>",
   "C": "<p>Finite forbidden regions can support a nonzero evanescent amplitude matched to neighboring waves.</p>",
   "D": "<p>Linear solutions occur at the threshold <span class=\"fl-inline\">E=V</span> where the second derivative vanishes.</p>"
  }
 },
 "MCQ-21": {
  "answer": "A",
  "page": 10,
  "why": "<p>At <span class=\"fl-inline\">E&gt;V</span>, define <span class=\"fl-inline\">k=\\sqrt{2m(E-V)}/\\hbar</span>. Then <span class=\"fl-inline\">a''=-k^2a</span>, giving</p><span class=\"fl-display\">a(x)=Ce^{ikx}+De^{-ikx}.</span><p>The wavelength is <span class=\"fl-inline\">2\\pi/k=h/\\sqrt{2m(E-V)}</span>. For a slowly varying potential this gives a shorter local wavelength where the kinetic energy is greater, away from turning points.</p>",
  "other": {
   "B": "<p>Real exponentials have positive curvature relative to the function. Here the differential equation gives a negative coefficient.</p>",
   "C": "<p>A straight line has zero second derivative, appropriate when <span class=\"fl-inline\">E=V</span>.</p>",
   "D": "<p>The kinetic energy is <span class=\"fl-inline\">E-V</span> and is unchanged if both energies are shifted by the same constant.</p>"
  }
 },
 "MCQ-22": {
  "answer": "D",
  "page": 11,
  "why": "<p>A solution decaying at one exterior end usually grows at the other. Only particular trial energies remove the unwanted tail after matching. For example, zero amplitudes at both walls of a box of width <span class=\"fl-inline\">L</span> demand <span class=\"fl-inline\">kL=n\\pi</span>, giving <span class=\"fl-inline\">E_n=n^2\\pi^2\\hbar^2/(2mL^2)</span>. The <span class=\"fl-inline\">n</span>th mode has <span class=\"fl-inline\">n-1</span> interior nodes.</p>",
  "other": {
   "A": "<p>A free particle on an infinite line has a continuum of allowed energies. The potential and boundary conditions matter.</p>",
   "B": "<p>The energy reference is arbitrary. Moving it cannot convert a band of allowed energies into isolated values.</p>",
   "C": "<p>Instrument resolution changes how a spectrum is recorded. The allowed eigenvalues are determined by the Hamiltonian and its domain.</p>"
  }
 },
 "MCQ-23": {
  "answer": "D",
  "page": 11,
  "why": "<p>For a finite step and constant mass, integrate the stationary equation across the interface. A bounded potential contributes a vanishing integral as the width shrinks, so <span class=\"fl-inline\">a'</span> is continuous. A jump in <span class=\"fl-inline\">a</span> would produce an unsupported singular derivative. In contrast, adding <span class=\"fl-inline\">g\\delta(x)</span> gives</p><span class=\"fl-display\">a'(0^+)-a'(0^-)=\\frac{2mg}{\\hbar^2}a(0).</span>",
  "other": {
   "A": "<p>A finite barrier generally has a nonzero evanescent amplitude at its boundary.</p>",
   "B": "<p>A discontinuity in the amplitude would introduce a derivative of a delta in the kinetic term, with nothing to balance it.</p>",
   "C": "<p>Equal densities allow different complex phases. The equation imposes stronger conditions on the amplitude itself.</p>"
  }
 },
 "MCQ-24": {
  "answer": "A",
  "page": 11,
  "why": "<p>For a finite well with open exterior regions a bound eigenstate is normalized by integrating <span class=\"fl-inline\">|a|^2</span> over the full line. Scattering eigenstates retain traveling or standing waves in open channels and use continuum normalization. A decaying resonance is a different case. For an isolated exponential resonance, energy width <span class=\"fl-inline\">\\Gamma</span> corresponds to a lifetime <span class=\"fl-inline\">\\tau\\simeq\\hbar/\\Gamma</span>.</p>",
  "other": {
   "B": "<p>Shifting the potential and all energies together changes the signs of reported energies without changing confinement.</p>",
   "C": "<p>Both kinds of eigenstate solve the same equation with different asymptotic conditions.</p>",
   "D": "<p>Finite forbidden regions can contain exponentially decaying bound-state tails.</p>"
  }
 },
 "MCQ-25": {
  "answer": "A",
  "page": 12,
  "why": "<p>The equation <span class=\"fl-inline\">i\\hbar\\partial_t\\psi=[-\\hbar^2\\nabla^2/(2m)+V]\\psi</span> propagates a scalar amplitude at fixed particle number. A spin-half Stern–Gerlach experiment requires two spin components and magnetic-moment coupling. Orbital magnetic fields require a vector potential, and particle creation lies outside this fixed-particle model.</p>",
  "other": {
   "B": "<p>The linear equation already permits coherent sums with phase-dependent detection probabilities.</p>",
   "C": "<p>Discrete eigenvalues can follow from matching scalar solutions to decaying tails.</p>",
   "D": "<p>The scalar kinetic term permits evanescent amplitudes and a transmitted wave beyond a finite barrier.</p>"
  }
 },
 "MCQ-26": {
  "answer": "B",
  "page": 12,
  "why": "<p>For the same mass, <span class=\"fl-inline\">A'b'^2=Ab^2=\\hbar^2/(2m)</span>. Taking <span class=\"fl-inline\">b'=b/2</span> gives <span class=\"fl-inline\">A'=4A</span>. The next dispersion term at fixed mass is <span class=\"fl-inline\">-\\hbar^2 b^2 k^4/(24m)</span>, so the leading absolute error at fixed small <span class=\"fl-inline\">k</span> falls by a factor of four.</p>",
  "other": {
   "A": "<p>Halving <span class=\"fl-inline\">A</span> as well would leave only one eighth of the required curvature.</p>",
   "C": "<p>A fixed <span class=\"fl-inline\">A</span> would give one quarter of the old kinetic coefficient and four times the mass.</p>",
   "D": "<p>Dividing <span class=\"fl-inline\">A</span> by four would reduce <span class=\"fl-inline\">Ab^2</span> by a factor of sixteen.</p>"
  }
 },
 "MCQ-27": {
  "answer": "A",
  "page": 13,
  "why": "<p>Write <span class=\"fl-inline\">\\psi(x,t)=a_k(t)e^{ikx}</span>. The second spatial derivative multiplies the mode by <span class=\"fl-inline\">-k^2</span>, canceling the minus sign on the right.</p><span class=\"fl-display\">C\\dot a_k=Kk^2 a_k</span><span class=\"fl-display\">a_k(t)=a_k(0)e^{Kk^2t/C}</span><p>Every nonzero wave number grows. The shortest wavelengths grow fastest, so this is backward diffusion. The uniform mode stays constant.</p>",
  "other": {
   "B": "<p>Exponential decay requires the opposite sign. Replacing <span class=\"fl-inline\">i\\hbar</span> by <span class=\"fl-inline\">-C</span> would give ordinary diffusion with diffusivity <span class=\"fl-inline\">K/C</span>.</p>",
   "C": "<p>In the original equation the growth rate is purely imaginary. The replacement makes that rate real and positive, so the squared norm of the mode grows.</p>",
   "D": "<p>The time derivative is still first order. A wave equation with a second time derivative could give <span class=\"fl-inline\">\\omega^2\\propto k^2</span>. Here the real growth rate is proportional to <span class=\"fl-inline\">k^2</span>.</p>"
  }
 },
 "MCQ-28": {
  "answer": "A",
  "page": 13,
  "why": "<p>For <span class=\"fl-inline\">M</span> identically prepared trials and uniform detector efficiency, the expected count in <span class=\"fl-inline\">[x,x+h]</span> is proportional to</p><span class=\"fl-display\">M\\left[\\rho(x)h+\\tfrac12\\rho'(x)h^2+\\cdots\\right].</span><p>Doubling <span class=\"fl-inline\">h</span> doubles the leading term. For a bin extended from the same left endpoint, the correction due to the slope quadruples.</p>",
  "other": {
   "B": "<p>The local density stays fixed, but the detector collects events from a wider region.</p>",
   "C": "<p>The density is already the squared amplitude. Contributions from disjoint position bins add as probabilities.</p>",
   "D": "<p>A larger acceptance interval includes all the previous events plus any in the added interval.</p>"
  }
 },
 "MCQ-29": {
  "answer": "B",
  "page": 14,
  "why": "<p>For a normalized input and a complex number <span class=\"fl-inline\">c</span>,</p><span class=\"fl-display\">\\int|c\\psi|^2 dx=|c|^2\\int|\\psi|^2 dx=|c|^2.</span><p>Keeping unit norm requires <span class=\"fl-inline\">|c|=1</span>. Such a constant supplies only a common phase. In three dimensions replacing <span class=\"fl-inline\">dx</span> by <span class=\"fl-inline\">d^3r</span> leaves the condition unchanged.</p>",
  "other": {
   "A": "<p>This gives the zero vector, which cannot describe a normalized state.</p>",
   "C": "<p>A magnitude of two multiplies the total probability by four.</p>",
   "D": "<p>For example <span class=\"fl-inline\">c=1+i</span> has real part one but doubles the total probability.</p>"
  }
 },
 "MCQ-30": {
  "answer": "A",
  "page": 14,
  "why": "<p>Normalization on the plane of two position coordinates requires</p><span class=\"fl-display\">\\iint|\\psi(x_1,x_2)|^2\\,dx_1dx_2=1.</span><p>The two length factors demand <span class=\"fl-inline\">[\\psi]=L^{-1}</span>. More generally, <span class=\"fl-inline\">N</span> particles in three dimensions have <span class=\"fl-inline\">3N</span> length coordinates, giving <span class=\"fl-inline\">[\\psi]=L^{-3N/2}</span>.</p>",
  "other": {
   "B": "<p>This would compensate only one of the two differentials after taking the modulus squared.</p>",
   "C": "<p>This is the dimension of the joint probability density, before taking its square root to find the amplitude units.</p>",
   "D": "<p>A dimensionless amplitude would leave the norm integral with units of area.</p>"
  }
 },
 "MCQ-31": {
  "answer": "B",
  "page": 14,
  "why": "<p>Define <span class=\"fl-inline\">\\tilde\\phi(p)=\\phi(p)/\\sqrt{2\\pi\\hbar}</span>. Substitute into the original inverse transform to get</p><span class=\"fl-display\">\\psi(x)=\\int\\frac{dp}{\\sqrt{2\\pi\\hbar}}e^{ipx/\\hbar}\\tilde\\phi(p).</span><p>The probability measure changes with the amplitude, giving <span class=\"fl-inline\">|\\tilde\\phi|^2dp=|\\phi|^2dp/(2\\pi\\hbar)</span>. Both conventions reconstruct the same normalized state.</p>",
  "other": {
   "A": "<p>A rescaled forward amplitude changes what the old inverse reconstructs unless its coefficient compensates.</p>",
   "C": "<p>The two momentum amplitudes actually have different dimensions. Their probability elements agree.</p>",
   "D": "<p>Position is the same physical coordinate under either Fourier convention.</p>"
  }
 },
 "MCQ-32": {
  "answer": "C",
  "page": 15,
  "why": "<p>With <span class=\"fl-inline\">\\tilde\\phi=\\phi/\\sqrt{2\\pi\\hbar}</span>, the factor <span class=\"fl-inline\">1/(2\\pi\\hbar)</span> already enters the squared magnitude. Parseval's equality reads</p><span class=\"fl-display\">\\int|\\psi|^2 dx=\\int|\\tilde\\phi|^2 dp.</span><p>The units change from <span class=\"fl-inline\">L^{1/2}</span> for <span class=\"fl-inline\">\\phi</span> to inverse square root of momentum for <span class=\"fl-inline\">\\tilde\\phi</span>, so the right side is dimensionless.</p>",
  "other": {
   "A": "<p>The transform has already absorbed this weight. Dividing again counts it twice.</p>",
   "B": "<p>The unmodulated complex amplitude is not a nonnegative probability density.</p>",
   "D": "<p>This extra multiplier undoes the normalization of the squared amplitude without adjusting the measure.</p>"
  }
 },
 "MCQ-33": {
  "answer": "D",
  "page": 15,
  "why": "<p>For two translated copies of equal weight and initial phase, separated by <span class=\"fl-inline\">d</span>, the momentum amplitude is proportional to <span class=\"fl-inline\">\\phi(p)[1+e^{-ipd/\\hbar}]</span>. Squaring gives the modulation</p><span class=\"fl-display\">|\\phi(p)|^2[2+2\\cos(pd/\\hbar)].</span><p>The fringe interval is <span class=\"fl-inline\">2\\pi\\hbar/|d|</span>. Increasing separation narrows the spacing inside the same envelope.</p>",
  "other": {
   "A": "<p>A single translated packet retains its distribution. Combining two amplitudes introduces a cross term.</p>",
   "B": "<p>Averaging two identically shaped momentum probabilities would retain the original envelope and remove the interference phase.</p>",
   "C": "<p>Translation introduces a phase factor with no mechanism for projecting the whole packet onto zero momentum.</p>"
  }
 },
 "MCQ-34": {
  "answer": "D",
  "page": 16,
  "why": "<p>In coherent alternatives the output is proportional to</p><span class=\"fl-display\">(e^{ip_0x/\\hbar}+e^{-ip_0x/\\hbar})\\psi(x)</span><span class=\"fl-display\">=2\\cos(p_0x/\\hbar)\\psi(x)</span><p>for equal phases and overlapping envelopes. The two momentum centers differ by <span class=\"fl-inline\">2p_0</span>, giving a position fringe interval <span class=\"fl-inline\">\\pi\\hbar/|p_0|</span>. Applying the two opposite kicks sequentially would instead undo the shift.</p>",
  "other": {
   "A": "<p>The two operations represent alternative paths. Their amplitudes are added, and the kick operators are not multiplied in sequence.</p>",
   "B": "<p>A classical mixture would erase the interference allowed by the stated coherence.</p>",
   "C": "<p>A zero mean shift does not fix each detected momentum at one value.</p>"
  }
 },
 "MCQ-35": {
  "answer": "A",
  "page": 16,
  "why": "<p>For an unchirped Gaussian <span class=\"fl-inline\">\\Delta p=\\hbar/(2\\sigma)</span> with <span class=\"fl-inline\">\\sigma=\\Delta x</span>. Replacing <span class=\"fl-inline\">\\sigma</span> by <span class=\"fl-inline\">\\sigma/2</span> gives <span class=\"fl-inline\">\\Delta p'=\\hbar/\\sigma=2\\Delta p</span>. A spatially varying phase gradient, such as from <span class=\"fl-inline\">e^{iax^2}</span>, can instead increase the product above <span class=\"fl-inline\">\\hbar/2</span>.</p>",
  "other": {
   "B": "<p>Halving both widths would violate the lower bound for an initially minimum-uncertainty state.</p>",
   "C": "<p>Keeping the same momentum width while halving the position width also violates that bound.</p>",
   "D": "<p>Zero momentum width describes a definite momentum with no finite position width on the whole line.</p>"
  }
 },
 "MCQ-36": {
  "answer": "B",
  "page": 16,
  "why": "<p>Use <span class=\"fl-inline\">u=c(x-a)</span>. When <span class=\"fl-inline\">c&lt;0</span>, reversing the limits removes the minus sign of <span class=\"fl-inline\">1/c</span>. Thus</p><span class=\"fl-display\">\\delta[c(x-a)]=\\frac{\\delta(x-a)}{|c|},</span><p>and the integral gives <span class=\"fl-inline\">f(a)/|c|</span>. A unit-area Gaussian of width <span class=\"fl-inline\">s</span> evaluated at <span class=\"fl-inline\">c(x-a)</span> also has area <span class=\"fl-inline\">1/|c|</span> for any positive <span class=\"fl-inline\">s</span>.</p>",
  "other": {
   "A": "<p>Stretching the argument compresses the support of a narrow approximation. The area scales inversely.</p>",
   "C": "<p>This would produce a negative total weight for negative <span class=\"fl-inline\">c</span>, contrary to the evenness of the delta.</p>",
   "D": "<p>The zero of the argument stays at <span class=\"fl-inline\">a</span> and the Jacobian must be included.</p>"
  }
 },
 "MCQ-37": {
  "answer": "C",
  "page": 17,
  "why": "<p>For a normalized nonnegative response <span class=\"fl-inline\">g</span> the measured position density is</p><span class=\"fl-display\">p_{\\rm obs}(x_0)=\\int g(x_0-x)|\\psi(x)|^2dx.</span><p>Integration over <span class=\"fl-inline\">x_0</span> preserves total probability. This model averages intensities. A coherent projection onto a normalized wave packet would instead use a squared overlap. Neither requires squaring a delta-normalized basis ket.</p>",
  "other": {
   "A": "<p>An ordinary square of a position delta has no normalized meaning here.</p>",
   "B": "<p>This assumes a point response and misses the averaging caused by the stated finite width.</p>",
   "D": "<p>The response gives a conditional distribution at each true position. The prepared state still determines their weights.</p>"
  }
 },
 "MCQ-38": {
  "answer": "C",
  "page": 17,
  "why": "<p>Cartesian factorization gives <span class=\"fl-inline\">\\delta^{(3)}(\\mathbf r)=\\delta(x)\\delta(y)\\delta(z)</span>. Each factor has units <span class=\"fl-inline\">L^{-1}</span>, hence the product has units <span class=\"fl-inline\">L^{-3}</span>, canceling the volume element. A three-dimensional momentum delta similarly has inverse momentum cubed units.</p>",
  "other": {
   "A": "<p>One inverse length compensates a single coordinate differential and leaves two more.</p>",
   "B": "<p>These are the units of a normalized position amplitude in three dimensions.</p>",
   "D": "<p>Integrating a dimensionless quantity over <span class=\"fl-inline\">d^3r</span> gives volume units, whereas the delta integral must give one.</p>"
  }
 },
 "MCQ-39": {
  "answer": "A",
  "page": 17,
  "why": "<p>A small spherical cell has side lengths <span class=\"fl-inline\">dr</span>, <span class=\"fl-inline\">r\\,d\\theta</span> and <span class=\"fl-inline\">r\\sin\\theta\\,d\\varphi</span>. Thus</p><span class=\"fl-display\">d^3r=r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\varphi.</span><p>Under the radial measure <span class=\"fl-inline\">r^2dr</span>, the kernel <span class=\"fl-inline\">\\delta(r-r_0)/r^2</span> sifts the radial value at <span class=\"fl-inline\">r_0&gt;0</span>. The reciprocal Jacobian belongs to the delta.</p>",
  "other": {
   "B": "<p>Both transverse lengths scale with radius, giving two powers.</p>",
   "C": "<p>This is the reciprocal Jacobian needed to represent a Cartesian delta in the new coordinates.</p>",
   "D": "<p>The circle at fixed polar angle has radius <span class=\"fl-inline\">r\\sin\\theta</span>, which goes to zero at each pole.</p>"
  }
 },
 "MCQ-40": {
  "answer": "B",
  "page": 18,
  "why": "<p>Put <span class=\"fl-inline\">\\rho=|\\psi|^2</span> and denote the recorded position by <span class=\"fl-inline\">\\mathbf a</span>. In the narrow-bin limit at nonzero marginal density,</p><span class=\"fl-display\">p(\\mathbf r_2|\\mathbf a)=\\frac{\\rho(\\mathbf a,\\mathbf r_2)}{\\int \\rho(\\mathbf a,\\mathbf u)\\,d^3u}.</span><p>The unconditional marginal would instead integrate over the first particle's entire position range. For a finite bin, integrate numerator and denominator over that bin before dividing.</p>",
  "other": {
   "A": "<p>Correlations can make the conditional distribution differ from the average over all first outcomes.</p>",
   "C": "<p>Integrating the unnormalized slice over the second coordinate gives the first marginal density, generally different from one.</p>",
   "D": "<p>The joint state determines the position correlation. Coincidence is not implied by a measurement of the first particle.</p>"
  }
 },
 "MCQ-41": {
  "answer": "A",
  "page": 18,
  "why": "<p>Consider a short interaction <span class=\"fl-inline\">V=g(x_1-x_2)^2</span> while motion is negligible. On a grid <span class=\"fl-inline\">x_1,x_2\\in\\{0,a\\}</span> the phase factors form</p><span class=\"fl-display\">\\begin{pmatrix}1&amp;e^{-iu}\\\\e^{-iu}&amp;1\\end{pmatrix},\\quad u=ga^2t/\\hbar.</span><p>With nonzero initial factors at all four points, the determinant of the amplitude array becomes nonzero when <span class=\"fl-inline\">1-e^{-2iu}\\ne0</span>. A product would give zero. Even a phase alone can therefore create entanglement.</p>",
  "other": {
   "B": "<p>The joint state can have unit norm and still be nonseparable.</p>",
   "C": "<p>Different separations can accumulate different phases. A global phase is independent of both coordinates.</p>",
   "D": "<p>A dynamical interaction changes amplitudes and correlations without exchanging species labels.</p>"
  }
 },
 "MCQ-42": {
  "answer": "C",
  "page": 19,
  "why": "<p>For a nonlocal operator the added term is</p><span class=\"fl-display\">(W\\psi)(x)=\\int W(x,x')\\psi(x')\\,dx'.</span><p>Values of the wavefunction at other positions can enter. With an appropriate domain the Hermitian condition <span class=\"fl-inline\">W(x,x')=W^*(x',x)</span> permits norm-preserving evolution.</p>",
  "other": {
   "A": "<p>A regular kernel with support at different positions samples other amplitudes. Pointwise multiplication would require a kernel supported on the diagonal.</p>",
   "B": "<p>A nonlocal interaction can be added to the usual kinetic operator without deleting the latter.</p>",
   "D": "<p>Loss of norm is not a consequence of spatial range. Hermitian nonlocal interactions can generate unitary evolution.</p>"
  }
 },
 "MCQ-43": {
  "answer": "A",
  "page": 19,
  "why": "<p>A plane wave has <span class=\"fl-inline\">p=\\hbar k</span> since <span class=\"fl-inline\">-i\\hbar\\partial_x e^{ikx}=\\hbar k e^{ikx}</span>. Squaring gives <span class=\"fl-inline\">p^2=-\\hbar^2\\partial_x^2</span> as an operator. Reversing the kinetic sign makes</p><span class=\"fl-display\">E_{\\rm wrong}(k)=-\\frac{\\hbar^2 k^2}{2m}.</span><p>For positive <span class=\"fl-inline\">m</span> there is then no lower energy bound as <span class=\"fl-inline\">|k|</span> grows.</p>",
  "other": {
   "B": "<p>A second derivative gives <span class=\"fl-inline\">-k^2</span> on a plane wave. A positive prefactor therefore gives a negative eigenvalue for <span class=\"fl-inline\">k\\ne0</span>.</p>",
   "C": "<p>The change is proportional to <span class=\"fl-inline\">k^2</span>, so different components acquire different relative phases.</p>",
   "D": "<p>Reversing a coefficient does not add a box or a periodic boundary condition.</p>"
  }
 },
 "MCQ-44": {
  "answer": "D",
  "page": 19,
  "why": "<p>For a superposition of energies <span class=\"fl-inline\">E_1,E_2</span>, an observable with a nonzero off-diagonal element has an interference term</p><span class=\"fl-display\">2\\operatorname{Re}\\!\\left[c_1^*c_2 O_{12} e^{-i(E_2-E_1)t/\\hbar}\\right].</span><p>Its ordinary beat frequency is <span class=\"fl-inline\">|E_2-E_1|/h</span>, the frequency a resonant probe can address if it couples the levels.</p>",
  "other": {
   "A": "<p>The energy amplitudes have time factors of unit modulus. Their weights are fixed.</p>",
   "B": "<p>A common shift changes neither the energy difference nor the interference term.</p>",
   "C": "<p>Stationary eigenvalues of the fixed Hamiltonian stay fixed. The time dependence comes from the amplitudes.</p>"
  }
 },
 "MCQ-45": {
  "answer": "B",
  "page": 20,
  "why": "<p>The decaying amplitude has the form <span class=\"fl-inline\">e^{-\\kappa x}</span> with <span class=\"fl-inline\">\\kappa=\\sqrt{2m(V-E)}/\\hbar</span>. Its characteristic length is</p><span class=\"fl-display\">\\ell=\\frac{\\hbar}{\\sqrt{2m(V-E)}}.</span><p>Reducing the energy deficit to one quarter doubles this length. For <span class=\"fl-inline\">E&gt;V</span> the constant region supports oscillations instead.</p>",
  "other": {
   "A": "<p>The inverse length tends to zero. The length is its reciprocal.</p>",
   "C": "<p>An overall normalization affects the tail height, while <span class=\"fl-inline\">V-E</span> sets its decay rate.</p>",
   "D": "<p>For <span class=\"fl-inline\">m&gt;0</span> and <span class=\"fl-inline\">E&lt;V</span> the square root giving the inverse length is real.</p>"
  }
 },
 "MCQ-46": {
  "answer": "A",
  "page": 20,
  "why": "<p>At fixed total energy the local wavelength in an allowed constant region is</p><span class=\"fl-display\">\\lambda=\\frac{2\\pi}{k}=\\frac{h}{\\sqrt{2m(E-V)}}.</span><p>Raising <span class=\"fl-inline\">V</span> lowers the kinetic energy and increases the wavelength. In a slowly varying potential the same relation gives the local semiclassical scale away from a turning point.</p>",
  "other": {
   "B": "<p>The wave number is proportional to <span class=\"fl-inline\">\\sqrt{E-V}</span>, which decreases.</p>",
   "C": "<p>Raising <span class=\"fl-inline\">V</span> alone changes the kinetic energy. A common reference shift would move both <span class=\"fl-inline\">E</span> and <span class=\"fl-inline\">V</span>.</p>",
   "D": "<p>A real nonzero wave number remains as long as <span class=\"fl-inline\">E&gt;V</span>.</p>"
  }
 },
 "MCQ-47": {
  "answer": "B",
  "page": 21,
  "why": "<p>Opening one side to a constant asymptotic potential <span class=\"fl-inline\">V_\\infty</span> permits traveling waves at every <span class=\"fl-inline\">E&gt;V_\\infty</span>. Their continuous wave numbers satisfy <span class=\"fl-inline\">E=V_\\infty+\\hbar^2 k^2/(2m)</span>. Bound levels below threshold can survive. For regular one-dimensional confinement they are ordered by interior node count, beginning with zero.</p>",
  "other": {
   "A": "<p>The old quantization used confinement on both sides. An open channel allows a continuous range of phases.</p>",
   "C": "<p>A former confined packet can spread into the open channel. Removing a wall does not prepare an exact position ket.</p>",
   "D": "<p>Once the new potential is time independent, a scattering state can have a conserved energy even at large distance.</p>"
  }
 },
 "MCQ-48": {
  "answer": "C",
  "page": 21,
  "why": "<p>With a finite point potential <span class=\"fl-inline\">g\\delta(x)</span> integrate from <span class=\"fl-inline\">-\\epsilon</span> to <span class=\"fl-inline\">+\\epsilon</span> and shrink the interval. The regular terms vanish and</p><span class=\"fl-display\">-\\frac{\\hbar^2}{2m}[a'(0^+)-a'(0^-)]+ga(0)=0.</span><p>Thus the jump is <span class=\"fl-inline\">2mg\\,a(0)/\\hbar^2</span>. A node at the spike gives zero jump even for nonzero <span class=\"fl-inline\">g</span>.</p>",
  "other": {
   "A": "<p>Only states with <span class=\"fl-inline\">ga(0)=0</span> retain a continuous derivative.</p>",
   "B": "<p>An amplitude discontinuity would generate a derivative of a delta in the kinetic term, absent in this potential.</p>",
   "D": "<p>A finite point potential need not force a node. It controls the derivative change.</p>"
  }
 },
 "MCQ-49": {
  "answer": "D",
  "page": 22,
  "why": "<p>A quasi-bound packet can dwell near the scattering region and then escape. For a simple isolated pole at <span class=\"fl-inline\">E_R-i\\Gamma/2</span>, its survival amplitude has factor <span class=\"fl-inline\">e^{-\\Gamma t/(2\\hbar)}</span>. The survival probability falls as <span class=\"fl-inline\">e^{-\\Gamma t/\\hbar}</span>, giving lifetime <span class=\"fl-inline\">\\tau=\\hbar/\\Gamma</span> in the exponential regime.</p>",
  "other": {
   "A": "<p>A true stationary bound state retains its probability indefinitely under a fixed closed Hamiltonian.</p>",
   "B": "<p>An energy offset moves the spectrum uniformly and cannot produce a peak of finite width.</p>",
   "C": "<p>Probability can leave a chosen spatial region while the total packet norm stays one.</p>"
  }
 },
 "MCQ-50": {
  "answer": "D",
  "page": 22,
  "why": "<p>In SI units a particle of charge <span class=\"fl-inline\">q</span> has kinetic momentum</p><span class=\"fl-display\">\\boldsymbol\\pi=-i\\hbar\\nabla-q\\mathbf A,</span><p>and kinetic energy <span class=\"fl-inline\">\\boldsymbol\\pi^2/(2m)</span>. Intrinsic magnetic moments can require an additional spin coupling. For example, the Stern–Gerlach separation of spin-half atoms requires an internal spin description even though the atoms are electrically neutral overall.</p>",
  "other": {
   "A": "<p>The ordinary gradient alone misses the magnetic contribution and fails to compensate a position-dependent gauge phase.</p>",
   "B": "<p>A magnetic field changes phase evolution and interference, which are accessible within quantum mechanics.</p>",
   "C": "<p>A real magnetic field can be represented by a Hermitian Hamiltonian. It does not by itself imply complex measured energies.</p>"
  }
 },
 "FRQ-01": {
  "page": 23,
  "why": "<p><b>(a)</b> On sites <span class=\"fl-inline\">x_n=nb</span> assume the amplitude <span class=\"fl-inline\">C_n=C(x_n,t)</span> varies on scales long compared with <span class=\"fl-inline\">b</span>. The site equation is</p><span class=\"fl-display\">i\\hbar\\dot C_n=E_0 C_n-A(C_{n+1}+C_{n-1}).</span><p>The common reference <span class=\"fl-inline\">E_0-2A</span> supplies the same phase to all components. Remove it by writing <span class=\"fl-inline\">C_n=e^{-i(E_0-2A)t/\\hbar}u_n</span>.</p><p><b>(b)</b> The remaining generator is <span class=\"fl-inline\">-A</span> times the centered second difference. The odd Taylor terms cancel, leaving</p><span class=\"fl-display\">u_{n+1}-2u_n+u_{n-1}</span><span class=\"fl-display\">=b^2u''+\\frac{b^4}{12}u^{(4)}+O(b^6).</span><p>The leading continuum equation is <span class=\"fl-inline\">i\\hbar\\partial_t u=-Ab^2\\partial_x^2u</span>.</p><p><b>(c)</b> To obtain the free-particle operator choose</p><span class=\"fl-display\">Ab^2=\\frac{\\hbar^2}{2m}.</span><p>Both sides have dimensions of energy times length squared. Thus <span class=\"fl-inline\">A</span> must grow as <span class=\"fl-inline\">b^{-2}</span> for a fixed physical mass. The continuum normalization <span class=\"fl-inline\">u_n\\simeq\\sqrt b\\,\\psi(x_n)</span> does not change this coefficient.</p><p><b>(d)</b> The leading correction is <span class=\"fl-inline\">-Ab^4u^{(4)}/12</span>. For a mode <span class=\"fl-inline\">e^{ikx}</span>, use <span class=\"fl-inline\">u^{(4)}=k^4u</span>. Relative to the continuum kinetic energy the correction is <span class=\"fl-inline\">-(kb)^2/12</span>. Halving <span class=\"fl-inline\">b</span> quarters this error at fixed <span class=\"fl-inline\">k</span>. Near the zone edge the expansion fails and the full cosine is needed.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Set the smoothness scale. State the hopping equation. Remove the common reference by a phase.</li><li><b>Part (b), 3 points.</b> Isolate the second difference. Combine the two Taylor series. Obtain the leading equation with its sign.</li><li><b>Part (c), 3 points.</b> Match the kinetic coefficient. Check its dimensions. State the scaling of the transfer.</li><li><b>Part (d), 3 points.</b> Derive the fourth-derivative term. Compare the correction with the leading energy. Identify the validity limit.</li></ul><h4>Alternative approach</h4><p>Expand the shifted lattice eigenvalue <span class=\"fl-inline\">2A[1-\\cos(kb)]</span> and compare its quadratic and quartic coefficients with the differential operator.</p><h4>Common errors</h4><p>A quartic term in the absolute dispersion gives a quadratic relative error after division by the leading <span class=\"fl-inline\">k^2</span> term. Holding <span class=\"fl-inline\">A</span> fixed changes the intended mass.</p>"
 },
 "FRQ-02": {
  "page": 24,
  "why": "<p><b>(a)</b> Free evolution acts on the complex probability amplitude <span class=\"fl-inline\">\\psi</span>, while diffusion acts directly on a real concentration <span class=\"fl-inline\">u</span>. The equations are</p><span class=\"fl-display\">\\partial_t\\psi=\\frac{i\\hbar}{2m}\\partial_x^2\\psi,</span><span class=\"fl-display\">\\partial_t u=D\\partial_x^2u.</span><p>The quantum density is <span class=\"fl-inline\">|\\psi|^2</span>. It does not in general satisfy the second equation.</p><p><b>(b)</b> The second derivative multiplies <span class=\"fl-inline\">e^{ikx}</span> by <span class=\"fl-inline\">-k^2</span>. Thus a Fourier coefficient in each problem evolves as</p><span class=\"fl-display\">\\psi_k(t)=e^{-i\\hbar k^2t/(2m)}\\psi_k(0),</span><span class=\"fl-display\">u_k(t)=e^{-Dk^2t}u_k(0).</span><p>For <span class=\"fl-inline\">k\\ne0</span> one rotates at fixed magnitude and the other decays. The uniform components remain fixed.</p><p><b>(c)</b> The sum of quantum mode weights, equivalently <span class=\"fl-inline\">\\int|\\psi|^2 dx</span>, is conserved. Diffusion preserves <span class=\"fl-inline\">\\int u\\,dx</span> but smooths nonuniform structure. Periodicity and integration by parts give</p><span class=\"fl-display\">\\frac{d}{dt}\\int u^2dx=-2D\\int|\\partial_x u|^2dx\\le0.</span><p>The two conservation statements involve different powers of the field.</p><p><b>(d)</b> Prepare two Fourier components with a known phase difference. Simulate forward Schrödinger evolution, then apply the conjugate phase factors for the same duration. The original interference pattern returns. A second forward diffusion interval damps the contrast further. Trying to undo diffusion amplifies high-frequency noise exponentially.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the two fields. Write the quantum equation. Write the diffusion equation with the smoothing sign.</li><li><b>Part (b), 3 points.</b> Use the Fourier eigenvalue. Find the quantum phase. Find the diffusive attenuation.</li><li><b>Part (c), 3 points.</b> Show quantum norm conservation. Identify total concentration as conserved. Explain or calculate the decrease in squared concentration.</li><li><b>Part (d), 3 points.</b> Specify a structured input. Give a phase-reversal or revival test. Predict the contrasting diffusion behavior.</li></ul><h4>Alternative approach</h4><p>Track a sinusoidal modulation on a constant background. Measure its contrast and phase over time for each evolution.</p><h4>Common errors</h4><p>Replacing <span class=\"fl-inline\">i\\hbar</span> by a positive real coefficient while retaining the negative kinetic operator produces backward diffusion. The standard heat equation requires positive <span class=\"fl-inline\">D</span> in <span class=\"fl-inline\">\\partial_t u=D\\partial_x^2u</span>.</p>"
 },
 "FRQ-03": {
  "page": 24,
  "why": "<p><b>(a)</b> For a smooth packet the probability in a cell of width <span class=\"fl-inline\">b</span> centered at <span class=\"fl-inline\">x_n</span> is <span class=\"fl-inline\">|C_n|^2\\simeq b|\\psi(x_n)|^2</span>. Choosing a consistent phase for the cell basis gives <span class=\"fl-inline\">C_n\\simeq\\sqrt b\\,\\psi(x_n)</span>.</p><p><b>(b)</b> Insert the scaled amplitudes into the discrete norm. With a sufficiently large domain the Riemann sum gives</p><span class=\"fl-display\">1=\\sum_n|C_n|^2\\simeq\\sum_n b|\\psi(x_n)|^2</span><span class=\"fl-display\">\\longrightarrow\\int_{-\\infty}^{\\infty}|\\psi(x)|^2\\,dx.</span><p>A fixed interval of length <span class=\"fl-inline\">L</span> contains about <span class=\"fl-inline\">L/b</span> cells. The decreasing weight per cell compensates their increasing number.</p><p><b>(c)</b> A site amplitude is dimensionless. Since <span class=\"fl-inline\">\\sqrt b</span> has dimensions <span class=\"fl-inline\">L^{1/2}</span>, the continuum wavefunction has dimensions <span class=\"fl-inline\">L^{-1/2}</span>. Its squared modulus is a probability density per length.</p><p><b>(d)</b> A regular density can be finite and nonzero at a point while its integral over a shrinking interval tends to zero. For example a uniform packet density <span class=\"fl-inline\">1/L</span> on a segment of length <span class=\"fl-inline\">L</span> assigns probability <span class=\"fl-inline\">b/L</span> to an interior bin of width <span class=\"fl-inline\">b</span>. The probability vanishes as <span class=\"fl-inline\">b\\to0</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Identify the cell probability. Approximate it by density times width. Relate the amplitudes with the correct square root.</li><li><b>Part (b), 3 points.</b> Start with the discrete norm. Retain the width in the sum. Obtain the normalized continuum integral.</li><li><b>Part (c), 3 points.</b> Give the discrete units. Infer the amplitude dimension. Infer the density dimension.</li><li><b>Part (d), 3 points.</b> Define probability through an interval. Take its small-width limit. Distinguish the local density from point probability.</li></ul><h4>Alternative approach</h4><p>Approximate each cell by a normalized flat basis function of height <span class=\"fl-inline\">1/\\sqrt b</span>. Its overlap with a smooth packet gives <span class=\"fl-inline\">\\sqrt b\\,\\psi(x_n)</span> to leading order.</p><h4>Common errors</h4><p>Setting a discrete coefficient equal to the continuum amplitude drops the length measure, so the resulting sum depends incorrectly on the number of bins.</p>"
 },
 "FRQ-04": {
  "page": 25,
  "why": "<p><b>(a)</b> For a normalized packet, the probability density is <span class=\"fl-inline\">\\rho(x)=|\\psi(x)|^2</span>. A bin <span class=\"fl-inline\">B_j</span> records any arrival in its interval, so its probability is</p><span class=\"fl-display\">P_j=\\int_{B_j}|\\psi(x)|^2\\,dx.</span><p><b>(b)</b> Taylor-expand around the bin center <span class=\"fl-inline\">x_j</span>. The linear term integrates to zero across a symmetric interval of width <span class=\"fl-inline\">\\Delta x_j</span>. For smooth density,</p><span class=\"fl-display\">P_j\\simeq \\rho(x_j)\\Delta x_j+\\frac{\\rho''(x_j)}{24}(\\Delta x_j)^3.</span><p>The first term alone is the midpoint rule. The leading absolute error depends on curvature and the cube of the bin width.</p><p><b>(c)</b> For complete coverage <span class=\"fl-inline\">\\sum_j P_j=1</span>. With <span class=\"fl-inline\">N</span> independent detections expect <span class=\"fl-inline\">NP_j</span> counts and marginal standard deviation <span class=\"fl-inline\">\\sqrt{NP_j(1-P_j)}</span>. Compare counts using the actual widths. To plot a density divide each observed count by <span class=\"fl-inline\">N\\Delta x_j</span>.</p><p><b>(d)</b> Halving each bin width approximately halves its expected count in a smooth region and reduces the leading midpoint error by a factor of eight per bin. Relative counting noise grows by about <span class=\"fl-inline\">\\sqrt2</span> for small probabilities. Summing the two new bin probabilities recovers the original probability exactly. Near sharp features include the detector response before integrating.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the squared amplitude. Integrate over the actual bin endpoints. Interpret the integral as a dimensionless event probability.</li><li><b>Part (b), 3 points.</b> Expand about the midpoint. Cancel the linear term. Obtain the cubic error and its curvature coefficient.</li><li><b>Part (c), 3 points.</b> Normalize over covered bins. Relate expected counts to trial number. Compare using bin widths or counting uncertainty.</li><li><b>Part (d), 3 points.</b> Calculate the change in expected counts. Scale the midpoint error per bin. Explain the noise or the conservation of combined probability.</li></ul><h4>Alternative approach</h4><p>Compute each bin probability as a difference of cumulative probabilities. A comparison with midpoint predictions then measures the integration error directly.</p><h4>Common errors</h4><p>For unequal widths a raw count histogram need not have the shape of the probability density. Divide the bin frequency by its own width to estimate that density.</p>"
 },
 "FRQ-05": {
  "page": 26,
  "why": "<p><b>(a)</b> Evenness lets us integrate one side and double it,</p><span class=\"fl-display\">1=2|K|^2\\int_0^\\infty e^{-2x/a}\\,dx=|K|^2a.</span><p>Choose <span class=\"fl-inline\">K=1/\\sqrt a</span> real and positive. A constant phase would give the same probabilities.</p><p><b>(b)</b> Restrict the same integral to the two exterior tails,</p><span class=\"fl-display\">P(|x|&gt;a)=\\frac2a\\int_a^\\infty e^{-2x/a}\\,dx</span><span class=\"fl-display\">=e^{-2}\\simeq0.1353.</span><p>Each side contributes half this value.</p><p><b>(c)</b> Both <span class=\"fl-inline\">K</span> and <span class=\"fl-inline\">\\psi</span> have units <span class=\"fl-inline\">L^{-1/2}</span>. The wavefunction is continuous at zero, but <span class=\"fl-inline\">\\psi'(0^-) = K/a</span> and <span class=\"fl-inline\">\\psi'(0^+)=-K/a</span>. Its derivative jumps by <span class=\"fl-inline\">-2K/a</span>. An exact stationary state with this cusp would require a singularity in the usual constant-mass potential model.</p><p><b>(d)</b> The odd Fourier part cancels. Integrating the even part gives</p><span class=\"fl-display\">\\phi(p)=2K\\int_0^\\infty e^{-x/a}\\cos(px/\\hbar)\\,dx</span><span class=\"fl-display\">=\\frac{2Ka}{1+(ap/\\hbar)^2}.</span><p>The cusp gives a <span class=\"fl-inline\">p^{-2}</span> amplitude tail and a <span class=\"fl-inline\">p^{-4}</span> probability-density tail. A Gaussian falls faster than either power.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Square the amplitude. Integrate both halves. Determine the normalization up to phase.</li><li><b>Part (b), 3 points.</b> Identify the integration region. Include both normalized tails. Evaluate the result.</li><li><b>Part (c), 3 points.</b> State the units. Check the common limit at zero. Compute the one-sided derivatives.</li><li><b>Part (d), 3 points.</b> Connect the cusp to high momenta. Identify the algebraic transform or its leading power. Compare the probability tail with a Gaussian.</li></ul><h4>Alternative approach</h4><p>Integrate the positive and negative exponential halves separately and combine the two complex conjugate denominators.</p><h4>Common errors</h4><p>The exponent doubles when computing probabilities. The momentum amplitude and momentum density also have different tail powers.</p>"
 },
 "FRQ-06": {
  "page": 27,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">\\langle x|p\\rangle=e^{ipx/\\hbar}</span>, projection uses the conjugate phase. Inserting the position identity gives</p><span class=\"fl-display\">\\phi(p)=\\langle p|\\psi\\rangle=\\int e^{-ipx/\\hbar}\\psi(x)\\,dx.</span><p>No numerical prefactor multiplies the forward kernel in this convention.</p><p><b>(b)</b> The momentum overlap is <span class=\"fl-inline\">2\\pi\\hbar\\delta(p-p')</span>. Thus completeness and reconstruction require</p><span class=\"fl-display\">I=\\int\\frac{dp}{2\\pi\\hbar}|p\\rangle\\langle p|,</span><span class=\"fl-display\">\\psi(x)=\\int e^{ipx/\\hbar}\\phi(p)\\frac{dp}{2\\pi\\hbar}.</span><p>The probability element is <span class=\"fl-inline\">|\\phi(p)|^2dp/(2\\pi\\hbar)</span>.</p><p><b>(c)</b> Substitute both forward amplitudes in <span class=\"fl-inline\">\\int|\\phi|^2 dp/(2\\pi\\hbar)</span>. The inner integral is</p><span class=\"fl-display\">\\int e^{ip(y-x)/\\hbar}\\frac{dp}{2\\pi\\hbar}=\\delta(y-x).</span><p>The remaining integral <span class=\"fl-inline\">\\iint\\psi^*(y)\\psi(x)\\delta(y-x)\\,dx\\,dy</span> is <span class=\"fl-inline\">\\int|\\psi(x)|^2dx</span>. This proves equality of the norms for normalizable packets.</p><p><b>(d)</b> Put <span class=\"fl-inline\">\\tilde\\phi=\\phi/\\sqrt{2\\pi\\hbar}</span>. The forward and inverse integrals now each carry <span class=\"fl-inline\">1/\\sqrt{2\\pi\\hbar}</span>, and</p><span class=\"fl-display\">|\\tilde\\phi|^2\\,dp=|\\phi|^2\\frac{dp}{2\\pi\\hbar}.</span><p>The original <span class=\"fl-inline\">\\phi</span> has dimension <span class=\"fl-inline\">L^{1/2}</span>. The rescaled amplitude has units of inverse square root of momentum. Both probability elements are dimensionless.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the plane-wave overlap. Conjugate it for projection. Write the forward integral.</li><li><b>Part (b), 3 points.</b> Normalize momentum completeness. Derive the inverse transform. State the measure for probabilities.</li><li><b>Part (c), 3 points.</b> Expand the squared transform with a conjugate. Use the delta identity. Collapse the remaining integrals to the position norm.</li><li><b>Part (d), 3 points.</b> Rescale the amplitude. Adjust the inverse consistently. Verify identical probabilities.</li></ul><h4>Alternative approach</h4><p>Put the packet in a periodic box, normalize the discrete modes and take the large-box limit with spacing <span class=\"fl-inline\">\\Delta p=2\\pi\\hbar/L</span>.</p><h4>Common errors</h4><p>Changing only the forward coefficient breaks reconstruction. Keeping the old measure after rescaling would include the normalization twice.</p>"
 },
 "FRQ-07": {
  "page": 28,
  "why": "<p><b>(a)</b> A displacement by <span class=\"fl-inline\">x_0</span> toward positive <span class=\"fl-inline\">x</span> sends a peak originally at zero to <span class=\"fl-inline\">x_0</span>. Thus <span class=\"fl-inline\">\\psi_{x_0}(x)=\\psi(x-x_0)</span>. A shift of the integration variable leaves its norm unchanged.</p><p><b>(b)</b> Use the Fourier kernel <span class=\"fl-inline\">e^{-ipx/\\hbar}</span> and substitute <span class=\"fl-inline\">u=x-x_0</span>. The shifted kernel contributes a common factor at fixed momentum.</p><span class=\"fl-display\">\\begin{aligned}\\phi_{x_0}(p)&amp;=\\frac{\\int e^{-ip(u+x_0)/\\hbar}\\psi(u)\\,du}{\\sqrt{2\\pi\\hbar}}\\\\&amp;=e^{-ipx_0/\\hbar}\\phi(p).\\end{aligned}</span><p><b>(c)</b> Since the new factor has unit modulus, the momentum density <span class=\"fl-inline\">|\\phi(p)|^2</span> is unchanged. A detector measuring only momentum cannot locate a single displaced packet.</p><p><b>(d)</b> Two coherent copies separated by <span class=\"fl-inline\">d</span> give a momentum amplitude proportional to <span class=\"fl-inline\">\\phi(p)(1+e^{-ipd/\\hbar})</span> for equal amplitudes and zero initial relative phase. Squaring yields the modulation <span class=\"fl-inline\">2+2\\cos(pd/\\hbar)</span>. Fringe spacing is <span class=\"fl-inline\">2\\pi\\hbar/d</span>. Doubling separation halves that spacing. Translating both copies together leaves it unchanged.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Translate the argument with the correct sign. Track a feature of the packet. Preserve the norm.</li><li><b>Part (b), 3 points.</b> Write the Fourier integral. Change the integration variable. Isolate the translation phase.</li><li><b>Part (c), 3 points.</b> Use the unit modulus. Show equality of the momentum distributions. Explain what a momentum-only detector cannot infer.</li><li><b>Part (d), 3 points.</b> Combine two coherent amplitudes. Obtain the cosine interference factor. Derive the momentum fringe spacing.</li></ul><h4>Alternative approach</h4><p>The chapter's unscaled transform equals <span class=\"fl-inline\">\\sqrt{2\\pi\\hbar}</span> times the amplitude used here. Multiplying its squared modulus by <span class=\"fl-inline\">dp/(2\\pi\\hbar)</span> gives exactly the same detector probabilities and fringe spacing.</p><h4>Common errors</h4><p>Translating both copies by the same distance changes only their common momentum phase. The separation of the two copies sets the fringe spacing.</p>"
 },
 "FRQ-08": {
  "page": 29,
  "why": "<p><b>(a)</b> The position-space kick is <span class=\"fl-inline\">\\psi'(x)=e^{ip_0x/\\hbar}\\psi(x)</span>. It leaves <span class=\"fl-inline\">|\\psi(x)|^2</span> unchanged at the instant of application. Reversing the impulse gives the inverse factor.</p><p><b>(b)</b> Combine the kick phase with the projection phase,</p><span class=\"fl-display\">\\phi'(p)=\\int e^{-i(p-p_0)x/\\hbar}\\psi(x)\\,dx</span><span class=\"fl-display\">=\\phi(p-p_0).</span><p>A feature formerly at <span class=\"fl-inline\">p_c</span> now occurs at <span class=\"fl-inline\">p_c+p_0</span>.</p><p><b>(c)</b> Set <span class=\"fl-inline\">u=p-p_0</span>. The new probability element is <span class=\"fl-inline\">|\\phi(u)|^2du/(2\\pi\\hbar)</span> and integrates to one. The new mean is</p><span class=\"fl-display\">\\langle p\\rangle'=\\int(u+p_0)|\\phi(u)|^2\\frac{du}{2\\pi\\hbar}</span><span class=\"fl-display\">=\\langle p\\rangle+p_0.</span><p>The variance stays the same because deviations from the mean are unchanged.</p><p><b>(d)</b> For equal coherent alternatives the output amplitude is proportional to <span class=\"fl-inline\">e^{ip_0x/\\hbar}\\psi(x)+e^{-ip_0x/\\hbar}\\psi(x)</span>. Its squared modulus contains a term proportional to <span class=\"fl-inline\">\\cos(2p_0x/\\hbar)</span>. An equal incoherent mixture instead averages the two position probabilities, giving <span class=\"fl-inline\">|\\psi(x)|^2</span> immediately after the kick. Randomizing the relative phase eliminates the fringes.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Write the unitary multiplier. Choose the sign for a positive kick. Check the immediate position density.</li><li><b>Part (b), 3 points.</b> Substitute into the transform. Combine exponents. Identify the shift direction.</li><li><b>Part (c), 3 points.</b> Show normalization by substitution. Calculate the shifted mean. Check the unchanged variance.</li><li><b>Part (d), 3 points.</b> Superpose the alternatives coherently. Extract the interference term. Compare with the incoherent average.</li></ul><h4>Alternative approach</h4><p>Apply <span class=\"fl-inline\">-i\\hbar\\partial_x</span> to the kicked state. Differentiating the phase produces the additional <span class=\"fl-inline\">p_0</span> in the momentum mean.</p><h4>Common errors</h4><p>Opposite kicks along coherent alternatives are added as amplitudes. Opposite kicks applied in succession multiply to the identity.</p>"
 },
 "FRQ-09": {
  "page": 29,
  "why": "<p><b>(a)</b> Take <span class=\"fl-inline\">\\sigma&gt;0</span> as the position standard deviation and center the packet at zero. For <span class=\"fl-inline\">\\psi(x)=K e^{-x^2/(4\\sigma^2)}</span> the unit norm gives <span class=\"fl-inline\">1=|K|^2\\sqrt{2\\pi}\\sigma</span>. Choose</p><span class=\"fl-display\">K=(2\\pi\\sigma^2)^{-1/4}.</span><p>The probability density then has variance <span class=\"fl-inline\">\\sigma^2</span>.</p><p><b>(b)</b> Complete the square in the exponent of the Fourier transform,</p><span class=\"fl-display\">-\\frac{x^2}{4\\sigma^2}-\\frac{ipx}{\\hbar}</span><span class=\"fl-display\">=-\\frac{(x+2i\\sigma^2p/\\hbar)^2}{4\\sigma^2}-\\frac{\\sigma^2p^2}{\\hbar^2}.</span><p>The Gaussian integral gives <span class=\"fl-inline\">\\phi(p)=2\\sqrt\\pi\\,\\sigma K e^{-\\sigma^2p^2/\\hbar^2}</span>. Comparing <span class=\"fl-inline\">|\\phi|^2</span> with <span class=\"fl-inline\">e^{-p^2/(2\\Delta p^2)}</span> yields <span class=\"fl-inline\">\\Delta p=\\hbar/(2\\sigma)</span>.</p><p><b>(c)</b> Multiplication gives <span class=\"fl-inline\">\\Delta x\\Delta p=\\sigma\\,\\hbar/(2\\sigma)=\\hbar/2</span>. Moving the factor <span class=\"fl-inline\">1/\\sqrt{2\\pi\\hbar}</span> to the forward transform changes its height and the associated measure but leaves the physical width unchanged.</p><p><b>(d)</b> Multiplying by <span class=\"fl-inline\">e^{ip_0x/\\hbar}</span> sends <span class=\"fl-inline\">\\phi(p)</span> to <span class=\"fl-inline\">\\phi(p-p_0)</span>, increasing the mean by <span class=\"fl-inline\">p_0</span>. Both widths remain fixed. A quadratic phase <span class=\"fl-inline\">e^{iax^2}</span> would add <span class=\"fl-inline\">4a^2\\hbar^2\\sigma^2</span> to the momentum variance even with the same position density.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Put the specified width in the squared amplitude. Perform the normalization integral. Obtain the amplitude constant.</li><li><b>Part (b), 3 points.</b> Complete the Fourier square. Give the transformed Gaussian. Read the width from the squared amplitude.</li><li><b>Part (c), 3 points.</b> Use the normalized position width. Multiply the two standard deviations. Identify saturation of the uncertainty bound.</li><li><b>Part (d), 3 points.</b> Translate the momentum amplitude. Identify the new mean. Preserve both widths under the linear phase.</li></ul><h4>Alternative approach</h4><p>Calculate the second moment using <span class=\"fl-inline\">\\langle p^2\\rangle=\\hbar^2\\int|\\partial_x\\psi|^2dx</span> for the decaying Gaussian and check the mean separately.</p><h4>Common errors</h4><p>A Gaussian-looking position density alone does not guarantee minimum uncertainty. The spatial phase affects momentum measurements.</p>"
 },
 "FRQ-10": {
  "page": 30,
  "why": "<p><b>(a)</b> An explicit unit-area family with width <span class=\"fl-inline\">s&gt;0</span> is</p><span class=\"fl-display\">g_s(x)=\\frac{1}{\\sqrt{2\\pi}s}e^{-(x-a)^2/(2s^2)}.</span><p>As <span class=\"fl-inline\">s\\to0^+</span> it tends to <span class=\"fl-inline\">\\delta(x-a)</span> in the distributional sense. The limit describes action on test functions.</p><p><b>(b)</b> Put <span class=\"fl-inline\">u=(x-a)/s</span>. For a smooth compactly supported test function,</p><span class=\"fl-display\">\\int f(x)g_s(x)\\,dx</span><span class=\"fl-display\">=\\int f(a+su)\\frac{e^{-u^2/2}}{\\sqrt{2\\pi}}\\,du\\to f(a).</span><p>The odd term integrates to zero. The leading correction is <span class=\"fl-inline\">s^2 f''(a)/2</span> for a sufficiently smooth test function.</p><p><b>(c)</b> The Gaussian integral gives <span class=\"fl-inline\">\\int g_s dx=1</span> for all <span class=\"fl-inline\">s</span>. The peak <span class=\"fl-inline\">1/(\\sqrt{2\\pi}s)</span> grows inversely with width. Both the approximants and the limiting position delta have units <span class=\"fl-inline\">L^{-1}</span>.</p><p><b>(d)</b> Squaring at finite <span class=\"fl-inline\">s</span> gives</p><span class=\"fl-display\">\\int g_s^2dx=\\frac{\\sqrt{\\pi}s}{2\\pi s^2}=\\frac{1}{2\\sqrt\\pi s}.</span><p>This diverges. Even though different unit-area peaks may give the same delta limit, their squared integrals can depend on the chosen shape. The limiting delta has no ordinary distributional square from this construction.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define a normalized narrowing sequence. Identify its center and width. State distributional convergence.</li><li><b>Part (b), 3 points.</b> Change variables. Use the normalized weight. Obtain the sifting result.</li><li><b>Part (c), 3 points.</b> Verify unit area. Track peak height. Determine the units.</li><li><b>Part (d), 3 points.</b> Integrate the squared approximation. Identify the divergence. Explain why squaring is not justified by distributional convergence.</li></ul><h4>Alternative approach</h4><p>Use a unit-area box of width <span class=\"fl-inline\">s</span> centered at <span class=\"fl-inline\">a</span>. Its average also tends to <span class=\"fl-inline\">f(a)</span>, while the integral of its square is <span class=\"fl-inline\">1/s</span>.</p><h4>Common errors</h4><p>A normalized wavefunction has a unit integral of its squared magnitude. These delta approximations are instead normalized to unit area before squaring.</p>"
 },
 "FRQ-11": {
  "page": 31,
  "why": "<p><b>(a)</b> In the position convention <span class=\"fl-inline\">\\psi(x)=\\langle x|\\psi\\rangle</span>, the continuum resolution is</p><span class=\"fl-display\">I=\\int |x\\rangle\\langle x|\\,dx,</span><p>so <span class=\"fl-inline\">|\\psi\\rangle=\\int|x\\rangle\\psi(x)\\,dx</span> for a normalizable wave packet.</p><p><b>(b)</b> Multiply by <span class=\"fl-inline\">\\langle x'|</span> and use the position overlap,</p><span class=\"fl-display\">\\langle x'|\\psi\\rangle=\\int \\delta(x'-x)\\psi(x)\\,dx</span><span class=\"fl-display\">=\\psi(x').</span><p>Repeating the expansion yields the same state. The second delta simply collapses the extra integration.</p><p><b>(c)</b> An exact position ket is a generalized basis vector. Its overlap acquires meaning under integration, and evaluating <span class=\"fl-inline\">\\delta(0)</span> cannot give an ordinary unit norm. A physical packet assigns a finite probability to a finite detector interval.</p><p><b>(d)</b> Let <span class=\"fl-inline\">g(y|x)\\ge0</span> be the detector density for reported <span class=\"fl-inline\">y</span> at true <span class=\"fl-inline\">x</span>, with <span class=\"fl-inline\">\\int g(y|x)dy=1</span>. The positive measurement operator density and predicted result are</p><span class=\"fl-display\">M_y=\\int g(y|x)|x\\rangle\\langle x|\\,dx,</span><span class=\"fl-display\">p(y)=\\int g(y|x)|\\psi(x)|^2dx.</span><p>Integrating <span class=\"fl-inline\">M_y</span> over outcomes gives <span class=\"fl-inline\">I</span>. For an inefficient detector include a missed-event outcome, and integrate <span class=\"fl-inline\">p(y)</span> over each reported bin.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the coefficient. Write the identity with the position measure. Expand the state.</li><li><b>Part (b), 3 points.</b> Project at the requested position. Insert the distributional overlap. Reconstruct the coefficient.</li><li><b>Part (c), 3 points.</b> Distinguish basis kets from packets. Explain the delta under integration. Relate the interpretation to a finite interval.</li><li><b>Part (d), 3 points.</b> Specify a finite response. Obtain the measured density or bin probability. Verify completeness including missing outcomes as needed.</li></ul><h4>Alternative approach</h4><p>Use indicator functions of disjoint position bins covering the line. Their integrated projectors sum to the identity and reproduce ordinary bin probabilities.</p><h4>Common errors</h4><p>Summing amplitudes across a detector bin before squaring would describe a different measurement, sensitive to relative phases inside the bin.</p>"
 },
 "FRQ-12": {
  "page": 32,
  "why": "<p><b>(a)</b> Cartesian coordinates label the position ket. The overlap factors into three one-dimensional distributions,</p><span class=\"fl-display\">\\langle\\mathbf r'|\\mathbf r\\rangle=\\delta^{(3)}(\\mathbf r-\\mathbf r')</span><span class=\"fl-display\">=\\delta(x-x')\\delta(y-y')\\delta(z-z').</span><p><b>(b)</b> With <span class=\"fl-inline\">d^3r=dx\\,dy\\,dz</span>, first perform the <span class=\"fl-inline\">x</span> integral to obtain <span class=\"fl-inline\">f(x',y,z)</span>. The other two deltas successively replace <span class=\"fl-inline\">y</span> and <span class=\"fl-inline\">z</span>, giving</p><span class=\"fl-display\">\\int f(\\mathbf r)\\delta^{(3)}(\\mathbf r-\\mathbf r')d^3r=f(\\mathbf r').</span><p><b>(c)</b> Since the overlap integrates to one over volume, its units are <span class=\"fl-inline\">L^{-3}</span>. A normalized three-dimensional packet has <span class=\"fl-inline\">|\\psi|^2</span> in the same units and <span class=\"fl-inline\">\\psi</span> in <span class=\"fl-inline\">L^{-3/2}</span>.</p><p><b>(d)</b> Away from the origin and angular coordinate singularities the volume element is <span class=\"fl-inline\">r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\varphi</span>. The delta therefore becomes</p><span class=\"fl-display\">\\frac{\\delta(r-r')\\delta(\\theta-\\theta')\\delta(\\varphi-\\varphi')}{r^2\\sin\\theta}.</span><p>Take the azimuthal delta periodically. Multiplying by the volume element cancels the denominator and leaves the same three sifting operations, now in spherical coordinates.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the position overlap. Include all coordinate differences. Multiply the independent delta factors.</li><li><b>Part (b), 3 points.</b> Use the Cartesian volume measure. Apply the one-coordinate sifting rule. Recover the function of all three primed coordinates.</li><li><b>Part (c), 3 points.</b> Give the volume dimension. Infer the delta dimension. Distinguish density and wavefunction units.</li><li><b>Part (d), 3 points.</b> Give the spherical Jacobian. Insert its reciprocal in the delta. Verify the sifting property in the new coordinates.</li></ul><h4>Alternative approach</h4><p>Use <span class=\"fl-inline\">u=\\cos\\theta</span> as angular coordinate and integrate with <span class=\"fl-inline\">r^2dr\\,du\\,d\\varphi</span> in increasing <span class=\"fl-inline\">u</span>. The angular delta is then <span class=\"fl-inline\">\\delta(u-u')</span>.</p><h4>Common errors</h4><p>The reciprocal Jacobian belongs to the representation of the delta. Including the volume factor twice would weight identical physical points differently.</p>"
 },
 "FRQ-13": {
  "page": 33,
  "why": "<p><b>(a)</b> For two distinguishable particles on a line let <span class=\"fl-inline\">\\rho(x,y)=|\\psi(x,y)|^2</span>. The probability of detection in small bins is <span class=\"fl-inline\">\\rho(x,y)\\,dx\\,dy</span>. Integrate out whichever outcome is ignored,</p><span class=\"fl-display\">\\rho_1(x)=\\int \\rho(x,y)\\,dy,\\quad \\rho_2(y)=\\int\\rho(x,y)\\,dx.</span><p>Normalization makes each marginal integrate to one.</p><p><b>(b)</b> A product <span class=\"fl-inline\">\\psi(x,y)=u(x)v(y)</span> requires</p><span class=\"fl-display\">\\psi(x,y)\\psi(x',y')=\\psi(x,y')\\psi(x',y)</span><p>for all sampled pairs. A violation means the amplitude table has a nonzero two-by-two minor and cannot have rank one. Check complex amplitudes since a nonseparable phase can hide in a factorized probability density.</p><p><b>(c)</b> For a first detection at <span class=\"fl-inline\">x=a</span> with <span class=\"fl-inline\">\\rho_1(a)&gt;0</span> the conditional density is</p><span class=\"fl-display\">\\rho_{2|1}(y|a)=\\frac{|\\psi(a,y)|^2}{\\rho_1(a)}.</span><p>Its integral over <span class=\"fl-inline\">y</span> is one. For a finite first bin integrate the numerator and denominator over that bin before dividing.</p><p><b>(d)</b> A distant observer without the first result sees</p><span class=\"fl-display\">\\int \\rho_1(a)\\rho_{2|1}(y|a)\\,da=\\rho_2(y).</span><p>More generally, a complete local measurement has operators <span class=\"fl-inline\">M_j</span> with <span class=\"fl-inline\">\\sum_j M_j^\\dagger M_j=I</span>. Summing the joint probabilities for a remote projector <span class=\"fl-inline\">P</span> gives <span class=\"fl-inline\">\\langle I\\otimes P\\rangle</span> regardless of that local measurement. Selecting a conditional subset requires the first record.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Define the joint density and measure. Obtain both marginal densities. Check normalization.</li><li><b>Part (b), 3 points.</b> State the product form. Test rank or cross products. Explain why the phase matters.</li><li><b>Part (c), 3 points.</b> Select the relevant slice. Normalize with the first marginal. Check the conditional norm.</li><li><b>Part (d), 3 points.</b> Average all outcomes. Recover the remote marginal. Explain why local sorting cannot transmit a chosen signal.</li></ul><h4>Alternative approach</h4><p>Expand the pure state in orthonormal product bases. More than one nonzero Schmidt coefficient also demonstrates nonseparability.</p><h4>Common errors</h4><p>An outcome-dependent conditional distribution does not determine what a distant observer sees before the records are compared.</p>"
 },
 "FRQ-14": {
  "page": 34,
  "why": "<p><b>(a)</b> In the continuous position basis, a local scalar potential has kernel</p><span class=\"fl-display\">\\langle x|V|x'\\rangle=V(x)\\delta(x-x').</span><p>The factor <span class=\"fl-inline\">\\delta(x-x')</span> confines the action to equal positions and provides inverse-length units.</p><p><b>(b)</b> Insert a position identity to act on a packet. The delta selects <span class=\"fl-inline\">x'=x</span>,</p><span class=\"fl-display\">\\int V(x)\\delta(x-x')\\psi(x')\\,dx'=V(x)\\psi(x).</span><p>Thus the action at each point depends on the wavefunction there.</p><p><b>(c)</b> The kinetic kernel is <span class=\"fl-inline\">-(\\hbar^2/2m)\\partial_x^2\\delta(x-x')</span>. Take the <span class=\"fl-inline\">x</span> derivatives outside the <span class=\"fl-inline\">x'</span> integral. Combining the actions gives</p><span class=\"fl-display\">i\\hbar\\partial_t\\psi=-\\frac{\\hbar^2}{2m}\\partial_x^2\\psi+V(x)\\psi.</span><p>With real <span class=\"fl-inline\">V</span> and suitable self-adjoint boundary conditions the evolution preserves the norm.</p><p><b>(d)</b> A nonlocal term contributes <span class=\"fl-inline\">\\int W(x,x')\\psi(x')dx'</span>. For example <span class=\"fl-inline\">W(x,x')=\\lambda f(x)f^*(x')</span> with real <span class=\"fl-inline\">\\lambda</span> and normalized <span class=\"fl-inline\">f</span> acts as <span class=\"fl-inline\">\\lambda f(x)\\langle f|\\psi\\rangle</span>. It samples a range of positions but still obeys <span class=\"fl-inline\">W(x,x')=W^*(x',x)</span>.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> State the position representation. Include the potential factor. Include the position delta.</li><li><b>Part (b), 3 points.</b> Write the kernel integral. Perform the sifting. Recover multiplication.</li><li><b>Part (c), 3 points.</b> Use the signed kinetic kernel. Apply the derivatives in the correct coordinate. Combine both pieces into the evolution equation.</li><li><b>Part (d), 3 points.</b> Give the nonlocal integral. Explain its dependence on other positions. State the Hermitian symmetry test.</li></ul><h4>Alternative approach</h4><p>Evaluate matrix elements between test functions and integrate the kinetic term by parts. Boundary terms must vanish or cancel on the chosen domain.</p><h4>Common errors</h4><p>A derivative of a delta can still describe a local differential operator. A broad kernel also need not cause probability loss.</p>"
 },
 "FRQ-15": {
  "page": 34,
  "why": "<p><b>(a)</b> With <span class=\"fl-inline\">\\mathbf r=\\mathbf r_1-\\mathbf r_2</span> and joint amplitude <span class=\"fl-inline\">\\Psi(\\mathbf r_1,\\mathbf r_2,t)</span>, the equation is</p><span class=\"fl-display\">i\\hbar\\partial_t\\Psi=-\\frac{\\hbar^2}{2m_1}\\nabla_1^2\\Psi</span><span class=\"fl-display\">\\qquad{}-\\frac{\\hbar^2}{2m_2}\\nabla_2^2\\Psi+U(\\mathbf r)\\Psi.</span><p>Each Laplacian differentiates only its own particle's coordinates.</p><p><b>(b)</b> Insert <span class=\"fl-inline\">\\Psi=u(\\mathbf r_1,t)v(\\mathbf r_2,t)</span> and divide by <span class=\"fl-inline\">uv</span> wherever nonzero. The time and kinetic terms split into separate functions of the two particles. A general <span class=\"fl-inline\">U(\\mathbf r_1-\\mathbf r_2)</span> cannot be written as their sum, so a product of independent particle solutions generally fails.</p><p><b>(c)</b> Put <span class=\"fl-inline\">M=m_1+m_2</span> and define</p><span class=\"fl-display\">\\mathbf R=\\frac{m_1\\mathbf r_1+m_2\\mathbf r_2}{M},\\qquad \\mu=\\frac{m_1m_2}{M}.</span><p>The gradients become <span class=\"fl-inline\">\\nabla_1=(m_1/M)\\nabla_R+\\nabla_r</span> and <span class=\"fl-inline\">\\nabla_2=(m_2/M)\\nabla_R-\\nabla_r</span>. The mixed terms cancel, leaving</p><span class=\"fl-display\">H=-\\frac{\\hbar^2}{2M}\\nabla_R^2-\\frac{\\hbar^2}{2\\mu}\\nabla_r^2+U(\\mathbf r).</span><p>The center moves freely. Total momentum is conserved, and equal masses <span class=\"fl-inline\">m</span> give <span class=\"fl-inline\">\\mu=m/2</span>.</p><p><b>(d)</b> For a normalized state, integrating <span class=\"fl-inline\">|\\Psi(\\mathbf R,\\mathbf r,t)|^2</span> over <span class=\"fl-inline\">d^3R</span> gives the density of the separation vector. A narrow distribution of relative separations can persist even if the center-of-mass packet is broad. Paired position measurements can reveal that correlation.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Specify the joint amplitude. Write the two mass-dependent kinetic terms. Include the separation-dependent interaction.</li><li><b>Part (b), 3 points.</b> Try the product. Separate its derivative terms. Identify the obstructing coordinate dependence.</li><li><b>Part (c), 3 points.</b> Define center and relative coordinates. Derive the two masses and cancel mixed derivatives. Identify free center motion and the relative problem.</li><li><b>Part (d), 3 points.</b> Choose a joint observable. Specify the relevant marginal. Explain how to detect the correlation.</li></ul><h4>Alternative approach</h4><p>Write the kinetic energy in terms of total momentum and <span class=\"fl-inline\">\\mathbf p=\\mu(\\mathbf p_1/m_1-\\mathbf p_2/m_2)</span>. The coefficients of the two squares are <span class=\"fl-inline\">1/(2M)</span> and <span class=\"fl-inline\">1/(2\\mu)</span>.</p><h4>Common errors</h4><p>A wavefunction separable in center and relative coordinates may still describe entangled individual particles. The choice of coordinates matters.</p>"
 },
 "FRQ-16": {
  "page": 35,
  "why": "<p><b>(a)</b> Write <span class=\"fl-inline\">\\psi(x,t)=a(x)T(t)</span> for a time-independent potential. Divide the Schrödinger equation by <span class=\"fl-inline\">aT</span> away from nodes,</p><span class=\"fl-display\">i\\hbar\\frac{\\dot T}{T}=-\\frac{\\hbar^2}{2m}\\frac{a''}{a}+V(x).</span><p>Each side depends on a different variable, so both equal a constant <span class=\"fl-inline\">E</span>. With <span class=\"fl-inline\">T(0)=1</span>, <span class=\"fl-inline\">T(t)=e^{-iEt/\\hbar}</span>.</p><p><b>(b)</b> Multiplying the spatial equation by <span class=\"fl-inline\">a</span> gives a form that also holds at nodes,</p><span class=\"fl-display\">-\\frac{\\hbar^2}{2m}a''+Va=Ea,</span><span class=\"fl-display\">a''=\\frac{2m}{\\hbar^2}(V-E)a.</span><p>The sign of <span class=\"fl-inline\">V-E</span> controls the local curvature for a real solution.</p><p><b>(c)</b> For amplitudes <span class=\"fl-inline\">c_1a_1</span> and <span class=\"fl-inline\">c_2a_2</span> the two diagonal density terms are constant. The cross term is</p><span class=\"fl-display\">2\\operatorname{Re}\\!\\left[c_1^*c_2 a_1^*a_2e^{-i(E_2-E_1)t/\\hbar}\\right].</span><p>Overlapping components can produce beats at angular frequency <span class=\"fl-inline\">|E_2-E_1|/\\hbar</span>. A single energy gives stationary density.</p><p><b>(d)</b> Add a constant <span class=\"fl-inline\">V_0</span> to the potential and every energy. Then <span class=\"fl-inline\">V-E</span> is unchanged and the whole wave gains <span class=\"fl-inline\">e^{-iV_0t/\\hbar}</span>. Densities, wave numbers, decay lengths and transition frequencies stay fixed. Changing the potential in only one region can instead alter wave matching.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Insert a separated product. Identify the common constant. Integrate the time equation.</li><li><b>Part (b), 3 points.</b> Recover the stationary eigenvalue equation. Isolate the second derivative. State the sign dependence.</li><li><b>Part (c), 3 points.</b> Evolve each component. Exhibit the interference term. Identify the observable beat frequency.</li><li><b>Part (d), 3 points.</b> Shift both potential and energies. Derive the common phase. Explain invariant observables.</li></ul><h4>Alternative approach</h4><p>A spectral expansion of the time-evolution operator gives each eigenstate the same time factor as direct separation.</p><h4>Common errors</h4><p>A stationary density does not mean the complex amplitude is constant in time. The phase of each component still evolves.</p>"
 },
 "FRQ-17": {
  "page": 36,
  "why": "<p><b>(a)</b> Define <span class=\"fl-inline\">k=\\sqrt{2mE}/\\hbar</span> and choose unit incident amplitude. There is no incoming wave from the right. The three spatial solutions are</p><span class=\"fl-display\">a_L=e^{ikx}+r e^{-ikx},</span><span class=\"fl-display\">a_B=C e^{\\kappa x}+D e^{-\\kappa x},</span><span class=\"fl-display\">a_R=t e^{ik(x-L)}.</span><p>Both exponentials are allowed on the finite interior interval.</p><p><b>(b)</b> Inside the barrier <span class=\"fl-inline\">a_B''=2m(V_0-E)a_B/\\hbar^2</span>, so</p><span class=\"fl-display\">\\kappa=\\frac{\\sqrt{2m(V_0-E)}}{\\hbar}.</span><p>It has units of inverse length. The amplitude of a single decaying term falls by a factor <span class=\"fl-inline\">e</span> over <span class=\"fl-inline\">1/\\kappa</span>.</p><p><b>(c)</b> Match <span class=\"fl-inline\">a,a'</span> at both ends. Propagating <span class=\"fl-inline\">(a_R,a_R')=(t,ikt)</span> backward to zero gives</p><span class=\"fl-display\">1+r=t[\\cosh u-i(k/\\kappa)\\sinh u],</span><span class=\"fl-display\">1-r=t[\\cosh u+i(\\kappa/k)\\sinh u],</span><p>where <span class=\"fl-inline\">u=\\kappa L</span>. Adding and taking the squared modulus gives</p><span class=\"fl-display\">T=|t|^2=\\left[1+\\frac{V_0^2\\sinh^2u}{4E(V_0-E)}\\right]^{-1}.</span><p>This is nonzero for finite width. Equal exterior speeds and real potential give <span class=\"fl-inline\">|r|^2+T=1</span>.</p><p><b>(d)</b> For <span class=\"fl-inline\">u\\gg1</span>, <span class=\"fl-inline\">\\sinh u\\simeq e^u/2</span>. Consequently</p><span class=\"fl-display\">T\\simeq\\frac{16E(V_0-E)}{V_0^2}e^{-2\\kappa L}.</span><p>A plot of <span class=\"fl-inline\">\\ln T</span> against width then has slope <span class=\"fl-inline\">-2\\kappa</span> at fixed incident energy.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Include the reflected wave. Keep both interior solutions. Impose the outgoing condition on the right.</li><li><b>Part (b), 3 points.</b> Use the positive curvature coefficient. Define the positive decay constant. Interpret the length.</li><li><b>Part (c), 3 points.</b> Match both interfaces. Relate finite evanescent amplitude to the outgoing wave. Verify nonzero flux with conservation.</li><li><b>Part (d), 3 points.</b> State the thick-barrier limit. Obtain the probability exponent. Interpret its width dependence.</li></ul><h4>Alternative approach</h4><p>A transfer matrix across the barrier gives the same flux ratio. Any shift of the transmitted reference plane changes only the phase of <span class=\"fl-inline\">t</span>.</p><h4>Common errors</h4><p>Rejecting a growing exponential is justified on an unbounded exterior where it diverges. A finite barrier generally requires both terms to match the two interfaces.</p>"
 },
 "FRQ-18": {
  "page": 37,
  "why": "<p><b>(a)</b> Set <span class=\"fl-inline\">k=\\sqrt{2m(E+V_0)}/\\hbar</span> and <span class=\"fl-inline\">\\kappa=\\sqrt{-2mE}/\\hbar</span>. Inside the well use a combination of <span class=\"fl-inline\">\\cos kx</span> and <span class=\"fl-inline\">\\sin kx</span>. Outside retain only the tails proportional to <span class=\"fl-inline\">e^{-\\kappa |x|}</span>, with left and right coefficients fixed by parity.</p><p><b>(b)</b> Since the potential is even, choose states with definite parity. Even states obey <span class=\"fl-inline\">u'(0)=0</span> and have cosine interiors. Odd states obey <span class=\"fl-inline\">u(0)=0</span> and have sine interiors. Solve on the right half-line and extend with the corresponding sign.</p><p><b>(c)</b> Continuity of <span class=\"fl-inline\">u</span> and <span class=\"fl-inline\">u'</span> at <span class=\"fl-inline\">x=a</span> makes the interior logarithmic derivative equal to the exterior value <span class=\"fl-inline\">-\\kappa</span>. This yields</p><span class=\"fl-display\">k\\tan(ka)=\\kappa\\quad\\text{(even)},</span><span class=\"fl-display\">-k\\cot(ka)=\\kappa\\quad\\text{(odd)}.</span><p>Because <span class=\"fl-inline\">k^2+\\kappa^2=2mV_0/\\hbar^2</span>, both scales depend on one trial energy. Only isolated roots satisfy either condition. Interior node count orders the levels.</p><p><b>(d)</b> Reducing depth at fixed width raises bound levels toward zero. The least bound excited state reaches the continuum first. Its length <span class=\"fl-inline\">1/\\kappa</span> grows, so a numerical calculation needs a larger exterior region. This one-dimensional attractive square well retains an even ground state for every positive depth, approaching threshold as the depth vanishes.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use the interior oscillation scale. Obtain the real exterior decay scale. Discard growing exterior components.</li><li><b>Part (b), 3 points.</b> Invoke reflection symmetry. Give the even boundary data and function. Give the odd boundary data and function.</li><li><b>Part (c), 3 points.</b> Match the logarithmic derivative. Derive the even condition. Derive the odd condition and explain isolated roots.</li><li><b>Part (d), 3 points.</b> Track levels toward threshold. Identify the order of loss of excited states. Describe the growing tail and weak-well limit.</li></ul><h4>Alternative approach</h4><p>Plot the two dimensionless parity equations with <span class=\"fl-inline\">z=ka</span> and <span class=\"fl-inline\">\\kappa a=\\sqrt{2mV_0a^2/\\hbar^2-z^2}</span>. Count true intersections on continuous branches.</p><h4>Common errors</h4><p>A tangent or cotangent pole can produce a sign change without a root. Check the original matching residual and rule out a growing tail.</p>"
 },
 "FRQ-19": {
  "page": 38,
  "why": "<p><b>(a)</b> Choose <span class=\"fl-inline\">u(0)=1,u'(0)=0</span> for an even state, or <span class=\"fl-inline\">u(0)=0,u'(0)=1</span> for an odd state. The parity condition fixes one entry. The other only sets an arbitrary nonzero scale for the homogeneous equation.</p><p><b>(b)</b> For trial <span class=\"fl-inline\">E</span>, integrate <span class=\"fl-inline\">u''=2m(V-E)u/\\hbar^2</span> outward. Also integrate a decaying exterior solution <span class=\"fl-inline\">v</span> inward from well beyond the turning point. At a meeting point <span class=\"fl-inline\">x_m</span> form</p><span class=\"fl-display\">F(E)=u(x_m)v'(x_m)-u'(x_m)v(x_m).</span><p>A zero makes the solution vectors proportional. Scan for sign-changing brackets with consistent initial signs and refine by bisection. This residual avoids dividing by a wavefunction at its nodes.</p><p><b>(c)</b> Reduce the step size and extend the exterior cutoff independently. Normalize the matched state on the full domain, check the parity and count its nodes. Evaluate the differential residual <span class=\"fl-inline\">Hu-Eu</span> with an independent stencil or on a refined mesh.</p><p><b>(d)</b> A near miss can appear to decay before a tiny growing component dominates farther out. A credible eigenvalue stays stable under both refinements with a small matching residual. Rescaling the trial vector prevents overflow but cannot remove the unwanted branch. In finite precision even a well-resolved outward shot eventually accumulates growing contamination.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Use symmetry about zero. Specify the even initial data. Specify the odd data up to scale.</li><li><b>Part (b), 3 points.</b> Evolve trial energies. Define a decaying-tail mismatch. Bracket and refine a root.</li><li><b>Part (c), 3 points.</b> Test mesh convergence. Test the exterior cutoff. Check a normalized residual and the state label.</li><li><b>Part (d), 3 points.</b> Explain the growing component. Require a stable energy and small mismatch. Recognize numerical contamination.</li></ul><h4>Alternative approach</h4><p>Integrate from the two ends and match the solutions at an interior point. When parity is unavailable this also works for asymmetric wells.</p><h4>Common errors</h4><p>Setting both initial values to zero selects the trivial solution. A small amplitude at one arbitrary endpoint alone is insufficient evidence of a bound state.</p>"
 },
 "FRQ-20": {
  "page": 39,
  "why": "<p><b>(a)</b> Let both asymptotes equal <span class=\"fl-inline\">V_\\infty</span> and assume a regular well with ordinary short-range deviations from that value. For <span class=\"fl-inline\">E&lt;V_\\infty</span> only solutions decaying at both ends can be bound. For <span class=\"fl-inline\">E&gt;V_\\infty</span> the real asymptotic wave number <span class=\"fl-inline\">k=\\sqrt{2m(E-V_\\infty)}/\\hbar</span> admits a continuum of scattering energies. The threshold itself needs separate analysis.</p><p><b>(b)</b> A bound state can satisfy <span class=\"fl-inline\">\\int|u|^2dx=1</span>. A scattering eigenstate extends to infinity. Use momentum-delta normalization or fix the incident flux, and superpose modes for a normalizable traveling packet.</p><p><b>(c)</b> For a mode of amplitude <span class=\"fl-inline\">A</span> and group velocity <span class=\"fl-inline\">v</span>, <span class=\"fl-inline\">J=v|A|^2</span>. With unit incident amplitude the ratios are</p><span class=\"fl-display\">R=-J_r/J_i=|r|^2,</span><span class=\"fl-display\">T=J_t/J_i=\\frac{|v_t|}{|v_i|}|t|^2.</span><p>Here the two exterior speeds are equal. A real elastic one-channel problem gives <span class=\"fl-inline\">R+T=1</span>.</p><p><b>(d)</b> A resonance appears at scattering energies where amplitude can remain concentrated near the well temporarily. For an isolated pole <span class=\"fl-inline\">E_R-i\\Gamma/2</span> the survival probability in the exponential regime behaves as <span class=\"fl-inline\">e^{-\\Gamma t/\\hbar}</span>, giving <span class=\"fl-inline\">\\tau\\simeq\\hbar/\\Gamma</span>. The finite width signals escape. A true stationary bound ket retains its localized probability.</p>",
  "review": "<p>Award one point per criterion, up to three per part and 12 overall.</p><ul><li><b>Part (a), 3 points.</b> Compare energy with the exterior value. Impose two-sided decay below threshold. Explain the continuum above threshold.</li><li><b>Part (b), 3 points.</b> Normalize a bound state. Explain why a scattering plane wave has no finite unit norm. Give an appropriate scattering convention.</li><li><b>Part (c), 3 points.</b> Form signed current ratios. Include the speed weighting and its equal-speed limit. Check flux conservation.</li><li><b>Part (d), 3 points.</b> Identify the temporary enhancement. Relate width to lifetime. Distinguish escape from a normalizable stationary level.</li></ul><h4>Alternative approach</h4><p>Compare a localized pulse below threshold with the dwell time of a packet centered on a transmission resonance. Both spatial localization and escape must be assessed.</p><h4>Common errors</h4><p>Comparing only wave amplitudes omits channel speeds in unequal leads. An arbitrary shift of the energy reference also changes the threshold, so the sign of <span class=\"fl-inline\">E</span> alone is inconclusive.</p>"
 }
});
