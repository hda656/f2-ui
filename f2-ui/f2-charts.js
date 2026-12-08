/*! f2-charts.js 0.1.0 — biểu đồ SVG nhẹ dùng token F2. Không phụ thuộc thư viện.
 *  F2Chart.bar(el, {labels, values, name, unit})
 *  F2Chart.line(el, {labels, series:[{name, values}], unit, area})
 *  F2Chart.heat(el, {rows, cols, values:[[...]], name, unit})
 *  Màu: phân loại --viz-1..5 (đã kiểm mù màu, sáng và tối), độ lớn --chart-01..05 (thang xanh của F2).
 *  Mỗi biểu đồ có tooltip khi rê/chạm, chú giải khi ≥ 2 chuỗi, và bảng dữ liệu thay thế cho trình đọc màn hình. */
(function (root) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var fmt = function (v) { return typeof v === 'number' ? v.toLocaleString((document.documentElement.lang||'vi').slice(0,2)==='en'?'en-US':'vi-VN') : String(v); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function niceMax(m) { if (m <= 0) return 1; var p = Math.pow(10, Math.floor(Math.log10(m))), n = m / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; }
  function ticks(max) { var out = []; for (var i = 0; i <= 4; i++) out.push(max * i / 4); return out; }
  function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }

  /* Khung chung: figure > legend? > .f2c-plot(svg + tooltip) > details(bảng) */
  function frame(host, opt, legendItems, table) {
    host.innerHTML = '';
    var fig = document.createElement('figure'); fig.className = 'f2c';
    if (legendItems && legendItems.length > 1) {
      var lg = document.createElement('div'); lg.className = 'f2c-legend';
      lg.innerHTML = legendItems.map(function (it) { return '<span><i style="background:var(' + it.c + ')"></i>' + esc(it.n) + '</span>'; }).join('');
      fig.appendChild(lg);
    }
    var plot = document.createElement('div'); plot.className = 'f2c-plot'; fig.appendChild(plot);
    var tip = document.createElement('div'); tip.className = 'f2c-tip'; tip.hidden = true; tip.setAttribute('aria-hidden', 'true'); plot.appendChild(tip);
    var det = document.createElement('details'); det.className = 'f2c-table';
    det.innerHTML = '<summary>Xem dạng bảng</summary><div class="table-wrap"><table><caption class="sr-only">' + esc(opt.name || 'Dữ liệu biểu đồ') + '</caption><thead><tr>' + table.head.map(function (h, i) { return '<th scope="col"' + (i ? ' class="num"' : '') + '>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' + table.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td class="num">' + fmt(c) + '</td>' : '<th scope="row">' + esc(c) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    fig.appendChild(det);
    host.appendChild(fig);
    return { plot: plot, tip: tip };
  }
  function showTip(tip, plot, html, x, y) {
    tip.innerHTML = html; tip.hidden = false;
    var w = tip.offsetWidth, pw = plot.clientWidth;
    tip.style.left = Math.max(0, Math.min(pw - w, x - w / 2)) + 'px';
    tip.style.top = Math.max(0, y - tip.offsetHeight - 10) + 'px';
  }
  function watch(host, draw) {
    draw();
    if (root.ResizeObserver) { var last = host.clientWidth; new ResizeObserver(function () { if (Math.abs(host.clientWidth - last) > 4) { last = host.clientWidth; draw(); } }).observe(host); }
  }
  function axes(svg, W, H, m, max, unit) {
    var g = el('g', { 'class': 'f2c-grid', 'aria-hidden': 'true' }, svg);
    ticks(max).forEach(function (t) {
      var y = m.t + (H - m.t - m.b) * (1 - t / max);
      el('line', { x1: m.l, x2: W - m.r, y1: y, y2: y, 'class': t === 0 ? 'base' : '' }, g);
      var tx = el('text', { x: m.l - 8, y: y + 4, 'text-anchor': 'end' }, g); tx.textContent = fmt(t) + (t && unit ? '' : '');
    });
  }

  function bar(host, opt) {
    var table = { head: ['', opt.name + (opt.unit ? ' (' + opt.unit + ')' : '')], rows: opt.labels.map(function (l, i) { return [l, opt.values[i]]; }) };
    var f = frame(host, opt, null, table);
    watch(host, function () {
      var old = f.plot.querySelector('svg'); if (old) old.remove();
      var W = Math.max(280, f.plot.clientWidth), H = opt.height || 240, m = { t: 12, r: 8, b: 28, l: 44 };
      var max = niceMax(Math.max.apply(null, opt.values));
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', height: H, role: 'img', 'aria-label': (opt.name || 'Biểu đồ cột') + ': ' + opt.labels.map(function (l, i) { return l + ' ' + fmt(opt.values[i]); }).join(', ') });
      f.plot.insertBefore(svg, f.tip);
      axes(svg, W, H, m, max);
      var n = opt.values.length, band = (W - m.l - m.r) / n, bw = Math.max(6, Math.min(40, band * 0.6));
      var g = el('g', {}, svg), base = H - m.b;
      opt.values.forEach(function (v, i) {
        var x = m.l + band * i + (band - bw) / 2, y = m.t + (base - m.t) * (1 - v / max), r = Math.min(4, bw / 2, base - y);
        var bar = el('path', { 'class': 'f2c-bar', d: 'M' + x + ',' + base + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + bw - r) + 'Q' + (x + bw) + ',' + y + ' ' + (x + bw) + ',' + (y + r) + 'V' + base + 'Z', fill: 'var(' + (opt.color || '--viz-1') + ')' }, g);
        var lx = el('text', { x: m.l + band * i + band / 2, y: H - 8, 'text-anchor': 'middle', 'class': 'f2c-x' }, svg); lx.textContent = opt.labels[i];
        var hit = el('rect', { x: m.l + band * i, y: m.t, width: band, height: base - m.t, fill: 'transparent' }, svg);
        hit.addEventListener('pointerenter', function () { bar.classList.add('on'); showTip(f.tip, f.plot, '<b>' + esc(opt.labels[i]) + '</b><span>' + esc(opt.name) + ': <b>' + fmt(v) + '</b> ' + esc(opt.unit || '') + '</span>', (x + bw / 2) * f.plot.clientWidth / W, y * (svg.getBoundingClientRect().height / H)); });
        hit.addEventListener('pointerleave', function () { bar.classList.remove('on'); f.tip.hidden = true; });
      });
      if (n > 8) [].forEach.call(svg.querySelectorAll('.f2c-x'), function (t, i) { if (i % Math.ceil(n / 8)) t.remove(); });
    });
  }

  function line(host, opt) {
    var S = opt.series.slice(0, 5); // tối đa 5 chuỗi; nhiều hơn thì gộp "Khác" hoặc tách biểu đồ
    var table = { head: [''].concat(S.map(function (s) { return s.name; })), rows: opt.labels.map(function (l, i) { return [l].concat(S.map(function (s) { return s.values[i]; })); }) };
    var f = frame(host, opt, S.map(function (s, i) { return { n: s.name, c: '--viz-' + (i + 1) }; }), table);
    watch(host, function () {
      var old = f.plot.querySelector('svg'); if (old) old.remove();
      var direct = S.length >= 2 && S.length <= 4;
      var W = Math.max(280, f.plot.clientWidth), H = opt.height || 260, m = { t: 12, r: direct ? 96 : 12, b: 28, l: 44 };
      var all = []; S.forEach(function (s) { all = all.concat(s.values); });
      var max = niceMax(Math.max.apply(null, all)), base = H - m.b, n = opt.labels.length;
      var X = function (i) { return m.l + (W - m.l - m.r) * (n === 1 ? 0.5 : i / (n - 1)); }, Y = function (v) { return m.t + (base - m.t) * (1 - v / max); };
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', height: H, role: 'img', 'aria-label': (opt.name || 'Biểu đồ đường') + ', ' + S.length + ' chuỗi. Xem bảng bên dưới để đọc số liệu.' });
      f.plot.insertBefore(svg, f.tip);
      axes(svg, W, H, m, max);
      var step = Math.ceil(n / 8);
      opt.labels.forEach(function (l, i) { if (i % step) return; var t = el('text', { x: X(i), y: H - 8, 'text-anchor': 'middle', 'class': 'f2c-x' }, svg); t.textContent = l; });
      var ends = [];
      S.forEach(function (s, k) {
        var c = 'var(--viz-' + (k + 1) + ')', d = s.values.map(function (v, i) { return (i ? 'L' : 'M') + X(i) + ',' + Y(v); }).join('');
        if (opt.area) el('path', { d: d + 'L' + X(n - 1) + ',' + base + 'L' + X(0) + ',' + base + 'Z', fill: c, 'fill-opacity': S.length > 1 ? 0.08 : 0.14, 'class': 'f2c-area' }, svg);
        el('path', { d: d, fill: 'none', stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'class': 'f2c-line' }, svg);
        ends.push({ y: Y(s.values[n - 1]), name: s.name, c: c });
      });
      if (direct) { // nhãn trực tiếp ở cuối đường, đẩy cách nhau tối thiểu 16px
        ends.sort(function (a, b) { return a.y - b.y; });
        for (var i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 16) ends[i].y = ends[i - 1].y + 16;
        ends.forEach(function (e) { el('circle', { cx: W - m.r + 10, cy: e.y, r: 4, fill: e.c }, svg); var t = el('text', { x: W - m.r + 18, y: e.y + 4, 'class': 'f2c-dl' }, svg); t.textContent = e.name; });
      }
      var cross = el('line', { y1: m.t, y2: base, 'class': 'f2c-cross', visibility: 'hidden' }, svg);
      var dots = S.map(function (s, k) { return el('circle', { r: 4, fill: 'var(--viz-' + (k + 1) + ')', 'class': 'f2c-dot', visibility: 'hidden' }, svg); });
      var hit = el('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: base - m.t, fill: 'transparent' }, svg);
      function at(evt) {
        var r = svg.getBoundingClientRect(), sx = (evt.clientX - r.left) * W / r.width;
        var i = Math.max(0, Math.min(n - 1, Math.round((sx - m.l) / ((W - m.l - m.r) / Math.max(1, n - 1)))));
        cross.setAttribute('x1', X(i)); cross.setAttribute('x2', X(i)); cross.setAttribute('visibility', 'visible');
        dots.forEach(function (d, k) { d.setAttribute('cx', X(i)); d.setAttribute('cy', Y(S[k].values[i])); d.setAttribute('visibility', 'visible'); });
        showTip(f.tip, f.plot, '<b>' + esc(opt.labels[i]) + '</b>' + S.map(function (s, k) { return '<span><i style="background:var(--viz-' + (k + 1) + ')"></i>' + esc(s.name) + ': <b>' + fmt(s.values[i]) + '</b> ' + esc(opt.unit || '') + '</span>'; }).join(''), X(i) * r.width / W, Math.min.apply(null, S.map(function (s) { return Y(s.values[i]); })) * r.height / H);
      }
      hit.addEventListener('pointermove', at); hit.addEventListener('pointerdown', at);
      hit.addEventListener('pointerleave', function () { cross.setAttribute('visibility', 'hidden'); dots.forEach(function (d) { d.setAttribute('visibility', 'hidden'); }); f.tip.hidden = true; });
    });
  }

  function heat(host, opt) {
    var flat = []; opt.values.forEach(function (r) { flat = flat.concat(r); });
    var lo = Math.min.apply(null, flat), hi = Math.max.apply(null, flat), bins = 5;
    var bin = function (v) { return hi === lo ? 3 : Math.min(bins, 1 + Math.floor((v - lo) / (hi - lo) * bins)); };
    var table = { head: [''].concat(opt.cols), rows: opt.rows.map(function (r, i) { return [r].concat(opt.values[i]); }) };
    var f = frame(host, opt, null, table);
    var scale = document.createElement('div'); scale.className = 'f2c-scale';
    var edges = []; for (var b = 0; b <= bins; b++) edges.push(Math.round(lo + (hi - lo) * b / bins));
    scale.innerHTML = '<span>' + fmt(edges[0]) + '</span>' + [1, 2, 3, 4, 5].map(function (b) { return '<i style="background:var(--chart-0' + b + ')"></i>'; }).join('') + '<span>' + fmt(edges[bins]) + ' ' + esc(opt.unit || '') + '</span>';
    f.plot.parentNode.insertBefore(scale, f.plot);
    watch(host, function () {
      var old = f.plot.querySelector('svg'); if (old) old.remove();
      var W = Math.max(280, f.plot.clientWidth), m = { t: 4, r: 4, b: 24, l: 72 }, nc = opt.cols.length, nr = opt.rows.length;
      var cw = (W - m.l - m.r) / nc, ch = Math.min(36, Math.max(22, cw)), H = m.t + ch * nr + m.b;
      var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', height: H, role: 'img', 'aria-label': (opt.name || 'Bản đồ nhiệt') + ', ' + nr + ' hàng × ' + nc + ' cột. Xem bảng bên dưới để đọc số liệu.' });
      f.plot.insertBefore(svg, f.tip);
      opt.rows.forEach(function (rn, r) {
        var t = el('text', { x: m.l - 8, y: m.t + ch * r + ch / 2 + 4, 'text-anchor': 'end', 'class': 'f2c-x' }, svg); t.textContent = rn;
        opt.cols.forEach(function (cn, c) {
          var v = opt.values[r][c], x = m.l + cw * c, y = m.t + ch * r;
          var cell = el('rect', { x: x + 1, y: y + 1, width: cw - 2, height: ch - 2, rx: 3, fill: 'var(--chart-0' + bin(v) + ')', 'class': 'f2c-cell' }, svg);
          cell.addEventListener('pointerenter', function () { cell.classList.add('on'); showTip(f.tip, f.plot, '<b>' + esc(rn) + ' · ' + esc(cn) + '</b><span>' + esc(opt.name) + ': <b>' + fmt(v) + '</b> ' + esc(opt.unit || '') + '</span>', (x + cw / 2) * f.plot.clientWidth / W, y * (svg.getBoundingClientRect().height / H)); });
          cell.addEventListener('pointerleave', function () { cell.classList.remove('on'); f.tip.hidden = true; });
        });
      });
      opt.cols.forEach(function (cn, c) { var t = el('text', { x: m.l + cw * c + cw / 2, y: H - 6, 'text-anchor': 'middle', 'class': 'f2c-x' }, svg); t.textContent = cn; });
    });
  }

  function init(scope) {
    [].forEach.call((scope || document).querySelectorAll('[data-f2-chart]'), function (h) {
      if (h.__f2c) return; h.__f2c = 1;
      try { var o = JSON.parse(h.querySelector('script[type="application/json"]').textContent); ({ bar: bar, line: line, heat: heat })[h.getAttribute('data-f2-chart')](h, o); } catch (e) { h.textContent = 'Không đọc được dữ liệu biểu đồ.'; }
    });
  }
  root.F2Chart = { bar: bar, line: line, heat: heat, init: init };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); }); else init();
})(window);
