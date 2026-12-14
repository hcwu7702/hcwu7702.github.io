// Projects page: highlight a diagram block and its project card together.
(function () {
  function init() {
    var layout = document.querySelector('.loop-layout');
    if (!layout) return;
    function set(block, on) {
      document.querySelectorAll('.loop-layout [data-block~="' + block + '"]').forEach(function (el) {
        el.classList.toggle('is-linked', on);
      });
    }
    document.querySelectorAll('.loop-layout [data-block]').forEach(function (el) {
      var bs = el.getAttribute('data-block').split(' ');
      function all(on) { bs.forEach(function (b) { set(b, on); }); }
      el.addEventListener('mouseenter', function () { all(true); });
      el.addEventListener('mouseleave', function () { all(false); });
      el.addEventListener('focusin', function () { all(true); });
      el.addEventListener('focusout', function () { all(false); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

// Projects page: shrink the whole map so it fits in one screen (below the header and title).
(function () {
  function fit() {
    var map = document.querySelector('.loop-layout');
    if (!map) return;
    map.style.zoom = '';
    if (window.innerWidth <= 1000) return;          // phones/tablets: normal stacked layout
    var top = map.getBoundingClientRect().top + window.scrollY;
    var h = map.offsetHeight;
    var room = window.innerHeight - top - 16;
    if (h <= room) return;
    var z = Math.max(0.62, room / h);
    map.style.zoom = z.toFixed(3);
    // correct for rounding: shrink a little more until the bottom is on screen
    for (var i = 0; i < 6 && z > 0.62 && map.getBoundingClientRect().bottom + window.scrollY > window.innerHeight - 8; i++) {
      z -= 0.015; map.style.zoom = z.toFixed(3);
    }
  }
  window.addEventListener('load', fit);
  window.addEventListener('resize', fit);
  if (document.readyState !== 'loading') fit(); else document.addEventListener('DOMContentLoaded', fit);
})();

// Projects page: draw connectors from each tile group to its diagram block (desktop only).
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function draw() {
    var lay = document.querySelector('.loop-layout');
    if (!lay) return;
    var old = lay.querySelector('.loop-links'); if (old) old.remove();
    if (window.innerWidth <= 1000) return;
    var z = parseFloat(lay.style.zoom) || 1;
    var L = lay.getBoundingClientRect();
    function R(el) { var r = el.getBoundingClientRect();
      return { l: (r.left - L.left) / z, t: (r.top - L.top) / z, r: (r.right - L.left) / z, b: (r.bottom - L.top) / z,
               cx: ((r.left + r.right) / 2 - L.left) / z, cy: ((r.top + r.bottom) / 2 - L.top) / z }; }
    function node(b) { var n = lay.querySelector('.map-node[data-block="' + b + '"]');
      return n && R(n.querySelector('rect') || n); }
    function tilesBox(slot) { var ts = slot.querySelectorAll('.tile'); if (!ts.length) return null;
      var a = R(ts[0]); ts.forEach(function (t) { var q = R(t); a.l = Math.min(a.l, q.l); a.t = Math.min(a.t, q.t); a.r = Math.max(a.r, q.r); a.b = Math.max(a.b, q.b); }); return a; }
    function ink(slot, v) { return getComputedStyle(slot).getPropertyValue(v || '--ink').trim() || '#555'; }
    var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'loop-links'); svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', lay.offsetWidth); svg.setAttribute('height', lay.offsetHeight);
    function path(pts, color, block, dotAt) {
      var g = document.createElementNS(NS, 'g'); g.setAttribute('data-block', block); g.setAttribute('class', 'loop-link');
      var p = document.createElementNS(NS, 'polyline');
      p.setAttribute('points', pts.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '));
      p.setAttribute('stroke', color); g.appendChild(p);
      // tab on the tile end (a short bar across the line), filled dot on the block end
      var a = pts[0], b2 = pts[1], tab = document.createElementNS(NS, 'rect');
      var vert = Math.abs(a[0] - b2[0]) < Math.abs(a[1] - b2[1]) * 3;
      tab.setAttribute('x', vert ? a[0] - 9 : a[0] - 2.5); tab.setAttribute('y', vert ? a[1] - 2.5 : a[1] - 9);
      tab.setAttribute('width', vert ? 18 : 5); tab.setAttribute('height', vert ? 5 : 18); tab.setAttribute('rx', 2);
      tab.setAttribute('fill', color); g.appendChild(tab);
      var e = pts[pts.length - 1], c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', e[0]); c.setAttribute('cy', e[1]); c.setAttribute('r', 6); c.setAttribute('fill', color);
      c.setAttribute('stroke', '#fff'); c.setAttribute('stroke-width', 1.5); g.appendChild(c);
      svg.appendChild(g);
    }
    var S = function (b) { return lay.querySelector('.loop-slot--' + b); };
    var nav = S('navigation'), obs = S('observation'), loc = S('locomotion'), est = S('estimation'), env = S('environment'), br = S('bridge');
    var t, n;
    // plain segment, same style, no end dot
    function seg(pts, color, block) {
      var g = document.createElementNS(NS, 'g'); g.setAttribute('data-block', block); g.setAttribute('class', 'loop-link');
      var p = document.createElementNS(NS, 'polyline');
      p.setAttribute('points', pts.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '));
      p.setAttribute('stroke', color); g.appendChild(p); svg.appendChild(g);
    }
    // connect a tile group to its block: one tile -> straight line to the tile's middle;
    // several tiles -> a bracket touching the middle of each tile's facing edge, then one stem to the block
    function link(slot, block, side) {
      var n = node(block); if (!slot || !n) return;
      var ts = [].map.call(slot.querySelectorAll('.tile'), R); if (!ts.length) return;
      var c = ink(slot), vert = side === 'down' || side === 'up';
      if (ts.length === 1) { var q = ts[0];
        if (side === 'down') { var x = Math.max(n.l + 16, Math.min(n.r - 16, q.cx)); path([[x, q.b], [x, n.t]], c, block); }
        if (side === 'up')   { var x2 = Math.max(n.l + 16, Math.min(n.r - 16, q.cx)); path([[x2, q.t], [x2, n.b]], c, block); }
        if (side === 'right') { var y = Math.max(n.t + 12, Math.min(n.b - 12, q.cy)); path([[q.r, y], [n.l, y]], c, block); }
        if (side === 'left')  { var y2 = Math.max(n.t + 12, Math.min(n.b - 12, q.cy)); path([[q.l, y2], [n.r, y2]], c, block); }
        return; }
      var edge, far, bar, lo, hi, stem;
      if (vert) {
        edge = side === 'down' ? Math.max.apply(null, ts.map(function (q) { return q.b; })) : Math.min.apply(null, ts.map(function (q) { return q.t; }));
        far = side === 'down' ? n.t : n.b;
        bar = edge + (far - edge) * 0.4;
        ts.forEach(function (q) { seg([[q.cx, side === 'down' ? q.b : q.t], [q.cx, bar]], c, block); });
        lo = Math.min.apply(null, ts.map(function (q) { return q.cx; })); hi = Math.max.apply(null, ts.map(function (q) { return q.cx; }));
        seg([[lo, bar], [hi, bar]], c, block);
        stem = Math.max(lo, Math.min(hi, Math.max(n.l + 16, Math.min(n.r - 16, n.cx))));
        path([[stem, bar], [stem, far]], c, block);
      } else {
        edge = side === 'right' ? Math.max.apply(null, ts.map(function (q) { return q.r; })) : Math.min.apply(null, ts.map(function (q) { return q.l; }));
        far = side === 'right' ? n.l : n.r;
        bar = edge + (far - edge) * 0.4;
        ts.forEach(function (q) { seg([[side === 'right' ? q.r : q.l, q.cy], [bar, q.cy]], c, block); });
        lo = Math.min.apply(null, ts.map(function (q) { return q.cy; })); hi = Math.max.apply(null, ts.map(function (q) { return q.cy; }));
        seg([[bar, lo], [bar, hi]], c, block);
        stem = Math.max(lo, Math.min(hi, n.cy));
        path([[bar, stem], [far, stem]], c, block);
      }
    }
    // simple straight lines; only the bottom (State Estimation) pair uses a bracket
    function snapX(slot, n) { var best = n.cx, d = 1e9;
      slot.querySelectorAll('.tile').forEach(function (tl) { var q = R(tl); var dd = Math.abs(q.cx - n.cx); if (dd < d) { d = dd; best = q.cx; } });
      return Math.max(n.l + 16, Math.min(n.r - 16, best)); }
    var sx;
    if (nav && (t = tilesBox(nav)) && (n = node('navigation'))) path([[t.r, n.cy], [n.l, n.cy]], ink(nav), 'navigation');
    if (env && (t = tilesBox(env)) && (n = node('environment'))) path([[t.l, n.cy], [n.r, n.cy]], ink(env), 'environment');
    if (obs && (t = tilesBox(obs)) && (n = node('observation'))) { sx = snapX(obs, n); path([[sx, t.b], [sx, n.t]], ink(obs), 'observation'); }
    if (loc && (t = tilesBox(loc)) && (n = node('locomotion'))) { sx = snapX(loc, n); path([[sx, t.b], [sx, n.t]], ink(loc), 'locomotion'); }
    if (est && (t = tilesBox(est)) && (n = node('estimation'))) { sx = snapX(est, n); path([[sx, t.t], [sx, n.b]], ink(est), 'estimation'); }
    var x;
    // Gait Energy tile joins its neighbouring tiles: left to the last Locomotion tile, down to the first Isaac-Sim tile
    var gt = br && br.querySelector('.tile');
    if (gt) { var g0 = R(gt);
      var lt = loc && loc.querySelectorAll('.tile'); lt = lt && lt[lt.length - 1];
      if (lt) { var a1 = R(lt), y = (Math.max(g0.t, a1.t) + Math.min(g0.b, a1.b)) / 2; path([[g0.l, y], [a1.r, y]], ink(loc), 'locomotion'); }
      var et = env && env.querySelector('.tile');
      if (et) { var e1 = R(et); x = (Math.max(g0.l, e1.l) + Math.min(g0.r, e1.r)) / 2; path([[x, g0.b], [x, e1.t]], ink(env), 'environment'); }
    }
    if (br && (t = tilesBox(br))) {
      var nl = node('locomotion'), ne = node('environment'), frame = lay.querySelector('.map-frame');
      var topB = Math.max((obs && tilesBox(obs) || t).b, (loc && tilesBox(loc) || t).b, t.b);
      var fr = frame ? R(frame).t : nl.t - 20;
      var yG = Math.min((topB + fr) / 2, fr - 2), yE = (fr + Math.min(nl.t, ne.t)) / 2;
      if (yG <= topB + 2) yG = (fr + yE) / 2;
      // one short straight line to the nearest block (Robot and Environment); the tile's green/grey top border shows the Locomotion link
    }
    lay.appendChild(svg);
  }
  var tm; function later() { clearTimeout(tm); tm = setTimeout(draw, 60); }
  window.addEventListener('load', later);
  window.addEventListener('resize', later);
  if (document.readyState !== 'loading') later(); else document.addEventListener('DOMContentLoaded', later);
  document.addEventListener('load', function (e) { if (e.target.tagName === 'IMG') later(); }, true);
})();
