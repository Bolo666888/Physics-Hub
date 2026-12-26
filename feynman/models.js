/* Small, dependency-free interactive figures for the chapter openers. A volume
   defines its own physical quantities, units, relations and experiments. */
'use strict';
const FeynmanModels = (() => {
  const labs = new Map();
  const requests = new Map();
  const gold = '#ffbb78', blue = '#87d8ff', violet = '#c6aaff', pale = '#a5b6d1', edge = '#7083a2';
  const paper = '#0b121e', white = '#edf3ff';
  const rad = Math.PI / 180;
  const { cos, sin, sqrt, PI, exp, abs, hypot } = Math;
  const fmt = x => {
    if (typeof x !== 'number') return x;
    if (abs(x) < 1e-12) return '0';
    return Number(x.toPrecision(4)).toString().replaceAll('-', '−');
  };
  const escape = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const display = (x, unit) => fmt(x) + (unit ? (unit === '°' || unit === '%' ? '' : ' ') + unit : '');
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const line = (x, y, X, Y, color = edge, w = 1.5, dash = '') =>
    `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${color}" stroke-width="${w}" stroke-dasharray="${dash || 'none'}"/>`;
  const circle = (x, y, r, fill = gold, stroke = 'none', w = 1.5) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, width, height, fill, stroke = 'none', r = 3) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`;
  const path = (d, color = gold, w = 2.6, fill = 'none', dash = '') =>
    `<path d="${d}" stroke="${color}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" fill="${fill}" stroke-dasharray="${dash || 'none'}"/>`;
  const label = (x, y, text, color = pale, anchor = 'middle', size = 17) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}">${escape(text)}</text>`;
  function arrow(x, y, X, Y, color = gold, w = 3, head = 10) {
    const dx = X - x, dy = Y - y, len = hypot(dx, dy);
    if (len < .1) return '';
    const s = Math.min(head, .6 * len) / len;
    const a = dx * s, b = dy * s;
    return line(x, y, X - .7 * a, Y - .7 * b, color, w) +
      path(`M ${X},${Y} l ${-a + b * .52},${-b - a * .52} l ${-b * 1.04},${a * 1.04} Z`, color, 1, color);
  }
  function trace(n, coord, ...style) {
    const d = repeat(n + 1, i => {
      const [x, y] = coord(i / n, i);
      return (i ? 'L' : 'M') + x.toFixed(2) + ',' + y.toFixed(2);
    });
    return path(d, ...style);
  }

  // A chart uses its first control as the horizontal coordinate. Additional
  // parameters change the experiment itself, so redraw both the curve and data.
  function chart(title, description, input, output, fn, options = {}) {
    const [name, unit, xmin, xmax] = input;
    const [yname, yunit, ymin, ymax] = output;
    const alt = options.compare;
    const readings = (...args) => [[yname, fn(...args), yunit],
      ...(alt ? [[alt[0], alt[1](...args), yunit]] : []),
      ...(options.extra?.(...args) || [])];
    function draw(width, at, ...params) {
      const compact = width < 450;
      const start = compact ? 53 : 64, right = width - 24;
      const top = 38, base = compact ? 188 : 221;
      const fs = compact ? 12 : 14;
      const X = x => start + (x - xmin) / (xmax - xmin) * (right - start);
      const Y = y => base - (y - ymin) / (ymax - ymin) * (base - top);
      const caption = (s, u) => u ? s + ' (' + u + ')' : s;
      let axes = label(start, top - 17, caption(options.axis || yname, yunit), pale, 'start', fs) +
        label((start + right) / 2, base + 44, caption(name, unit), pale, 'middle', fs);
      const vgrid = compact ? 2 : 4;
      for (let i = 0; i <= vgrid; i++) {
        const x = xmin + (xmax - xmin) * i / vgrid;
        axes += line(X(x), top, X(x), base, abs(x) < 1e-10 ? edge : '#243044', 1) +
          label(X(x), base + 20, fmt(x), pale, 'middle', fs);
      }
      for (let i = 0; i <= 4; i++) {
        const y = ymin + (ymax - ymin) * i / 4;
        axes += line(start, Y(y), right, Y(y), abs(y) < 1e-10 ? edge : '#29364a', 1) +
          label(start - 8, Y(y) + fs / 3, fmt(y), pale, 'end', fs);
      }
      const curve = (f, color) => {
        const y = f(at, ...params);
        const stroke = trace(options.samples || 300, t => {
          const x = xmin + t * (xmax - xmin);
          return [X(x), Y(f(x, ...params))];
        }, color, compact ? 2 : 2.7, 'none', color === blue ? '6 5' : '');
        return stroke + circle(X(at), Y(y), compact ? 4.6 : 6, color, paper, 1.7);
      };
      return axes + line(X(at), top, X(at), base, pale, 1.1, '3 5') +
        (alt ? curve(alt[1], blue) : '') + curve(fn, gold);
    }
    return { title, description, controls: [input, ...(options.controls || [])], draw, readings, chart: true, compare: !!alt };
  }

  function lookup(key) {
    const [vol, number] = key.split('-').map(Number);
    return labs.get(vol)?.[number];
  }
  function mount(article, key) {
    const slot = article.querySelector('.fl-lab');
    const lab = lookup(key);
    const { title, description, controls, readings, draw } = lab;
    const control = ([name, unit, min, max, step, initial], n) => `<label>
      <span>${escape(name)}<span class="fl-setting"></span></span>
      <input type="range" aria-label="${escape(name)}" min="${min}" max="${max}" step="${step}" value="${initial}" id="fl-param-${n}">
    </label>`;
    slot.innerHTML = `<div class="fl-lab-head"><h4>${escape(title)}</h4><button type="button">Reset</button></div>
      <p>${escape(description)}</p>
      <svg role="img" aria-label="${escape(title)}" xmlns="http://www.w3.org/2000/svg"></svg>
      <div class="fl-results" aria-live="polite" aria-atomic="true"></div>
      <div class="fl-controls">${controls.map(control).join('')}</div>`;
    const svg = slot.querySelector('svg');
    const sliders = [...slot.querySelectorAll('input')];
    const values = [...slot.querySelectorAll('.fl-setting')];
    const data = slot.querySelector('.fl-results');
    const update = () => {
      const args = sliders.map(s => s.valueAsNumber);
      const compact = slot.clientWidth < 485;
      const w = lab.chart ? compact ? 352 : 600 : 540;
      const h = lab.chart ? compact ? 244 : 278 : 258;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.innerHTML = draw(w, ...args);
      const results = readings(...args);
      data.innerHTML = results.map(([name, num, unit], index) =>
        `<span${index === 1 && lab.compare ? ' class="fl-compare"' : ''}>${escape(name)}<strong>${escape(display(num, unit))}</strong></span>`
      ).join('');
      sliders.forEach((s, i) => {
        const text = display(args[i], controls[i][1]);
        values[i].textContent = text;
        s.setAttribute('aria-valuetext', text);
      });
      const info = results.map(([name, num, unit]) => name + ' ' + display(num, unit)).join(', ');
      svg.setAttribute('aria-label', title + '. ' + info + '.');
    };
    for (const input of sliders) input.addEventListener('input', update);
    slot.querySelector('button').onclick = () => {
      sliders.forEach((s, i) => { s.value = controls[i][5]; });
      update();
    };
    if (lab.chart) {
      svg.classList.add('fl-scrub');
      const scrub = e => {
        const { left, width } = svg.getBoundingClientRect();
        const w = svg.viewBox.baseVal.width;
        const offset = w < 450 ? 53 : 64;
        const fraction = ((e.clientX - left) * w / width - offset) / (w - 24 - offset);
        const [, , min, max] = controls[0];
        sliders[0].value = min + fraction * (max - min);
        update();
      };
      svg.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        svg.setPointerCapture(e.pointerId);
        scrub(e);
      });
      svg.addEventListener('pointermove', e => { if (svg.hasPointerCapture(e.pointerId)) scrub(e); });
    }
    // Recalculate graph labels when a narrow reading column changes size.
    if (lab.chart && 'ResizeObserver' in window) {
      const observer = new ResizeObserver(() => {
        if (!slot.isConnected) observer.disconnect();
        else update();
      });
      observer.observe(slot);
    }
    update();
  }

  function register(volume, factory) {
    const definitions = factory({ chart, line, circle, box, path, label, arrow, trace, repeat,
      fmt, rad, cos, sin, sqrt, PI, exp, abs, hypot, gold, blue, violet, pale, edge, paper, white });
    labs.set(volume, definitions);
  }
  function ready(volume) {
    if (labs.has(volume)) return Promise.resolve();
    if (requests.has(volume)) return requests.get(volume);
    const loading = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'feynman/labs-' + volume + '.js';
      script.onload = script.onerror = () => {
        script.remove();
        requests.delete(volume);
        if (labs.has(volume)) resolve();
        else reject(new Error('Unable to load chapter models for volume ' + volume));
      };
      document.head.append(script);
    });
    requests.set(volume, loading);
    return loading;
  }
  return { register, ready, lookup, mount };
})();
