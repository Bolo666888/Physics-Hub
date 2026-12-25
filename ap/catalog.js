'use strict';

const AP_COURSES = {
  'physics-1': {
    title: 'AP Physics 1', short: 'Physics 1', level: 'Algebra', first: 1, bank: '',
    intro: 'Start with motion you can measure. Use graphs, forces and conservation laws to explain everything from a bouncing ball to water flowing through a pipe.',
    units: [
      ['Kinematics', 'How can a graph tell you when a moving object turns around?'],
      ['Force and translational dynamics', 'Which interactions change an object’s velocity?'],
      ['Work, energy and power', 'How can a change in height predict a speed?'],
      ['Linear momentum', 'What stays the same when two objects collide?'],
      ['Torque and rotational dynamics', 'Why does pushing farther from a hinge make a door easier to turn?'],
      ['Energy and momentum of rotating systems', 'Why does a skater spin faster when pulling in their arms?'],
      ['Oscillations', 'What sets the rhythm of a spring or a pendulum?'],
      ['Fluids', 'Why do objects float, and how does a narrowing pipe change the flow?']
    ]
  },
  'physics-2': {
    title: 'AP Physics 2', short: 'Physics 2', level: 'Algebra', first: 9, bank: '',
    intro: 'Follow energy from microscopic collisions to electrical circuits, waves and atoms. Use the mechanics of Physics 1 to reason about systems you cannot see directly.',
    units: [
      ['Thermodynamics', 'How does the random motion of molecules move a piston?'],
      ['Electric force, field and potential', 'How can charges exert forces and store energy across empty space?'],
      ['Electric circuits', 'What determines the current and the brightness of each bulb?'],
      ['Magnetism and electromagnetism', 'How does a moving charge respond to a magnet or create a field?'],
      ['Geometric optics', 'Where do reflected and refracted rays form an image?'],
      ['Waves, sound and physical optics', 'Why can two waves together produce silence or darkness?'],
      ['Modern physics', 'What can a spectrum reveal about atoms and their nuclei?']
    ]
  },
  mechanics: {
    title: 'AP Physics C: Mechanics', short: 'C Mechanics', level: 'Calculus', first: 1, bank: 'mc/',
    keywords: '物理C力学题库 物理C力学CB题库 APc力学',
    intro: 'Connect the slope of a curve to motion at an instant. Then use derivatives, integrals and differential equations to build mechanical models from Newton’s laws.',
    units: [
      ['Kinematics', 'How can a changing acceleration predict a complete trajectory?'],
      ['Force and translational dynamics', 'How can a force that depends on speed lead to terminal velocity?'],
      ['Work, energy and power', 'How do we measure work along a curved path with a varying force?'],
      ['Linear momentum', 'How can one point describe the motion of an extended system?'],
      ['Torque and rotational dynamics', 'How does a continuous distribution of mass resist rotation?'],
      ['Energy and momentum of rotating systems', 'What connects a rolling cylinder, a spinning disk and a planet’s orbit?'],
      ['Oscillations', 'How does a differential equation predict a repeating motion?']
    ]
  },
  electricity: {
    title: 'AP Physics C: Electricity and Magnetism', short: 'C E&M', level: 'Calculus', first: 8, bank: 'em/',
    keywords: '物理C电磁题库 物理C电磁2025CB题库',
    intro: 'Build electric and magnetic fields from individual sources. Use symmetry, flux and circulation to move from continuous charge distributions to time-dependent circuits.',
    units: [
      ['Electric charges, fields and Gauss’s law', 'When does symmetry turn a surface integral into a simple product?'],
      ['Electric potential', 'How do we build a scalar potential and recover the electric field?'],
      ['Conductors and capacitors', 'Where does excess charge go, and where is electrical energy stored?'],
      ['Electric circuits', 'How do charge and energy conservation determine a circuit’s response?'],
      ['Magnetic fields and electromagnetism', 'How does a moving charge create and respond to a magnetic field?'],
      ['Electromagnetic induction', 'How can a changing flux drive a current and store energy in an inductor?']
    ]
  }
};

// Each lesson starts with a single #. Smaller headings, equations, figures
// and self-checks are kept alongside the prose in the four course files.
for (const [slug, course] of Object.entries(AP_COURSES)) {
  course.slug = slug;
  course.url = '#ap-physics/' + slug;
  course.units = course.units.map(([title, intro], index) => {
    const number = course.first + index;
    // The algebra and calculus courses share unit numbers.
    // Use the bank path for data, keeping the printed number in every URL.
    const bank = course.bank === undefined ? null : course.bank + number;
    const questions = bank === null ? [] : AP_SETS[bank];
    // A few worksheets repeat questions whose matching lessons are all in a
    // different unit. Keep the source numbering and let students filter them.
    const reviews = new Set(questions.filter(id =>
      !AP_TOPICS[id].some(topic => parseInt(topic, 10) === number)));
    return {
      number, title, intro, slug, url: course.url + '/' + number, lessons: [],
      bank, questions, reviews
    };
  });
}

function addLessons(slug, number, content) {
  const unit = AP_COURSES[slug].units.find(entry => entry.number === number);
  for (const lesson of content.trim().split(/^# /m).filter(Boolean)) {
    const [title, ...lines] = lesson.trim().split('\n').map(line => line.trim()).filter(Boolean);
    const i = unit.lessons.length + 1;
    // A ^ after the introduction starts an optional math refresher.
    // The first ## brings the reader back to the main lesson.
    let mathHelp;
    if (lines[1]?.startsWith('^ ')) {
      const firstSection = lines.findIndex(line => line.startsWith('## '));
      const [heading, ...steps] = lines.splice(1, firstSection - 1);
      mathHelp = {title: heading.slice(2), steps};
    }
    // A worked example begins with @ and runs up to the final self-check.
    // Its first two lines are the task and an optional first step for a student.
    let example;
    const start = lines.findIndex(line => line.startsWith('@ '));
    if (start >= 0) {
      const end = lines.findIndex(line => line.startsWith('? '));
      const [heading, prompt, hint, ...steps] = lines.splice(start, end - start);
      example = {title: heading.slice(2), prompt, hint, steps};
    }
    unit.lessons.push({
      title: title.trim(), number: number + '.' + i, index: i,
      lines, example, mathHelp,
      url: unit.url + '/' + i
    });
  }
}
