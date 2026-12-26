// Run with node tests/feynman-content.cjs from the root of the checkout.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const katex = require('../feynman/katex/katex.min.js');
const read = file => fs.readFileSync('feynman/' + file + '.js', 'utf8');
const catalog = vm.runInNewContext(read('catalog') + '\nFeynmanCatalog');
const context = vm.createContext({ Feynman: { add: (key, type, data) => ({ key, type, data }) } });
const figures = new Set();
const answerFigures = new Set();
let sections = 0, examples = 0, checks = 0, mcq = 0, frq = 0, extensions = 0;
let expressions = 0, solutionDisplays = 0, tables = 0, rubrics = 0;

function bundle(key, type) {
  const filename = 'courses/' + key + '-' + type;
  const result = vm.runInContext(read(filename), context, { filename });
  assert.equal(result.key, key);
  assert.equal(result.type, type);
  return result.data;
}

// PDF line breaks once split individual data rows across multiple <tr>s,
// sometimes separating a mark or an exponent from the value it qualified.
function inspectTable(markup, where) {
  const rows = [...markup.matchAll(/<tr>(.*?)<\/tr>/gs)].map(([, row]) =>
    [...row.matchAll(/<t[hd]\b[^>]*>(.*?)<\/t[hd]>/gs)].map(([, cell]) =>
      cell.replace(/<[^>]*>/g, '').trim()));
  const [headers, ...data] = rows;
  assert(headers?.length >= 2 && data.length, where + ' empty table');
  for (const [i, row] of rows.entries()) {
    const label = where + ' table row ' + (i + 1);
    assert.equal(row.length, headers.length, label + ' split or missing cell');
    assert(row.every(Boolean), label + ' empty cell');
    if (i) assert.notDeepEqual(row, headers, label + ' repeated header');
  }
  if (headers[0] === 'Part') {
    assert.deepEqual(data.map(row => row[0]), ['(a)', '(b)', '(c)', '(d)'], where + ' scoring order');
    const points = headers.indexOf('Points');
    if (points !== -1) {
      const scores = data.map(row => Number(row[points]));
      assert(scores.every(n => n > 0), where + ' invalid scoring cell');
      assert.equal(scores.reduce((sum, n) => sum + n, 0), 12, where + ' scoring total');
    }
    rubrics++;
  }
  tables++;
}

