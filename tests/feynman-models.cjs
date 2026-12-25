/* Run from the repository root with node tests/feynman-models.cjs */
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const katex = require('../feynman/katex/katex.min.js');
const dir = 'feynman/';
const read = s => fs.readFileSync(dir + s + '.js', 'utf8');
const context = vm.createContext({});
const run = source => vm.runInContext(source, context);
const catalog = run(read('catalog') + '\nFeynmanCatalog;');
const models = run(read('models') + '\nFeynmanModels;');
let count = 0, cases = 0, equations = 0;
const partial = process.argv.includes('--partial');
for (const vol of [1, 2, 3]) {
  if (partial && !fs.existsSync(dir + 'labs-' + vol + '.js')) continue;
  run(read('labs-' + vol));
}
function tex(s, key) {
  for (const [, text] of s.matchAll(/<span class="fl-(?:display|inline)">([^<]+)<\/span>/g)) {
    const src = text.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
    try {
      katex.renderToString(src, { throwOnError: true, strict: 'ignore' });
    } catch (e) { throw new Error(key + ' ' + src + '\n' + e.message); }
    equations++;
  }
}
function product(arr) {
  if (!arr.length) return [[]];
  const rest = product(arr.slice(1));
  return arr[0].flatMap(n => rest.map(r => [n, ...r]));
}
for (const key of Object.keys(catalog)) {
  const name = 'courses/' + key + '-intro';
  const lab = models.lookup(key);
  if (partial && !lab) continue;
  assert(lab?.title && lab.description && lab.controls?.length, key);
  const check = (expr, note) => assert(expr, key + ' ' + note);
  if (!partial || fs.existsSync(dir + name + '.js')) {
    const source = read(name);
    const doc = vm.runInNewContext(source, { Feynman: { add: (k, kind, data) => data } });
    check(doc.model && doc.title && doc.groups.length > 2, 'missing introduction');
    check(doc.groups.filter(g => g.body.includes('class="fl-lab"')).length === 1, 'missing model');
    check(doc.groups.some(g => g.kind === 'check' && g.answer), 'missing self-check');
    doc.groups.forEach(g => tex(g.body + (g.answer || ''), key));
    count++;
  }
  const inputs = lab.controls.map(([label, unit, min, max, step, start]) => {
    const aligned = x => Math.abs(x - Math.round(x)) < 1e-6;
    check(min <= start && start <= max && min < max && step > 0, label);
    check(aligned((max - min) / step) && aligned((start - min) / step), 'step ' + label);
    return [...new Set([min, max, start, ...[.25, .5, .75].map(t => min + step * Math.round(t * (max - min) / step))])];
  });
  for (const args of product(inputs)) {
    const results = lab.readings(...args);
    for (const [label, value] of results) {
      check(typeof value === 'string' ? !!value : Number.isFinite(value), 'reading ' + label + ' at ' + args);
    }
    for (const w of lab.chart ? [352, 600] : [540]) {
      const svg = lab.draw(w, ...args);
      check(!/NaN|undefined|Infinity|<script/.test(svg), 'invalid drawing at ' + args);
      if (lab.chart) {
        for (const [, x, y] of svg.matchAll(/[LM](-?[.\d]+),(-?[.\d]+)/g)) {
          if (+x < 0 || +x > w || +y < 37.99 || +y > (w === 352 ? 188.01 : 221.01))
            throw new Error(key + ' graph outside axes at ' + args + ' pixel ' + [x, y]);
        }
      }
      cases++;
    }
  }
}
if (!partial) assert.equal(count, 115);
console.log(count, 'introductions,', equations, 'math expressions,', cases, 'interactive figure checks passed.');
