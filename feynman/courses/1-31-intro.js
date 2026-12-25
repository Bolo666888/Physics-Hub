Feynman.add('1-31', 'intro', {
 "title": "Why does glass delay a light wave?",
 "model": true,
 "groups": [
  {
   "body": "<p>A beam enters a transparent material and emerges with a phase different from that of a beam traveling the same distance in vacuum. To understand the delay, let the electric field drive the charges in the material. Their motion produces a second field. The transmitted wave is the sum of that field and the incident one.</p>"
  },
  {
   "body": "<p>Model a charge <span class=\"fl-inline\">q</span> of mass <span class=\"fl-inline\">m</span> as displaced by <span class=\"fl-inline\">x</span> from a stable equilibrium. A restoring force brings it back, and a damping term removes energy. For a weak applied field use a linear equation with natural frequency <span class=\"fl-inline\">\\omega_0</span> and damping coefficient <span class=\"fl-inline\">\\gamma</span>.</p><span class=\"fl-display\">\\ddot x+\\gamma\\dot x+\\omega_0^2x=\\frac{q}{m}E(t).</span><p>Use the real part of <span class=\"fl-inline\">E_0e^{-i\\omega t}</span> for the field. A single time derivative brings down <span class=\"fl-inline\">-i\\omega</span> and a second derivative gives <span class=\"fl-inline\">-\\omega^2</span>. This fixes the steady complex amplitude of the displacement.</p><span class=\"fl-display\">X=\\frac{qE_0/m}{\\omega_0^2-\\omega^2-i\\gamma\\omega}.</span><p>The dipole moment is <span class=\"fl-inline\">qX</span>. The two factors of charge give <span class=\"fl-inline\">q^2</span>, so an electron moving opposite the applied field can still produce a dipole aligned with the field at low frequency.</p>",
   "heading": "Start with a bound charge"
  },
  {
   "body": "<p>Let <span class=\"fl-inline\">N</span> be the number of oscillators per unit volume in a dilute, uniform, nonmagnetic material. With the local driving field approximated by the macroscopic field, <span class=\"fl-inline\">P=NqX</span>. Define the susceptibility <span class=\"fl-inline\">\\chi</span> by <span class=\"fl-inline\">P=\\epsilon_0\\chi E_0</span>. Then</p><span class=\"fl-display\">\\chi(\\omega)=\\frac{Nq^2}{\\epsilon_0m}\\frac1{\\omega_0^2-\\omega^2-i\\gamma\\omega}.</span><p>To read the two components, multiply numerator and denominator by the complex conjugate of the denominator. The real numerator is proportional to <span class=\"fl-inline\">\\omega_0^2-\\omega^2</span> and changes sign at resonance. The imaginary numerator is proportional to <span class=\"fl-inline\">\\gamma\\omega</span> and remains positive for positive damping and frequency in this convention.</p><div class=\"fl-lab\"></div>",
   "heading": "Sum the dipoles in a small volume"
  },
  {
   "body": "<p>For a plane wave the macroscopic wave equation gives <span class=\"fl-inline\">k^2=(1+\\chi)\\omega^2/c^2</span>. Thus the complex index satisfies <span class=\"fl-inline\">n^2=1+\\chi</span>. In the dilute limit, expanding the square gives <span class=\"fl-inline\">n\\approx1+\\chi/2</span>. Its real part controls the phase accumulated per meter. Its imaginary part describes attenuation of a wave written as <span class=\"fl-inline\">e^{ikz-i\\omega t}</span>.</p><p>For example, a small real susceptibility of 0.04 gives <span class=\"fl-inline\">n\\approx1.02</span>. The frequency stays fixed across a stationary boundary, so the wavelength in the medium is about <span class=\"fl-inline\">1/1.02</span> times the vacuum wavelength. Different driving frequencies give different phase shifts, the source of dispersion.</p>",
   "heading": "Relate the response to a traveling wave"
  },
  {
   "body": "<p>In the oscillator model, why can energy transfer be large where the in-phase polarization crosses zero?</p>",
   "heading": "Try it yourself",
   "kind": "check",
   "answer": "<p>At resonance the displacement lags the drive by a quarter cycle. Differentiating advances its phase by a quarter cycle, placing the polarization current in phase with the electric field. Their product then has a large positive cycle average. The drive continually replaces energy removed by damping.</p>"
  }
 ]
});
