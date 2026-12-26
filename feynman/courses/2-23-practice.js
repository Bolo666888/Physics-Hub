Feynman.add('2-23', 'practice', {
 "questions": [
  {
   "id": "MCQ-01",
   "page": 4,
   "prompt": "<p>Why can a lumped component model fail when its size becomes comparable to the wavelength?</p>",
   "choices": [
    "Ohm's law must fail locally in every conducting part.",
    "Fixed material properties guarantee the same terminal response at all frequencies.",
    "The component's finite geometry stores distributed electric and magnetic energy and can radiate.",
    "The component can no longer be modeled unless it dissipates power."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-02",
   "page": 4,
   "prompt": "<p>In a good conductor with fixed permeability and conductivity, what happens to skin depth when angular frequency is multiplied by four?</p>",
   "choices": [
    "It is divided by two.",
    "It is multiplied by four.",
    "It is unchanged.",
    "It is divided by four."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-03",
   "page": 4,
   "prompt": "<p>A resistor is modeled by <span class=\"fl-inline\">R</span> in series with its lead inductance. How does its behavior change as frequency rises within this model?</p>",
   "choices": [
    "Increasingly inductive.",
    "Increasingly capacitive.",
    "Like a negative resistor.",
    "Exactly unchanged."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-04",
   "page": 4,
   "prompt": "<p>An inductor's interturn capacitance can produce what?</p>",
   "choices": [
    "A frequency-independent ideal inductance.",
    "Zero stored electric energy.",
    "A violation of passivity.",
    "A self-resonance above which terminal behavior may become capacitive."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-05",
   "page": 4,
   "prompt": "<p>Using <span class=\"fl-inline\">e^{i\\omega t}</span>, which impedance models a packaged capacitor with series resistance <span class=\"fl-inline\">R_s</span> and lead inductance <span class=\"fl-inline\">L_s</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">R_s+\\omega/(L_s C)</span>",
    "<span class=\"fl-inline\">R_s+i\\omega L_s+1/(i\\omega C)</span>",
    "<span class=\"fl-inline\">iC/\\omega+L_s</span>",
    "<span class=\"fl-inline\">R_s+i\\omega C+1/(i\\omega L_s)</span>"
   ],
   "section": "2"
  },
  {
   "id": "MCQ-06",
   "page": 5,
   "prompt": "<p>What is the lowest series self-resonant angular frequency of a capacitor <span class=\"fl-inline\">C</span> with lead inductance <span class=\"fl-inline\">L_s</span> and constant series resistance <span class=\"fl-inline\">R_s</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\omega_{\\rm sr}=L_s C</span>",
    "<span class=\"fl-inline\">\\omega_{\\rm sr}=C/L_s</span>",
    "<span class=\"fl-inline\">\\omega_{\\rm sr}=1/\\sqrt{L_s C}</span>",
    "<span class=\"fl-inline\">\\omega_{\\rm sr}=R_s C</span>"
   ],
   "section": "2"
  },
  {
   "id": "MCQ-07",
   "page": 5,
   "prompt": "<p>At series self-resonance, is stored energy necessarily zero?</p>",
   "choices": [
    "Yes, every field vanishes.",
    "Yes, because current must be zero.",
    "No. The electric and magnetic energies can be large even when the terminal reactance vanishes.",
    "Only magnetic energy is forbidden."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-08",
   "page": 5,
   "prompt": "<p>Which observation shows that one instantaneous voltage is inadequate to describe a whole capacitor plate?</p>",
   "choices": [
    "A low resistance measured across the metal at dc.",
    "A large applied voltage amplitude.",
    "A finite capacitance between the plates.",
    "Appreciable propagation phase across the plate."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-09",
   "page": 5,
   "prompt": "<p>What boundary condition must an electromagnetic cavity mode satisfy on a perfectly conducting wall?</p>",
   "choices": [
    "The normal electric field must vanish.",
    "The electric field must be uniform throughout the cavity.",
    "The tangential magnetic field must vanish.",
    "Its tangential component vanishes at the wall."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-10",
   "page": 5,
   "prompt": "<p>Why are the natural frequencies of a closed, finite, perfectly conducting vacuum cavity discrete?</p>",
   "choices": [
    "Only standing fields satisfying all wall boundary conditions are self-consistent.",
    "The vacuum wave speed can take only a discrete set of values.",
    "Energy conservation permits only discrete frequencies even without walls.",
    "Reflections erase phase information."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-11",
   "page": 6,
   "prompt": "<p>Besides the conducting wall conditions, what equations must the fields of a source-free vacuum cavity mode satisfy?</p>",
   "choices": [
    "Only the electrostatic equation for a scalar potential.",
    "Maxwell's curl equations and the two zero-divergence conditions.",
    "Independent wave equations with no relation between field components.",
    "The two zero-divergence conditions alone."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-12",
   "page": 6,
   "prompt": "<p>If every length of an ideal vacuum cavity doubles, how does each corresponding eigenfrequency change?</p>",
   "choices": [
    "It is halved.",
    "It doubles.",
    "It is unchanged.",
    "It becomes four times larger."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-13",
   "page": 6,
   "prompt": "<p>In an ideal cavity, what does a complete mode label identify, including polarization when needed?</p>",
   "choices": [
    "Only total stored energy.",
    "Only wall material.",
    "Only a source voltage.",
    "A spatial vector field pattern and its eigenfrequency."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-14",
   "page": 6,
   "prompt": "<p>What causes geometric degeneracy in a symmetric cavity?</p>",
   "choices": [
    "All fields become zero.",
    "Loss makes nearby resonance lines overlap.",
    "Different index arrangements can give the same squared wave number.",
    "A single pattern can oscillate with several amplitudes."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-15",
   "page": 6,
   "prompt": "<p>In a rectangular conducting cavity, can every nonnegative integer triple label a nonzero mode in both the TE and TM families relative to <span class=\"fl-inline\">z</span>?</p>",
   "choices": [
    "Yes, including the all-zero triple.",
    "No. The wall conditions and Maxwell equations impose family-specific restrictions.",
    "No. At least one index must be negative.",
    "Yes, provided at least one index is nonzero."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-16",
   "page": 7,
   "prompt": "<p>What does mode orthogonality allow in an ideal linear cavity?</p>",
   "choices": [
    "Concluding that different modal fields are perpendicular at every point.",
    "Omitting the wall conditions when constructing eigenmodes.",
    "Ruling out equal eigenfrequencies for distinct modes.",
    "Expanding a general field into independently evolving ideal modal amplitudes."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-17",
   "page": 7,
   "prompt": "<p>During a cycle of one undriven standing mode in a lossless cavity, how do electric and magnetic energies behave?</p>",
   "choices": [
    "Both vanish at all times.",
    "Only electric energy exists.",
    "They exchange while total field energy remains constant.",
    "Total energy grows without drive."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-18",
   "page": 7,
   "prompt": "<p>For one weakly damped mode with stored energy <span class=\"fl-inline\">U</span>, angular frequency <span class=\"fl-inline\">\\omega_0</span> and cycle-average power loss <span class=\"fl-inline\">P_{\\rm loss}</span>, what is the quality factor?</p>",
   "choices": [
    "<span class=\"fl-inline\">Q=P_{\\rm loss}/(\\omega_0 U)</span>",
    "<span class=\"fl-inline\">Q=\\omega_0 U/P_{\\rm loss}</span>",
    "<span class=\"fl-inline\">Q=U/P_{\\rm loss}</span>",
    "<span class=\"fl-inline\">Q=\\omega_0 U/(2\\pi P_{\\rm loss})</span>"
   ],
   "section": "5"
  },
  {
   "id": "MCQ-19",
   "page": 7,
   "prompt": "<p>For an isolated high-<span class=\"fl-inline\">Q</span> mode, how is the full angular-frequency width <span class=\"fl-inline\">\\Delta\\omega</span> between half-power points related to <span class=\"fl-inline\">Q</span> and <span class=\"fl-inline\">\\omega_0</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">\\Delta\\omega\\simeq\\omega_0/Q</span>",
    "<span class=\"fl-inline\">\\Delta\\omega\\simeq Q\\omega_0</span>",
    "<span class=\"fl-inline\">\\Delta\\omega\\simeq\\omega_0/(2Q)</span>",
    "<span class=\"fl-inline\">\\Delta\\omega\\simeq Q/\\omega_0</span>"
   ],
   "section": "5"
  },
  {
   "id": "MCQ-20",
   "page": 7,
   "prompt": "<p>After the drive is removed, how does the stored energy of a single weakly damped mode with constant <span class=\"fl-inline\">Q</span> decay from <span class=\"fl-inline\">U_0</span>?</p>",
   "choices": [
    "<span class=\"fl-inline\">U_0e^{+\\omega_0 t/Q}</span>",
    "<span class=\"fl-inline\">U_0(1-\\omega_0 t/Q)</span>",
    "<span class=\"fl-inline\">U_0e^{-\\omega_0 t/Q}</span>",
    "<span class=\"fl-inline\">U_0e^{-\\omega_0 t/(2Q)}</span>"
   ],
   "section": "5"
  },
  {
   "id": "MCQ-21",
   "page": 8,
   "prompt": "<p>What is the relation among loaded, internal, and external Q for independent loss channels?</p>",
   "choices": [
    "<span class=\"fl-inline\">Q_L=Q_0+Q_e</span>",
    "<span class=\"fl-inline\">1/Q_L=1/Q_0+1/Q_e</span>",
    "<span class=\"fl-inline\">1/Q_L=Q_0 Q_e</span>",
    "<span class=\"fl-inline\">Q_L=Q_0-Q_e</span>"
   ],
   "section": "5"
  },
  {
   "id": "MCQ-22",
   "page": 8,
   "prompt": "<p>A weak electric probe is tuned to an excited cavity mode. Why might its output still be zero?</p>",
   "choices": [
    "A zero local reading implies zero stored energy in the whole cavity.",
    "All probe axes couple equally, so only a frequency error could explain it.",
    "Tuning to resonance removes the spatial variation of the field.",
    "It can sit at a node or have the wrong orientation for the local field."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-23",
   "page": 8,
   "prompt": "<p>What does a cavity's equivalent LC circuit represent?</p>",
   "choices": [
    "A literal hidden coil and capacitor everywhere in the volume.",
    "One selected modal amplitude and its port energy relation.",
    "Every mode with one universal element pair.",
    "The absence of magnetic field."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-24",
   "page": 8,
   "prompt": "<p>Which statement about resonance peak height is most reliable?</p>",
   "choices": [
    "It always equals Q numerically.",
    "It depends on Q, coupling, drive normalization, and measured port, so height alone is not intrinsic Q.",
    "It is independent of loss.",
    "It proves the field is uniform."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-25",
   "page": 8,
   "prompt": "<p>A small nonmagnetic sample with permittivity greater than vacuum replaces vacuum at an electric-field antinode. What first-order frequency trend is expected?</p>",
   "choices": [
    "The frequency rises as the effective capacitance increases.",
    "It stays fixed because the permeability is unchanged.",
    "It shifts by the same amount as for a sample at an electric node.",
    "Resonant frequency generally decreases."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-26",
   "page": 9,
   "prompt": "<p>A component is made smaller at fixed drive frequency and propagation speed. How does this affect the use of a lumped model?</p>",
   "choices": [
    "The lumped approximation usually improves.",
    "The wavelength decreases in proportion to the component size.",
    "Delay across the component necessarily increases.",
    "The phase difference stays fixed because the frequency stays fixed."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-27",
   "page": 9,
   "prompt": "<p>In the good-conductor limit, conductivity increases by a factor of four at fixed frequency and permeability. How does the skin depth change?</p>",
   "choices": [
    "It grows by a factor of four.",
    "It is divided by four.",
    "It doubles.",
    "It is divided by two."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-28",
   "page": 9,
   "prompt": "<p>The leads of a resistor are shortened, reducing their series inductance with <span class=\"fl-inline\">R</span> fixed. What happens to the onset of appreciable inductive behavior?</p>",
   "choices": [
    "It tends to begin at a higher frequency.",
    "It moves to a lower frequency.",
    "It stays at the old frequency because the resistance is fixed.",
    "The lead contribution becomes capacitive at all frequencies."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-29",
   "page": 9,
   "prompt": "<p>A coil’s interturn capacitance increases while its inductance stays fixed. What happens to its first self-resonant frequency?</p>",
   "choices": [
    "It increases in proportion to capacitance.",
    "It increases as the square root of capacitance.",
    "It decreases.",
    "It stays fixed because the inductance is unchanged."
   ],
   "section": "1"
  },
  {
   "id": "MCQ-30",
   "page": 9,
   "prompt": "<p>Far below the series self-resonance of a packaged capacitor, which reactive term dominates?</p>",
   "choices": [
    "The lead inductance.",
    "The two reactive terms cancel at every frequency below resonance.",
    "The capacitive term.",
    "The package resistance supplies the dominant reactance."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-31",
   "page": 10,
   "prompt": "<p>The lead inductance of a capacitor is divided by four with <span class=\"fl-inline\">C</span> unchanged. What happens to the series self-resonant frequency?</p>",
   "choices": [
    "It quadruples.",
    "It doubles.",
    "It falls to half.",
    "It drops to one quarter."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-32",
   "page": 10,
   "prompt": "<p>The series loss of a resonant circuit decreases while the applied voltage and resonant drive frequency stay fixed. What can happen to the internal field amplitude?</p>",
   "choices": [
    "It must fall in proportion to the loss.",
    "It can increase.",
    "It must remain fixed because the applied voltage is fixed.",
    "It must vanish along with the net reactance."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-33",
   "page": 10,
   "prompt": "<p>A capacitor’s geometry and wave speed are fixed. If the frequency is halved, what happens to the propagation phase across a plate?</p>",
   "choices": [
    "The phase variation doubles.",
    "The transit time doubles, leaving phase unchanged.",
    "Phase variation across the plate is reduced.",
    "The voltage becomes exactly uniform at every point."
   ],
   "section": "2"
  },
  {
   "id": "MCQ-34",
   "page": 10,
   "prompt": "<p>A proposed electromagnetic mode has a nonzero tangential electric field at one wall of an ideal perfectly conducting cavity. Is the mode valid?</p>",
   "choices": [
    "No, it violates the electric boundary condition at that wall.",
    "Yes, if the field averages to zero over a period.",
    "Yes, if the other walls satisfy the condition.",
    "Yes, provided the normal electric component vanishes."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-35",
   "page": 10,
   "prompt": "<p>One dimension of a rectangular vacuum cavity is increased while the others stay fixed. What happens to frequencies of modes with a nonzero index along the enlarged dimension?</p>",
   "choices": [
    "They all rise.",
    "Their frequencies decrease.",
    "They remain fixed because the propagation speed is unchanged.",
    "They all change by the same fractional amount, even when the other indices differ."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-36",
   "page": 11,
   "prompt": "<p>A field built from scalar wave solutions has nonzero electric divergence in the empty interior of a vacuum cavity. What follows?</p>",
   "choices": [
    "It is valid whenever its frequency matches a listed resonance.",
    "Wall charge alone permits nonzero divergence throughout the vacuum volume.",
    "It is not a complete valid source-free electric mode.",
    "A change of overall phase always restores zero divergence."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-37",
   "page": 11,
   "prompt": "<p>All lengths of an ideal vacuum cavity are divided by three. What happens to the corresponding mode frequencies?</p>",
   "choices": [
    "Every eigenfrequency is divided by three.",
    "Each eigenfrequency increases ninefold.",
    "Each frequency remains unchanged because the cavity shape is similar.",
    "Every ideal eigenfrequency is multiplied by three."
   ],
   "section": "3"
  },
  {
   "id": "MCQ-38",
   "page": 11,
   "prompt": "<p>Two independent ideal cavity modes are degenerate. Which property do they share?</p>",
   "choices": [
    "They share the same eigenfrequency and can have different field patterns.",
    "They have identical electric fields throughout the cavity.",
    "Their energies must be equal under any drive.",
    "They must have identical coupling to every probe."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-39",
   "page": 11,
   "prompt": "<p>A small change in shape breaks the symmetry that made two cavity modes degenerate. What usually happens to their frequencies?</p>",
   "choices": [
    "Both must shift upward by exactly the same amount.",
    "One frequency becomes zero.",
    "The modes must stay degenerate for any small perturbation.",
    "The degeneracy splits."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-40",
   "page": 11,
   "prompt": "<p>What does the all-zero mode index triple give in an empty, closed rectangular cavity with perfectly conducting walls?</p>",
   "choices": [
    "The lowest nonzero transverse electric resonance.",
    "No oscillating cavity mode.",
    "A spatially uniform electric field oscillating at any frequency.",
    "An infinite family of degenerate microwave resonances."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-41",
   "page": 12,
   "prompt": "<p>Strong, spatially nonuniform loss is added to an ideal cavity. What caution applies to its original orthogonal mode expansion?</p>",
   "choices": [
    "The original basis can still be useful, but independent ideal-mode evolution can fail.",
    "Loss makes all the original modes evolve independently with the same decay time.",
    "The lossless frequencies and field patterns must both remain exact.",
    "Only the normalization of the original modes can change."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-42",
   "page": 12,
   "prompt": "<p>An undriven cavity mode acquires a small wall loss. How does the total electromagnetic energy of the mode change?</p>",
   "choices": [
    "The total energy remains exactly constant.",
    "All stored energy disappears after one period.",
    "The total energy envelope decays slowly.",
    "The total energy grows at the rate of wall heating."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-43",
   "page": 12,
   "prompt": "<p>Loss power doubles at fixed mode energy and frequency. What happens to Q?</p>",
   "choices": [
    "It doubles.",
    "It stays fixed because the stored energy is fixed.",
    "It is halved.",
    "It falls to one quarter."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-44",
   "page": 12,
   "prompt": "<p>The loaded <span class=\"fl-inline\">Q</span> of an isolated, weakly damped mode doubles at fixed resonant frequency. What happens to its full half-power bandwidth?</p>",
   "choices": [
    "It doubles.",
    "It is halved.",
    "It stays constant because the center frequency is unchanged.",
    "It shrinks by a factor of four."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-45",
   "page": 12,
   "prompt": "<p>After the drive is turned off, a cavity rings down in one mode of fixed spatial shape. Its stored energy falls exponentially. How does the field-amplitude decay rate compare with the energy decay rate?</p>",
   "choices": [
    "The amplitude decay rate is twice the energy decay rate.",
    "The two decay rates are identical.",
    "The amplitude decay rate is one quarter of the energy decay rate.",
    "Its decay rate is one half as large."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-46",
   "page": 13,
   "prompt": "<p>At fixed internal loss, the external coupling of a cavity to a matched line increases. What happens to the loaded quality factor?</p>",
   "choices": [
    "It decreases.",
    "It rises above the internal quality factor.",
    "It stays equal to the unloaded quality factor.",
    "It changes only if the cavity volume changes."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-47",
   "page": 13,
   "prompt": "<p>A small electric probe is moved from a field node to an antinode and aligned with the mode’s electric field. What happens to its coupling?</p>",
   "choices": [
    "Coupling stays zero for the original mode.",
    "Coupling necessarily falls at an electric antinode.",
    "Only the mode frequency can affect the coupling.",
    "Coupling generally increases."
   ],
   "section": "4"
  },
  {
   "id": "MCQ-48",
   "page": 13,
   "prompt": "<p>A second cavity resonance overlaps the one being measured. What does the equivalent circuit need to reproduce the response of both modes?</p>",
   "choices": [
    "A multi-mode model.",
    "A single LC pair with its resistance set to zero.",
    "Only a rescaling of the original circuit’s voltage axis.",
    "A purely resistive model valid through both peaks."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-49",
   "page": 13,
   "prompt": "<p>A cavity’s energy ringdown and half-power bandwidth give the same quality factor for a well-separated weakly damped mode. What does this support?</p>",
   "choices": [
    "It proves that the walls are perfectly lossless.",
    "A consistent single-mode Q interpretation.",
    "It proves that no external coupling is present.",
    "It makes the measured peak height independent of probe location."
   ],
   "section": "5"
  },
  {
   "id": "MCQ-50",
   "page": 13,
   "prompt": "<p>A small nonmagnetic sample with permittivity above that of vacuum is moved from an electric antinode to an electric node of an isolated vacuum-cavity mode. How does the magnitude of the first-order frequency shift change?</p>",
   "choices": [
    "It becomes much smaller.",
    "The downward shift becomes larger at the node.",
    "It keeps exactly the same magnitude.",
    "It must reverse sign with equal magnitude."
   ],
   "section": "4"
  },
  {
   "id": "FRQ-01",
   "page": 14,
   "title": "High-frequency resistor",
   "prompt": "<p>A nominal resistor <span class=\"fl-inline\">R</span> has lead inductance <span class=\"fl-inline\">L_s</span> in series and a small capacitance <span class=\"fl-inline\">C_p</span> across the assembly.</p><p><b>(a) (3 points)</b> Define the model and the measured quantities.</p><p><b>(b) (3 points)</b> Derive the terminal impedance and its low-frequency limit.</p><p><b>(c) (3 points)</b> When does the inductive contribution become comparable to <span class=\"fl-inline\">R</span> if the shunt is negligible?</p><p><b>(d) (3 points)</b> Shorten the leads and describe an experimental check.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-02",
   "page": 14,
   "title": "Skin-depth scaling",
   "prompt": "<p>The same thick good conductor carries surface current at angular frequencies <span class=\"fl-inline\">\\omega</span> and <span class=\"fl-inline\">4\\omega</span>. Treat <span class=\"fl-inline\">\\mu</span> and <span class=\"fl-inline\">\\sigma</span> as constant.</p><p><b>(a) (3 points)</b> Explain why the field decays with depth.</p><p><b>(b) (3 points)</b> Derive the skin depth from the field equation.</p><p><b>(c) (3 points)</b> Compare penetration and effective resistance at the two frequencies.</p><p><b>(d) (3 points)</b> Decrease conductivity at fixed frequency. Does deeper penetration imply lower loss for fixed surface current?</p>",
   "section": "1"
  },
  {
   "id": "FRQ-03",
   "page": 14,
   "title": "Inductor self-resonance",
   "prompt": "<p>A coil has inductance <span class=\"fl-inline\">L</span> and winding resistance <span class=\"fl-inline\">R</span> in series. Its interturn capacitance is represented by a parallel <span class=\"fl-inline\">C_p</span>.</p><p><b>(a) (3 points)</b> Write the terminal admittance.</p><p><b>(b) (3 points)</b> Derive the nonzero frequency at which its imaginary part vanishes.</p><p><b>(c) (3 points)</b> Describe the impedance on each side for a low-loss coil.</p><p><b>(d) (3 points)</b> Explain why adding turns may reduce the useful frequency range.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-04",
   "page": 15,
   "title": "Capacitor series resonance",
   "prompt": "<p>A packaged capacitor has <span class=\"fl-inline\">C=100\\,\\mathrm{nF}</span>, effective series inductance <span class=\"fl-inline\">L_s=10\\,\\mathrm{nH}</span> and a small series resistance <span class=\"fl-inline\">R_s</span>.</p><p><b>(a) (3 points)</b> Set up the series impedance.</p><p><b>(b) (3 points)</b> Find the first self-resonant frequency.</p><p><b>(c) (3 points)</b> Calculate it in hertz and describe the impedance above and below it.</p><p><b>(d) (3 points)</b> Reduce the inductance to <span class=\"fl-inline\">2.5\\,\\mathrm{nH}</span> with <span class=\"fl-inline\">C</span> fixed. Predict the shift.</p>",
   "section": "2"
  },
  {
   "id": "FRQ-05",
   "page": 15,
   "title": "Fixture de-embedding",
   "prompt": "<p>An impedance fixture adds a series impedance <span class=\"fl-inline\">Z_s</span> followed by a shunt admittance <span class=\"fl-inline\">Y_p</span> across the device terminals. At each frequency its measured open and short responses are <span class=\"fl-inline\">Z_o</span> and <span class=\"fl-inline\">Z_b</span>.</p><p><b>(a) (3 points)</b> Describe the reference planes and assumptions.</p><p><b>(b) (3 points)</b> Use the two calibration responses to solve for the fixture parameters.</p><p><b>(c) (3 points)</b> Recover the device impedance <span class=\"fl-inline\">Z_D</span> from the reading <span class=\"fl-inline\">Z_m</span>.</p><p><b>(d) (3 points)</b> Change the fixture geometry and describe a check on the inferred resonance.</p>",
   "section": "1"
  },
  {
   "id": "FRQ-06",
   "page": 15,
   "title": "Plate propagation time",
   "prompt": "<p>A capacitor plate has length <span class=\"fl-inline\">\\ell=0.15\\,\\mathrm m</span>. A field disturbance travels across it at <span class=\"fl-inline\">v=2.0\\times10^8\\,\\mathrm{m/s}</span>. The drive frequency is <span class=\"fl-inline\">100\\,\\mathrm{MHz}</span>.</p><p><b>(a) (3 points)</b> Compare the one-way travel time with the period.</p><p><b>(b) (3 points)</b> Derive the propagation phase difference.</p><p><b>(c) (3 points)</b> Estimate the phase and assess the approximation of one plate voltage.</p><p><b>(d) (3 points)</b> Halve the frequency or the length and check the result.</p>",
   "section": "2"
  },
  {
   "id": "FRQ-07",
   "page": 15,
   "title": "Parallel-plate cavity scale",
   "prompt": "<p>Two parallel plates with a vacuum gap extend a distance <span class=\"fl-inline\">a</span> along <span class=\"fl-inline\">x</span>. Perfectly conducting end walls connect them at <span class=\"fl-inline\">x=0</span> and <span class=\"fl-inline\">x=a</span>. Consider the electric field across the gap with negligible variation in the other directions.</p><p><b>(a) (3 points)</b> Identify which walls impose electric nodes.</p><p><b>(b) (3 points)</b> Find the lowest standing-wave frequency for wave speed <span class=\"fl-inline\">v</span>.</p><p><b>(c) (3 points)</b> Explain how this pattern differs from a lumped capacitor.</p><p><b>(d) (3 points)</b> Fill the gap uniformly with a nonmagnetic dielectric of relative permittivity four. What changes?</p>",
   "section": "2"
  },
  {
   "id": "FRQ-08",
   "page": 16,
   "title": "One-dimensional cavity",
   "prompt": "<p>A normally incident wave reflects between two perfectly conducting planes separated by distance <span class=\"fl-inline\">d</span> in vacuum.</p><p><b>(a) (3 points)</b> Superpose opposite traveling waves so the tangential electric field vanishes at the first plane.</p><p><b>(b) (3 points)</b> Apply the condition at the other plane.</p><p><b>(c) (3 points)</b> Determine the allowed angular frequencies and describe the lowest mode.</p><p><b>(d) (3 points)</b> Double <span class=\"fl-inline\">d</span> and compare the same mode index.</p>",
   "section": "3"
  },
  {
   "id": "FRQ-09",
   "page": 16,
   "title": "Rectangular frequency",
   "prompt": "<p>A rectangular vacuum cavity has sides <span class=\"fl-inline\">a,b,d</span> and an allowed index triple <span class=\"fl-inline\">(m,n,p)</span>.</p><p><b>(a) (3 points)</b> State the wave-number components selected by the walls.</p><p><b>(b) (3 points)</b> Derive the frequency formula and distinguish hertz from angular frequency.</p><p><b>(c) (3 points)</b> Evaluate the <span class=\"fl-inline\">(1,1,0)</span> mode with electric field along <span class=\"fl-inline\">z</span> for <span class=\"fl-inline\">a=0.30\\,\\mathrm m</span> and <span class=\"fl-inline\">b=0.40\\,\\mathrm m</span>. Use <span class=\"fl-inline\">c=3.00\\times10^8\\,\\mathrm{m/s}</span>.</p><p><b>(d) (3 points)</b> Triple every dimension and explain the resulting scaling.</p>",
   "section": "4"
  },
  {
   "id": "FRQ-10",
   "page": 16,
   "title": "Boundary-condition rejection",
   "prompt": "<p>A candidate field near a perfect conductor at <span class=\"fl-inline\">x=0</span> is <span class=\"fl-inline\">E_y=E_0\\cos(kx)\\cos(\\omega t)</span> in vacuum with <span class=\"fl-inline\">\\omega=ck</span>.</p><p><b>(a) (3 points)</b> State the electric boundary condition.</p><p><b>(b) (3 points)</b> Evaluate the relevant field at the wall.</p><p><b>(c) (3 points)</b> Decide whether the interior wave equation suffices and propose a correction at that wall.</p><p><b>(d) (3 points)</b> Explain whether a normal electric field is also forbidden.</p>",
   "section": "3"
  },
  {
   "id": "FRQ-11",
   "page": 17,
   "title": "Divergence audit",
   "prompt": "<p>In a rectangular vacuum cavity let <span class=\"fl-inline\">k_x,k_y,k_z</span> be positive integer multiples of <span class=\"fl-inline\">\\pi</span> divided by their respective side lengths. Try <span class=\"fl-inline\">E_x=A\\cos(k_xx)\\sin(k_yy)\\sin(k_zz)</span> with <span class=\"fl-inline\">E_y=E_z=0</span>.</p><p><b>(a) (3 points)</b> Check the wall and scalar wave conditions.</p><p><b>(b) (3 points)</b> Compute the divergence.</p><p><b>(c) (3 points)</b> Explain whether this field is a valid source-free mode.</p><p><b>(d) (3 points)</b> Try a companion component <span class=\"fl-inline\">E_y=B\\sin(k_xx)\\cos(k_yy)\\sin(k_zz)</span> and find the required <span class=\"fl-inline\">B</span>.</p>",
   "section": "4"
  },
  {
   "id": "FRQ-12",
   "page": 17,
   "title": "Mode degeneracy",
   "prompt": "<p>In a perfectly conducting cube of side <span class=\"fl-inline\">a</span>, compare electric fields along <span class=\"fl-inline\">z</span> with indices <span class=\"fl-inline\">(2,1,0)</span> and <span class=\"fl-inline\">(1,2,0)</span>.</p><p><b>(a) (3 points)</b> Describe each spatial pattern.</p><p><b>(b) (3 points)</b> Show that the frequencies agree.</p><p><b>(c) (3 points)</b> Explain how a spatial measurement can distinguish them.</p><p><b>(d) (3 points)</b> Increase the <span class=\"fl-inline\">x</span> dimension only and predict which frequency falls farther.</p>",
   "section": "4"
  },
  {
   "id": "FRQ-13",
   "page": 17,
   "title": "Mode orthogonality",
   "prompt": "<p>Two modes of a closed, lossless cavity have distinct frequencies. Let the material be nondispersive, with real positive <span class=\"fl-inline\">\\epsilon</span> and <span class=\"fl-inline\">\\mu</span>.</p><p><b>(a) (3 points)</b> State the electric-field eigenproblem and the wall condition.</p><p><b>(b) (3 points)</b> Derive the orthogonality relation by comparing the two mode equations.</p><p><b>(c) (3 points)</b> Explain how orthogonality simplifies the stored energy of a superposition.</p><p><b>(d) (3 points)</b> What may change if the cavity is strongly coupled to an output port?</p>",
   "section": "4"
  },
  {
   "id": "FRQ-14",
   "page": 17,
   "title": "Electric-magnetic exchange",
   "prompt": "<p>An isolated mode in a perfectly conducting cavity starts at maximum electric energy <span class=\"fl-inline\">U_0</span> with zero magnetic field.</p><p><b>(a) (3 points)</b> Relate the phases of the two fields.</p><p><b>(b) (3 points)</b> Write both energies as functions of time.</p><p><b>(c) (3 points)</b> Check the partition at <span class=\"fl-inline\">T/8</span>, <span class=\"fl-inline\">T/4</span> and <span class=\"fl-inline\">T/2</span>.</p><p><b>(d) (3 points)</b> Add weak wall loss and distinguish the rapid exchange from the slower change in total energy.</p>",
   "section": "5"
  },
  {
   "id": "FRQ-15",
   "page": 18,
   "title": "Quality factor from loss",
   "prompt": "<p>A resonant cavity at <span class=\"fl-inline\">f_0=1.00\\,\\mathrm{GHz}</span> stores energy <span class=\"fl-inline\">U=2.00\\,\\mu\\mathrm J</span> and loses mean power <span class=\"fl-inline\">P=1.00\\,\\mathrm W</span>.</p><p><b>(a) (3 points)</b> State the definition of <span class=\"fl-inline\">Q</span> in terms of loss per cycle.</p><p><b>(b) (3 points)</b> Derive it in terms of <span class=\"fl-inline\">U</span> and <span class=\"fl-inline\">P</span>.</p><p><b>(c) (3 points)</b> Calculate <span class=\"fl-inline\">Q</span> and the energy lost per cycle.</p><p><b>(d) (3 points)</b> Double the wall surface resistance with the field pattern fixed and wall loss dominant. How does <span class=\"fl-inline\">Q</span> change?</p>",
   "section": "5"
  },
  {
   "id": "FRQ-16",
   "page": 18,
   "title": "Bandwidth estimate",
   "prompt": "<p>A single weakly damped cavity mode peaks at <span class=\"fl-inline\">2.40\\,\\mathrm{GHz}</span>. Its half-power frequencies are <span class=\"fl-inline\">2.3994</span> and <span class=\"fl-inline\">2.4006\\,\\mathrm{GHz}</span>.</p><p><b>(a) (3 points)</b> Define the width used to estimate <span class=\"fl-inline\">Q</span>.</p><p><b>(b) (3 points)</b> Derive the high-<span class=\"fl-inline\">Q</span> relation from the power response near resonance.</p><p><b>(c) (3 points)</b> Find the numerical quality factor and interpret its size.</p><p><b>(d) (3 points)</b> Convert to angular frequency and check that the estimate is unchanged.</p>",
   "section": "5"
  },
  {
   "id": "FRQ-17",
   "page": 18,
   "title": "Energy ringdown",
   "prompt": "<p>A weakly damped cavity has a single excited mode of angular frequency <span class=\"fl-inline\">\\omega_0</span> and constant quality factor <span class=\"fl-inline\">Q</span>. The drive is removed at <span class=\"fl-inline\">t=0</span>.</p><p><b>(a) (3 points)</b> Relate stored energy to average power loss.</p><p><b>(b) (3 points)</b> Solve the energy-loss equation.</p><p><b>(c) (3 points)</b> Identify the energy decay time and the lifetime in cycles.</p><p><b>(d) (3 points)</b> A detector measures field amplitude instead. Which exponential time should be fitted?</p>",
   "section": "5"
  },
  {
   "id": "FRQ-18",
   "page": 19,
   "title": "Loaded quality factor",
   "prompt": "<p>A cavity loses energy internally and through an external coupler. The corresponding quality factors are <span class=\"fl-inline\">Q_0=12000</span> and <span class=\"fl-inline\">Q_e=6000</span>.</p><p><b>(a) (3 points)</b> Define both quality factors using the same stored energy.</p><p><b>(b) (3 points)</b> Derive the loaded quality factor.</p><p><b>(c) (3 points)</b> Compute its value and the fraction of power leaving through the coupler.</p><p><b>(d) (3 points)</b> Double the external loss rate and predict the changes in bandwidth and energy lifetime.</p>",
   "section": "5"
  },
  {
   "id": "FRQ-19",
   "page": 19,
   "title": "Probe placement",
   "prompt": "<p>A short electric probe samples a cavity mode with local field <span class=\"fl-inline\">E_y(x)=E_0\\sin(2\\pi x/a)</span>. A competing mode has <span class=\"fl-inline\">E_y(x)=E_1\\sin(\\pi x/a)</span>.</p><p><b>(a) (3 points)</b> Model how orientation affects probe voltage.</p><p><b>(b) (3 points)</b> Compare both responses at <span class=\"fl-inline\">x=a/2</span>.</p><p><b>(c) (3 points)</b> Find a position where the desired first pattern couples strongly.</p><p><b>(d) (3 points)</b> Explain how to check that the probe has not substantially changed the resonance.</p>",
   "section": "4"
  },
  {
   "id": "FRQ-20",
   "page": 19,
   "title": "Cavity perturbation",
   "prompt": "<p>A small, lossless, nonmagnetic sample raises the permittivity by <span class=\"fl-inline\">\\Delta\\epsilon</span> in a small part of a closed cavity. Consider a nondegenerate mode.</p><p><b>(a) (3 points)</b> State the approximation needed to use the unperturbed field.</p><p><b>(b) (3 points)</b> Derive the leading frequency shift from the electric overlap.</p><p><b>(c) (3 points)</b> Estimate the shift of a <span class=\"fl-inline\">2.00\\,\\mathrm{GHz}</span> mode if the weighted electric overlap fraction is <span class=\"fl-inline\">0.0020</span>.</p><p><b>(d) (3 points)</b> Move the sample through the mode and explain what information the shifts provide.</p>",
   "section": "4"
  }
 ]
});