function inspect(value, where) {
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) inspect(v, where + '/' + k);
    return;
  }
  if (typeof value !== 'string') return;
  assert(!value.includes('\u0000') && !value.includes('\ufffd'), where);
  // Escaping both caption tags leaves a balanced document but prints the
  // markup on the page and loses the caption in the enlarged viewer.
  for (const [, figure] of value.matchAll(/<figure\b[^>]*>(.*?)<\/figure>/gs)) {
    if (!figure.includes('<img ')) continue;
    const captions = [...figure.matchAll(/<figcaption\b[^>]*>(.*?)<\/figcaption>/gs)];
    assert.equal(captions.length, 1, where + ' missing or repeated diagram caption');
    assert(captions[0][1].replace(/<[^>]*>/g, '').trim(), where + ' empty diagram caption');
  }
  for (const [image, url] of value.matchAll(/<img [^>]*src="([^"]+)"[^>]*>/g)) {
    assert.match(image, /\salt="[^"]*[^\s"][^"]*"/, where + ' missing diagram description');
    assert.match(url, /^feynman\/figures\/[\w-]+\.(webp|svg)$/, where);
    assert(fs.statSync(url).size > 0, where);
    if (url.endsWith('.svg')) {
      const svg = fs.readFileSync(url, 'utf8');
      const size = svg.match(/width="\d+" height="\d+"/)?.[0];
      assert(size && image.includes(size), url + ' needs its intrinsic width and height');
      assert.match(svg, /<svg\b[^>]*viewBox="0 0 \d+ \d+"/, url);
      assert.match(svg, /<title\b[^>]*>[^<]+<\/title>/, url);
      assert.match(svg, /<desc\b[^>]*>[^<]+<\/desc>/, url);
      assert.doesNotMatch(svg, /NaN|undefined|Infinity|<script|<image|(?:xlink:)?href=/, url);
    }
    if (where.endsWith('/why')) {
      const [chapter, question] = where.split('/');
      assert.match(question, /^FRQ-\d{2}$/, where);
      assert.equal(url, 'feynman/figures/answer-' + chapter + '-' + question.slice(4) + '.svg',
        where + ' diagram belongs to a different problem');
      assert(!answerFigures.has(url), where + ' duplicated answer diagram');
      answerFigures.add(url);
    } else {
      figures.add(url);
    }
  }
  assert.doesNotMatch(value, /data-pending|fl-source-math|tmp\/pics\//, where);
  // Some imported graphics left a single axis number or a short, lowercase
  // label in a separate bold paragraph immediately before the diagram.
  assert.doesNotMatch(value, /<p><b>(?:\d|[a-z]+(?: [a-zA-Z]+)?)<\/b><\/p>\s*<figure\b/,
    where + ' isolated diagram label');
  // Catch broken HTML and literal TeX left in the prose around rendered formulas.
  const tags = [];
  for (const [, closing, tag] of value.matchAll(/<(\/?)(\w+)\b[^>]*>/g)) {
    if (['img', 'br', 'hr'].includes(tag)) continue;
    if (closing) assert.equal(tags.pop(), tag, where + ' mismatched closing tag');
    else tags.push(tag);
  }
  assert.equal(tags.length, 0, where + ' unclosed tag');
  const legacy = value.replace(/<span class="fl-(?:display|inline)">[^<>]*<\/span>/g, ' ');
  const prose = legacy.replace(/<[^>]*>/g, '');
  // The conversion of D and V in the path-marker lesson lost the
  // backslash and left names of TeX commands in the running text.
  assert.doesNotMatch(prose, /\b(?:mathcal|mathrm|mathbf|mathbb|boldsymbol)\s*(?:\{[^{}]*\}|[A-Za-z]\b)/,
    where + ' unrendered math alphabet command');
  // Import artifacts outside the rendered expressions include a literal
  // approximation command, TeX digit separators and doubled tuple delimiters.
  assert.doesNotMatch(prose, /~eq|\d\{,\}\d|(?:^|\s)\(\([-.\w]+(?:,[-.\w]+){1,4}\)\)/,
    where + ' unrendered approximation, digit separator or tuple');
  assert.doesNotMatch(prose, /[_^]/, where + ' unrendered index or power');
  assert.doesNotMatch(prose, /\b(?:a\s*bla|n\s+abla)\s*[·×]/i, where + ' broken nabla operator');
  // A dropped backslash can turn i \ne j into "ine j", even across tags.
  // Keep ordinary words and legitimate subscripts such as n_e out of the test.
  assert.doesNotMatch(prose, /\b(?![Oo]ne\b)[a-zA-Z]ne(?=\s+[a-zA-Z]\b|[-+]?\d)|[)'′]ne(?=[-+]?\d|[A-Z]\b)|\bhnu\b/,
    where + ' unrendered inequality or photon frequency');
  // Page breaks in the source can cut a matrix product, a sentence or
  // a scoring list in two even when every HTML tag is balanced.
  assert.doesNotMatch(value, /†<\/sup>(?:<\/i>)?<\/p><p>|<\/p><p>(?:[.,;]|[a-z]{2,}\s)/,
    where + ' split paragraph or matrix product');
  if (where.endsWith('/review')) {
    const nextPart = /^<\/p><ul><li><b>\s*(?:Part\s*)?\([a-d]\)/;
    for (const fragment of value.split('</li></ul><p>').slice(1)) {
      const remainder = fragment.slice(fragment.indexOf('</p>'));
      assert(!/^(?:[a-z]|<i>|<span\b)/.test(fragment) && !nextPart.test(remainder),
        where + ' split scoring criterion');
    }
  }
  assert.doesNotMatch(prose, /\(d[²³]?\([^()]+\)\/dt/, where + ' flattened time derivative');
  // The chemistry import left A+Bleftharpoons AB in place of a reversible arrow.
  assert.doesNotMatch(prose, /(?:left|right)harpoons\b/, where + ' broken reversible reaction arrow');
  // Imported arrows can join their left operand, even making a word in neutron decay.
  for (const [, expression] of legacy.matchAll(/<i>(.*?)<\/i>/gs)) {
    const math = expression.replace(/<[^>]*>/g, '');
    // Check legacy italic runs only. Properly typeset fractions and derivatives
    // have already been removed with the KaTeX spans above.
    assert.doesNotMatch(expression, /\(\d+\)\/\(\d+\)|\+·s\b|\(d[A-Za-z]?\)\/\(d[tω]\)/,
      where + ' flattened fraction, series or derivative');
    // Imported angle brackets became mean(...) even for transition matrix elements.
    assert.doesNotMatch(math, /mean\(/, where + ' flattened average or matrix element');
    // Distinguish products of mechanical units from comma-separated coordinates.
    assert.doesNotMatch(expression, /(?:\d|\))\s+(?:rad,s|kg,m|N,m)\b|\bm<sup>2<\/sup>,s<sup>|^N,m\/\(kg,m/,
      where + ' comma in a unit product');
    assert.doesNotMatch(math, /(?:\b(?!narrow\b)[a-zA-Z]|[\d)])arrow(?=\s*[-+a-zA-Z0-9√])|\bnarrow\s+p\s*\+/,
      where + ' broken transition arrow');
  }
  assert.doesNotMatch(legacy, /<\/su[bp]>(?:\s|<\/?[ib]>)*<sub>|<\/sup>(?:\s|<\/?[ib]>)*<sup>/,
    where + ' split index or exponent');
  assert.doesNotMatch(legacy, /<\/i><\/b>\s*<i>(?:̂|-hat)|\w-tilde|<sub>direct-sum<\/sub>/,
    where + ' detached accent or untranslated symbol');
  assert.doesNotMatch(legacy, /<sub>(?:\d+[a-zA-Z]\d|[a-zA-Z]\d+[a-zA-Z]|[A-Za-z]+[=+−-])<\/sub>/,
    where + ' merged expression in a subscript');
  for (const [table] of value.matchAll(/<table\b[^>]*>.*?<\/table>/gs)) {
    inspectTable(table, where);
  }
  for (const [table] of legacy.matchAll(/<table\b[^>]*>.*?<\/table>/gs)) {
    assert.doesNotMatch(table, /×10-?\d|\b10-\d|\bmum\b|\bm s-\d|(?:MR|ML|MeV\/c|π|ω)2\b/,
      where + ' flattened power or unit in a table');
  }
  const formulas = value.matchAll(/<span class="fl-(display|inline)">([^<>]+)<\/span>/g);
  let found = 0;
  for (const [, kind, text] of formulas) {
    assert(text.trim(), where);
    const tex = text.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
    assert.doesNotMatch(tex, /\\partial\s+[txyz](?:\^2|\^\{2\})?\s*\\(?:phi|mathbf|vec|psi|rho|sigma)\b/,
      where + ' missing index on a partial derivative');
    try {
      katex.renderToString(tex, { displayMode: kind === 'display', throwOnError: true, strict: 'ignore', trust: false });
    } catch (error) {
      throw new Error(where + ' ' + tex + '\n' + error.message);
    }
    found++;
  }
  assert.equal(found, (value.match(/class="fl-(display|inline)"/g) || []).length, where);
  expressions += found;
}

// A numerical option may occur twice in different notation, e.g. 3600 J
// and 3.6 × 10^3 J. Compare simple quantities with identical units. Leave
// compound expressions, vectors and prose to the other checks.
function quantityKey(markup) {
  const s = markup.replaceAll('<sup>', '^').replace(/<[^>]*>/g, '')
    .replaceAll('−', '-').replaceAll('\\times', '×').replace(/\\[, ]/g, ' ')
    .replace(/\\mathrm(?:\{([a-zA-Z]+)\}|\s+([a-zA-Z]+))/g, '$1$2').trim();
  const match = /^([+-]?\d+(?:\.\d+)?)(?:\s*×\s*10\^\{?([+-]?\d+)\}?)?\s*([a-zA-Z]*)\.?$/.exec(s);
  if (!match) return;
  const [, coefficient, exponent = '0', unit] = match;
  const value = Number(coefficient + 'e' + exponent);
  if (Number.isFinite(value)) return value + ' ' + unit;
}

for (const [index, chapters] of [52, 42, 21].entries()) {
  for (let chapter = 1; chapter <= chapters; chapter++) {
    const key = (index + 1) + '-' + String(chapter).padStart(2,'0');
    const entry = catalog[key];
    assert(entry?.title, key);
    const lessons = bundle(key, 'lessons');
    assert.equal(lessons.length, entry.lessons.length, key);
    const topics = new Set();
    const exercises = new Map();
    assert.equal(new Set(lessons.map(l => l.id)).size, lessons.length, key);
    for (const lesson of lessons) {
      const id = key + '/' + lesson.id;
      assert.equal(lesson.title, entry.lessons.find(([slug]) => slug === lesson.id)?.[1], id);
      assert(lesson.groups.length, id);
      if (/^\d+$/.test(lesson.id)) {
        assert.equal(lesson.id, String(topics.size + 1), id);
        topics.add(lesson.id);
        sections++;
        // Check the answer separately. A formula in the prompt or a variable
        // mentioned inline cannot replace a worked calculation on reveal.
        assert(lesson.groups.some(g => g.kind === 'example' && g.body?.includes('<span class="fl-display">')),
          id + ' needs a worked example with a displayed equation');
        assert(lesson.groups.some(g => g.kind === 'check' && g.answer?.includes('<span class="fl-display">')),
          id + ' needs a self-check with a displayed equation in the revealed answer');
      }
      for (const [i, group] of lesson.groups.entries()) {
        if (group.kind === 'example') {
          assert(group.heading?.trim() && group.body?.trim(), id + ' has an empty example');
          // A bare label directly followed by a substitution skipped the
          // model or reasoning step in the original worked calculations.
          if (group.body.startsWith('<p><b>Problem.</b>')) {
            const work = group.body.slice(group.body.indexOf('</p>') + 4).trimStart();
            assert.doesNotMatch(work, /^<p><b>(?:Calculation|Work|Solution)\.<\/b><\/p>\s*<span class="fl-display">/,
              id + ' unexplained worked calculation');
          }
          examples++;
        }
        if (group.kind === 'check') {
          assert(group.body?.trim() && group.answer?.trim(), id + ' has an empty self-check');
          assert.notEqual(group.answer.trim(), group.body.trim(), id + ' repeats the self-check as its answer');
          checks++;
        } else assert(!group.answer, id);
        // Compare the whole exercise, so distinct questions can share a result.
        if (group.kind === 'example' || group.kind === 'check') {
          const where = id + '/' + (i + 1);
          const content = JSON.stringify([group.kind, group.body.trim(), group.answer?.trim()]);
          assert(!exercises.has(content), where + ' duplicates ' + group.kind + ' from ' + exercises.get(content));
          exercises.set(content, where);
        }
      }
      // Numbered examples keep their source labels. Unnumbered examples
      // fall back to their position, which can collide in a mixed list.
      const labels = new Set();
      for (const example of lesson.groups.filter(g => g.kind === 'example')) {
        const match = example.heading.match(/^(?:Worked |Sample )?Example\s*(\d+[a-z]?)\b/i);
        const number = match?.[1].toUpperCase() || String(labels.size + 1);
        assert(!labels.has(number), id + ' repeats worked example number ' + number);
        labels.add(number);
      }
      inspect(lesson, id);
    }
    const practice = bundle(key, 'practice');
    const answers = bundle(key, 'answers');
    solutionDisplays += (JSON.stringify(answers).match(/fl-display/g) || []).length;
    const questions = practice.questions;
    const prompts = new Map();
    const explanations = new Map();
    const scoringGuides = new Map();
    assert.equal(questions.length, entry.mcq + entry.frq + Number(!!entry.bonus), key);
    assert.equal(Object.keys(answers).length, questions.length, key);
    for (const [i, q] of questions.entries()) {
      const id = key + '/' + q.id;
      const multiple = i < entry.mcq;
      const expected = multiple ? 'MCQ-' + String(i + 1).padStart(2,'0') :
        i < entry.mcq + entry.frq ? 'FRQ-' + String(i + 1 - entry.mcq).padStart(2,'0') : 'Extension';
      assert.equal(q.id, expected, id);
      assert(q.prompt && !q.answer && !q.why && !q.review && !q.guide, id);
      const prompt = q.prompt.trim().replace(/\s+/g, ' ');
      assert(prompt, id + ' missing prompt');
      assert(!prompts.has(prompt), id + ' repeats the question from ' + prompts.get(prompt));
      prompts.set(prompt, id);
      assert(topics.has(q.section), id + ' needs a numbered lesson in the same chapter');
      const solution = answers[q.id];
      assert(solution?.why?.trim(), id);
      // Check the complete explanation within this chapter. Individual steps
      // and equations can legitimately recur for closely related problems.
      const explanation = solution.why.trim().replace(/\s+/g, ' ');
      assert(!explanations.has(explanation), id + ' repeats the explanation from ' + explanations.get(explanation));
      explanations.set(explanation, id);
      assert.doesNotMatch(solution.why, /[:=;]\s*<\/p>\s*$/, id + ' has an unfinished explanation');
      if (multiple) {
        mcq++;
        // Imported question pairs used the first answer as the next stem.
        // Allow shared equations and givens in independently posed problems.
        assert.doesNotMatch(prompt,
          /Which (?:reasoning test best follows from this claim|conclusion or test follows from this statement)/i,
          id + ' restates an answer in a stock follow-up prompt');
        assert.equal(q.choices.length, 4, id);
        const choices = q.choices.map(s => s.replace(/<[^>]*>/g, '').trim());
        assert(choices.every(Boolean), id);
        assert.equal(new Set(choices).size, 4, id + ' duplicate choice');
        const quantities = q.choices.map(quantityKey).filter(k => k !== undefined);
        assert.equal(new Set(quantities).size, quantities.length, id + ' duplicate numerical quantity');
        assert.match(solution.answer, /^[ABCD]$/, id);
        assert(solution.other, id + ' missing wrong-choice feedback');
        const wrong = [...'ABCD'].filter(letter => letter !== solution.answer);
        assert.deepEqual(Object.keys(solution.other).sort(), wrong, id + ' incomplete or miskeyed feedback');
        const reasons = wrong.map(letter => solution.other[letter].replace(/<[^>]*>/g, '').trim());
        assert(reasons.every(Boolean), id + ' empty choice feedback');
        assert.equal(new Set(reasons).size, wrong.length, id + ' duplicate choice feedback');
      } else {
        assert(!q.choices && !solution.answer, id);
        // Keep solutions to the explicit drawing tasks visual, including
        // those that also allow a written description from the student.
        if (/\b(?:draw|sketch)\b/i.test(prompt.replace(/<[^>]*>/g, ' '))) {
          assert.match(solution.why, /<figure\b/, id + ' drawing task needs a solution diagram');
        }
        assert(solution.review?.trim(), id + ' missing scoring guide');
        const guide = solution.review.trim().replace(/\s+/g, ' ');
        assert(!scoringGuides.has(guide), id + ' repeats the scoring guide from ' + scoringGuides.get(guide));
        scoringGuides.set(guide, id);
        // A standalone part label used to lead straight into a substitution,
        // without any indication of which principle the calculation uses.
        assert.doesNotMatch(solution.why, /<p>(?:<b>)?\([a-d]\)(?:<\/b>)?<\/p>\s*<span class="fl-display">/,
          id + ' missing explanation before the calculation');
        // Some early questions have three or five parts, or no lettered
        // parts at all. Match the prompt instead of assuming four parts.
        const parts = [...prompt.matchAll(/<p>(?:<b>)?\(([a-z])\)/g)].map(m => m[1]);
        const solved = [...solution.why.matchAll(/<p><b>\(([a-z])\)<\/b>/g)].map(m => m[1]);
        assert.deepEqual(solved, parts, id + ' solution parts do not match the prompt');
        assert.doesNotMatch(solution.why, /^<p><b>Model (?:answer|response)<\/b><\/p>/,
          id + ' duplicate solution heading');
        if (q.id === 'Extension') extensions++;
        else frq++;
      }
      inspect(q, id);
      inspect(solution, id);
    }
    const reviewed = new Set(questions.map(q => q.section));
    for (const section of topics) {
      assert(reviewed.has(section), key + '/' + section + ' has no practice link');
    }
    for (const field of ['reference', 'mcqReference', 'frqReference']) {
      if (field in practice) {
        assert(typeof practice[field] === 'string' && practice[field].trim(), key + '/' + field);
        inspect(practice[field], key + '/' + field);
      }
    }
  }
}
assert.equal(Object.keys(catalog).length, 115);
assert.deepEqual([sections, mcq, frq, extensions, figures.size], [702, 5745, 2298, 1, 698]);
// Newly drawn answer sketches are separate from the original lesson figures.
const sketches = fs.readdirSync('feynman/figures').filter(s => s.startsWith('answer-'));
assert.deepEqual([...answerFigures].sort(), sketches.map(s => 'feynman/figures/' + s).sort(),
  'Answer sketch is missing from the worked solutions');
console.log({ sections, examples, checks, mcq, frq, extensions, expressions, figures: figures.size, answerFigures: answerFigures.size });
assert(solutionDisplays >= 2709, 'Missing worked solution equations');
assert(tables >= 201 && rubrics >= 160, 'Missing chapter data or scoring tables');
console.log({ solutionDisplays, tables, rubrics });
