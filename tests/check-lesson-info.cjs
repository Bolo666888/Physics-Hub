// Run from the site root. --write refreshes the minutes and keeps the editor's
// difficulty for each lesson. No content processing runs in the browser.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = vm.createContext({window: {}, Feynman: {add: (_, __, data) => data}});
const run = file => vm.runInContext(fs.readFileSync(file + '.js', 'utf8'), context, {filename: file});
const evaluate = code => vm.runInContext(code, context);

// A first read includes worked examples. Skip optional refreshers, hints,
// self-check answers and separate practice sets. Count math once, before KaTeX.
function minutes(text, figures = 0) {
  let seconds = figures * 15;
  const prose = text
    .replace(/^= .+$/gm, () => { seconds += 8; return ' '; })
    .replace(/^(?:~ |@(?!table )).+$/gm, () => { seconds += 15; return ' '; })
    .replace(/^@table |<(?:figure|table)\b[^>]*>/gm, () => { seconds += 15; return ' '; })
    .replace(/\$[^$\n]+\$|<span class="fl-(inline|display)">.*?<\/span>/gs,
      (_, kind) => { seconds += kind === 'display' ? 8 : 1; return ' '; })
    .replace(/<[^>]+>|&\w+;|\]\(https?:\/\/[^)]+\)/g, ' ');
  const words = prose.match(/[\p{L}\p{N}]+(?:[.’'-][\p{L}\p{N}]+)*/gu) || [];
  return Math.max(1, Math.round(words.length / 180 + seconds / 60));
}

assert.equal(minutes('word '.repeat(360)), 2);
assert.equal(minutes('= x^2\n'.repeat(15)), 2);
assert.equal(minutes('<span class="fl-display">\\frac{x}{y}</span>'.repeat(15)), 2);
assert.equal(minutes('~ diagram\n'.repeat(8)), 2);
assert.equal(minutes('A short introduction'), 1);

run('lesson-data');
const data = evaluate('LESSON_DATA');
const output = [
  '// Keys match lesson bookmarks. Each pair is [estimated minutes, difficulty].',
  '// Edit difficulty here (1 beginner, 2 intermediate, 3 advanced).',
  '// Refresh times with node tests/check-lesson-info.cjs --write.',
  'const LESSON_DATA = {'
];
const seen = new Set();
function add(key, time) {
  assert(!seen.has(key), 'Duplicate lesson ' + key);
  seen.add(key);
  const level = data[key]?.[1];
  assert([1, 2, 3].includes(level), 'Set difficulty for ' + key + ' in lesson-data.js');
  output.push("  '" + key + "': [" + time + ', ' + level + '],');
}

run('ap/bank/index');
run('ap/catalog');
for (const course of Object.values(evaluate('AP_COURSES'))) {
  run('ap/courses/' + course.slug);
  output.push('  // ' + course.title);
  for (const unit of course.units) {
    for (const {url, lines, example} of unit.lessons) {
      const parts = lines.map(line => line.startsWith('? ') ? line.split(' | ')[0] : line);
      if (example) parts.push(example.title, example.prompt, ...example.steps);
      add(url.slice('#ap-physics/'.length), minutes(parts.join('\n')));
    }
  }
}

run('fundamentals/catalog');
run('fundamentals/content');
const book = evaluate('PhysicsBook');
for (const [i, chapter] of evaluate('physicsVolumes').entries()) {
  const n = i + 1;
  run('fundamentals/chapters/' + String(n).padStart(2, '0'));
  output.push('  // ' + n + '. ' + chapter.title);
  chapter.lessons.forEach((_, j) => {
    add('fo-' + n + '-l' + (j + 1), minutes(book.chapters.get(n).lessons.get(j + 1).join('\n')));
  });
}

run('feynman/catalog');
for (const [key, chapter] of Object.entries(evaluate('FeynmanCatalog'))) {
  const file = 'feynman/courses/' + key;
  const intro = run(file + '-intro');
  const lessons = run(file + '-lessons');
  output.push('  // ' + key + ' ' + chapter.title);
  for (const doc of [intro, ...lessons]) {
    const body = doc.groups.flatMap(g => [g.heading, g.body]).join('\n');
    add('fl-' + key + (doc === intro ? '' : '-' + doc.id), minutes(body, doc.model ? 1 : 0));
  }
}
output.push('};', '');
const filename = 'lesson-data.js';
if (process.argv.includes('--write')) fs.writeFileSync(filename, output.join('\n'));
else assert(fs.readFileSync(filename, 'utf8') === output.join('\n'),
  'Outdated lesson data. Run node tests/check-lesson-info.cjs --write and review the changes.');
console.log(seen.size, 'lessons with reading times and difficulty levels');
