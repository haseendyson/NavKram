// Opening page: a knowledge graph held in front of the name. Its points are white and out of focus, and turn to the colours of the seven pages near the pointer.
window.Graph = (() => {
  const box = document.querySelector('#landing .lgraph'); if (!box) return null;
  const [soft, fine] = box.querySelectorAll('canvas'), S = soft.getContext('2d'), F = fine.getContext('2d');
  // journeys, skills, test, pods, path, class, refresh
  const COL = [[150, 112, 255], [255, 104, 58], [72, 140, 255], [132, 226, 84], [255, 84, 150], [255, 176, 44], [36, 212, 190]];
  let seed = 29; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647, G = () => (R() + R() + R() - 1.5) / 1.5, rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`, lift = (c, k) => c.map(v => Math.round(v + (255 - v) * k));
  const make = f => { const c = document.createElement('canvas'); c.width = c.height = 128; f(c.getContext('2d')); return c; }, disc = (x, stops) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); stops.forEach(([p, c]) => g.addColorStop(p, c)); x.fillStyle = g; x.fillRect(0, 0, 128, 128); };
  // three pictures of each colour, and of white: a bright point, a soft ball, and a point far out of focus
  const WHITE = [255, 255, 255], pics = c => ({ point: make(x => disc(x, [[0, 'rgba(255,255,255,1)'], [.09, rgba(lift(c, .7), 1)], [.2, rgba(lift(c, .12), .9)], [.38, rgba(c, .32)], [.62, rgba(c, .08)], [1, rgba(c, 0)]])),
    ball: make(x => disc(x, [[0, rgba(lift(c, .22), .95)], [.32, rgba(c, .74)], [.62, rgba(c, .28)], [1, rgba(c, 0)]])), far: make(x => disc(x, [[0, rgba(c, .62)], [.55, rgba(c, .6)], [.78, rgba(lift(c, .2), .42)], [1, rgba(c, 0)]])) }), PIC = COL.map(pics), PALE = pics(WHITE);
  // a ball of points; each page has its own neighbourhood in it
  const N = [], E = [], HUB = COL.map((_, i) => { const y = 1 - (i + .5) / 7 * 2, r = Math.sqrt(1 - y * y), a = i * 2.4 + .6; return [Math.cos(a) * r * .66, y * .66, Math.sin(a) * r * .66]; });
  HUB.forEach((h, i) => { let j = 0; while (j < 13) { const p = j ? [h[0] + G() * .62, h[1] + G() * .62, h[2] + G() * .62] : h, d = Math.hypot(...p); if (d > 1.02 || (j && N.some(m => Math.hypot(m.p[0] - p[0], m.p[1] - p[1], m.p[2] - p[2]) < .17))) continue; N.push({ p, c: i, r: j ? .4 + R() * .65 : 1.55, f: R() * 6.28, s: .4 + R() * .6, d: R(), h: 0, vx: 0, vy: 0 }); j++; } });
  // it is uneven on purpose, but turns about its own middle, so it stays in one place
  const mid = [0, 1, 2].map(k => N.reduce((s, n) => s + n.p[k], 0) / N.length); N.forEach(n => { n.p = n.p.map((v, k) => (v - mid[k]) * 1.06); });
  const dist = (a, b) => Math.hypot(a.p[0] - b.p[0], a.p[1] - b.p[1], a.p[2] - b.p[2]), seen = new Set();
  const join = (i, j) => { const k = Math.min(i, j) * 999 + Math.max(i, j); if (i !== j && !seen.has(k)) { seen.add(k); E.push({ a: N[i], b: N[j], f: R(), s: .12 + R() * .2, lit: R() < .4 }); } };
  N.forEach((n, i) => { N.map((m, j) => [dist(n, m), j]).sort((a, b) => a[0] - b[0]).slice(1, 4).forEach(q => join(i, q[1])); }); HUB.forEach((_, i) => join(i * 13, (i + 1) % 7 * 13));
  let t = 0, B = 0, D = 1; const LOW = 4, mix = (c, h) => c.map(v => Math.round(255 + (v - 255) * h));
  // the canvases cover only the square around the graph, which keeps the movement smooth
  const fit = b => { B = b; D = Math.min(1.5, devicePixelRatio || 1); [soft, fine].forEach(c => { c.style.width = c.style.height = B + 'px'; }); fine.width = fine.height = Math.round(B * D); soft.width = soft.height = Math.ceil(B / LOW); };
  // at: { x, y } the middle and r the radius on screen; o: how far the graph has opened (0 to 1); hand: the pointer, or null; snap: no easing, for a still picture
  function draw(dt, at, o, hand, snap) {
    const b = Math.ceil(at.r * 2.9); if (b < 20) return; if (b !== B) fit(b); const X0 = at.x - B / 2, Y0 = at.y - B / 2; soft.style.transform = fine.style.transform = `translate(${X0}px,${Y0}px)`; t += dt; const Q = at.r, ry = t * .169, rx = .42, roll = t * .0525, cr = Math.cos(roll), sr = Math.sin(roll), cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), sc = .25 + .75 * o, reach = Q * .62;
    N.forEach(n => { const w = .012, x = (n.p[0] + Math.sin(t * n.s + n.f) * w) * sc, y = (n.p[1] + Math.cos(t * n.s * .8 + n.f) * w) * sc, z = (n.p[2] + Math.sin(t * n.s * .7 + n.f * 2) * w) * sc, X = x * cy + z * sy, Z = z * cy - x * sy, Y = y * cx - Z * sx, q = Z * cx + y * sx, k = 2.7 / (2.7 - q), U = X * cr - Y * sr, V = X * sr + Y * cr;
      let px = at.x + U * k * Q * .93, py = at.y + V * k * Q * .93, near = 0; if (hand) { const dx = px - hand.x, dy = py - hand.y, d = Math.hypot(dx, dy) || 1; near = Math.max(0, 1 - d / reach); near = near * near * (3 - 2 * near); const e = snap ? 1 : 1 - Math.exp(-dt * 5); n.vx += (dx / d * near * Q * .1 - n.vx) * e; n.vy += (dy / d * near * Q * .1 - n.vy) * e; } else { const e = snap ? 1 : 1 - Math.exp(-dt * 3); n.vx -= n.vx * e; n.vy -= n.vy * e; }
      // colour comes quickly and leaves slowly, so it trails behind the pointer
      const goal = Math.min(1, near * 1.7); n.h += (goal - n.h) * (snap ? 1 : 1 - Math.exp(-dt * (goal > n.h ? 9 : 1.1)));
      n.x = px + n.vx; n.y = py + n.vy; n.k = k; n.b = Math.min(1, Math.abs(q - .45) * .85); n.o = Math.max(0, Math.min(1, o * 2.2 - n.d * 1.2)); n.l = (.86 + .14 * Math.sin(t * (.7 + n.s) + n.f)) * (.2 + .8 * Math.max(0, Math.min(1, (q + 1) / 1.7))); });
    F.setTransform(D, 0, 0, D, -X0 * D, -Y0 * D); S.setTransform(1 / LOW, 0, 0, 1 / LOW, -X0 / LOW, -Y0 / LOW); [F, S].forEach(c => { c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(X0, Y0, B, B); c.globalCompositeOperation = 'lighter'; });
    const u = Q / 330, put = (c, n, kind, r, al) => { if (n.h < .99) { c.globalAlpha = al * (1 - n.h); c.drawImage(PALE[kind], n.x - r, n.y - r, r * 2, r * 2); } if (n.h > .01) { c.globalAlpha = Math.min(1, al * 1.1) * n.h; c.drawImage(PIC[n.c][kind], n.x - r, n.y - r, r * 2, r * 2); } };
    E.forEach(e => { const { a, b } = e, o2 = Math.min(a.o, b.o); if (o2 < .01) return; const blur = (a.b + b.b) / 2, hot = (a.h + b.h) / 2, paint = (c, al, w) => { const g = c.createLinearGradient(a.x, a.y, b.x, b.y); g.addColorStop(0, rgba(mix(COL[a.c], a.h), 1)); g.addColorStop(1, rgba(mix(COL[b.c], b.h), 1)); c.strokeStyle = g; c.globalAlpha = al * o2 * (a.l + b.l) / 2; c.lineWidth = w; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); };
      paint(S, .1 + hot * .35, (4 + blur * 6) * u); paint(F, (.5 + hot * .4) * (1 - blur * .7), Math.max(.8, 1.25 * u));
      // a light that travels along the line
      if (e.lit) { const p = (t * e.s + e.f) % 1, near = p < .5 ? a : b, r = (8 + blur * 8) * u * a.k; put(F, { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, h: near.h, c: near.c }, 'point', r, Math.sin(p * Math.PI) * o2 * (1 - blur * .5)); } });
    N.forEach(n => { if (n.o < .01) return; const big = n.r * n.k * u * (.5 + .5 * n.o) * (1 + n.h * .22); put(S, n, 'ball', (56 + n.h * 22) * big, (.36 - n.h * .08) * n.o * n.l);
      if (n.b > .5) put(F, n, 'far', (15 + n.b * 28) * big, n.o * n.l * (1 - n.b * .5)); else { const r = (19 + n.b * 22) * big; put(F, n, 'ball', r, n.o * n.l * (1 - n.b * .5)); put(F, n, 'point', r * 1.1, n.o * n.l * (1 - n.b)); } });
  }
  // the colours that are lit now, brightest first
  const lit = () => { const s = COL.map(() => 0); N.forEach(n => { s[n.c] += n.h; }); return s.map((v, i) => [v, i]).filter(v => v[0] > .35).sort((a, b) => b[0] - a[0]).map(v => v[1]); };
  return { draw, lit, COL };
})();
