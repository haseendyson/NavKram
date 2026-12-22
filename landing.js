// Landing page: the name grows from thin to bold, letter by letter, in white, then its letters part and the knowledge graph opens between them.
window.Landing = (() => {
  const box = document.getElementById('landing');
  if (!box) return { on: false };
  const LEN = 10, n = v => v.toFixed(2), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, THIN = 200, BOLD = 700;
  // at: seconds, c: which letter the bold wave has reached, wave: 1 = only that part is bold, 0 = all letters alike, all: weight when alike, net: 1 = the graph is open
  const SC = [{ at: 0, c: -2, wave: 0, all: THIN, net: 0 }, { at: 1.5, c: 0, wave: 1, all: THIN, net: 1 }, { at: 2.9, c: 3, wave: 1, all: THIN, net: 1 }, { at: 4.2, c: 6, wave: 1, all: THIN, net: 1 }, { at: 5.5, c: 3, wave: 1, all: THIN, net: 1 }, { at: 6.7, c: 0, wave: 1, all: THIN, net: 1 }, { at: 7.7, c: 3, wave: .4, all: BOLD, net: 1 }, { at: 8.6, c: 3, wave: 0, all: BOLD, net: 1 }], GAP = 1.3;
  const V0 = {}, val = (k, g) => { V0[k] ? V0[k].g = g : V0[k] = { g, l: g, x: g, v: 0 }; }, get = k => V0[k].x;
  const glide = dt => { const c = Math.max(1, Math.ceil(dt / .004)), h = dt / c, w = 4.4, L = 1 - Math.exp(-h / .12); Object.values(V0).forEach(o => { for (let i = 0; i < c; i++) { o.l += (o.g - o.l) * L; o.v += ((o.l - o.x) * w * w - 2 * w * o.v) * h; o.x += o.v * h; } }); };
  const mark = box.querySelector('.lmark'), tag = box.querySelector('.ltag'), words = [...tag.querySelectorAll('span')], go = box.querySelector('.lgo'), skip = box.querySelector('.lskip'), again = box.querySelector('.lagain'), hold = box.querySelector('.lhold'), veil = box.querySelector('.lgraph');
  mark.innerHTML = [...'NavKram'].map(c => `<span>${c}</span>`).join(''); const P = [...mark.children];
  // three copies of the name: sharp, slightly out of focus, and well out of focus; masks let each show at its own distance from the graph
  const L = [...box.querySelectorAll('.lword')].map((b, i) => { const m = b.querySelector('.lmark'); if (i) m.innerHTML = mark.innerHTML; return { b, m, p: [...m.children] }; });
  let time = 0, last = 0, raf = 0, ended = false, paused = false, open = true, light = null, wide = 0, joint = 0, at = null, hand = null;
  // the widest the word can get, per pixel of type size, so the size never changes while the weight does
  const measure = () => { P.forEach(e => { e.style.fontWeight = BOLD; }); mark.style.fontSize = '100px'; P.forEach(e => { e.style.transform = 'none'; }); const r = mark.getBoundingClientRect(); wide = r.width / 100; joint = (P[3].getBoundingClientRect().left - r.left) / 100; };
  if (document.fonts) document.fonts.ready.then(() => { wide = 0; });
  function aim() {
    let i = SC.length - 1; while (i && SC[i].at > time) i--; const s = SC[i]; val('c', s.c); val('wave', s.wave); val('all', s.all); val('net', s.net);
    P.forEach((_, j) => val('g' + j, time > .15 + j * .11 || ended ? 1 : 0));
    if (light === null) { light = ''; Scene.show(''); Field.set('black', { live: true, glass: 0, fall: .3 }); }
    words.forEach((w, j) => w.classList.toggle('on', ended || time > 1.5 + j * .45));
  }
  // colour that runs through the white letters: drops start at the pointer and at the edge of the web, spread slowly outward, and fade
  const tint = box.querySelector('.ltint'), X = tint.getContext('2d'), TL = 6, drops = [], near7 = [0, 0, 0, 0, 0, 0, 0]; let geo = null, since = 0, flow = 0, turn = 0;
  const drop = (x, y, vx, r, life, c) => { if (drops.length < 46) drops.push({ x, y, vx, r, life, c, t: 0 }); };
  function wash(dt) {
    if (!geo || !window.Graph) return; const { size, y0, h, VW } = geo, inWeb = hand && Math.hypot(hand.x - at.x, hand.y - at.y) < at.r * 1.15, onName = hand && Math.abs(hand.y - at.y) < size * .75;
    if (dt && hand && get('net') > .6) {
      since += dt; flow += dt; const lit = Graph.lit();
      if (onName && !inWeb && since > .16) { since = 0; drop(hand.x, hand.y, (hand.x < at.x ? -1 : 1) * size * .1, size * .75, 3.4, turn++ % 7); }
      if (inWeb && lit.length && flow > .42) { flow = 0; const c = lit[turn++ % Math.min(4, lit.length)]; [-1, 1].forEach(s => drop(at.x + s * size * .55, at.y + (Math.random() - .5) * size * .7, s * size * (.42 + Math.random() * .14), size * .85, 6.2, c)); }
    }
    for (let i = drops.length; i--;) { const d = drops[i]; d.t += dt; d.x += d.vx * dt; if (d.t > d.life) drops.splice(i, 1); }
    tint.hidden = !drops.length; if (!drops.length) return;
    const w = Math.ceil(VW / TL), hh = Math.ceil(h / TL); if (tint.width !== w || tint.height !== hh) { tint.width = w; tint.height = hh; } tint.style.top = n(y0) + 'px'; tint.style.height = n(h) + 'px';
    X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#fff'; X.fillRect(0, 0, w, hh); X.setTransform(1 / TL, 0, 0, 1 / TL, 0, -y0 / TL);
    drops.forEach(d => { const q = d.t / d.life, a = Math.min(1, q * 5) * (1 - q) ** .8 * .92, r = d.r * (.45 + q * .9), k = Graph.COL[d.c], g = X.createRadialGradient(d.x, d.y, 0, d.x, d.y, r); g.addColorStop(0, `rgba(${k},${a.toFixed(3)})`); g.addColorStop(.45, `rgba(${k},${(a * .72).toFixed(3)})`); g.addColorStop(1, `rgba(${k},0)`); X.fillStyle = g; X.fillRect(d.x - r, d.y - r, r * 2, r * 2); });
  }
  function draw(dt) {
    if (!wide) measure(); const VW = box.clientWidth, VH = box.clientHeight, m = Math.max(16, VW * .045), o = Math.max(0, Math.min(1, get('net'))), size = Math.min((VW - 2 * m) / (wide + GAP), VH * .32), top = VH * .385 - size * .4, pad = size * .5, mid = w => n((VW - w) / 2) + 'px';
    const c = get('c'), k = Math.max(0, Math.min(1, get('wave'))), all = get('all'), T = time, idle = Math.max(0, Math.min(1, (T - 8) / 2.5)), join = (VW - wide * size) / 2 + joint * size;
    P.forEach((_, j) => { const g = Math.max(0, Math.min(1, get('g' + j))), near = THIN + (BOLD - THIN) * Math.exp(-(((j - c) / 1.7) ** 2)), dx = (j < 3 ? -1 : 1) * GAP / 2 * o * size;
      // once it is written, a slow wave keeps passing through the letters, outward from the graph
      const far = j < 3 ? 2.5 - j : j - 2.5, w = idle * (.5 + .5 * Math.sin(T * 1.05 - far * .95)), wt = Math.round(all + (near - all) * k - w * 260 - near7[j] * 170), dy = (1 - g) * 14 + (calm ? 0 : idle * Math.sin(T * .85 - far * .8) * 2.6 - near7[j] * 7);
      L.forEach(l => { const e = l.p[j]; e.style.fontWeight = wt; e.style.opacity = g.toFixed(3); e.style.transform = `translate(${n(dx)}px,${n(dy)}%)`; e.dx = dx; }); });
    mark.style.fontSize = n(size) + 'px';
    // the join between "Nav" and "Kram" stays in one place, whatever the letters weigh
    const x = join - (P[3].getBoundingClientRect().left - mark.getBoundingClientRect().left - P[3].dx);
    at = { x: join + size * .1, y: top + size * .43, r: size * .97 };
    const S = calm ? 0 : T, drift = Math.sin(S * .5) * size * .09 * o, r = size * (1.08 + .2 * Math.sin(S * .55)), soft = .8 + .2 * Math.sin(S * 1.1 + 1);
    // letters near the pointer rise and grow lighter, and settle back slowly
    geo = { size, y0: top - pad, h: size * 1.9, VW }; if (dt) P.forEach((e, j) => { const ex = x + e.offsetLeft + e.dx + e.offsetWidth / 2, d = hand ? Math.hypot(hand.x - ex, (hand.y - at.y) * .9) : 1e4, goal = Math.max(0, 1 - d / (size * 1.15)); near7[j] += (goal - near7[j]) * (1 - Math.exp(-dt * (goal > near7[j] ? 4 : 1.6))); });
    L.forEach(l => { l.m.style.fontSize = n(size) + 'px'; l.m.style.transform = `translate3d(${n(x)}px,${n(pad)}px,0)`; l.b.style.top = n(top - pad) + 'px'; l.b.style.height = n(size * 1.9) + 'px'; });
    box.style.setProperty('--bx', n(at.x + drift) + 'px'); box.style.setProperty('--by', n(at.y - top + pad) + 'px'); box.style.setProperty('--br', n(r) + 'px'); L[1].b.style.filter = `blur(${n(size * .022 * soft * o)}px)`; L[2].b.style.filter = `blur(${n(size * .075 * soft * o)}px)`; box.classList.toggle('open', o > .004); box.style.setProperty('--bo', o.toFixed(3));
    tag.style.transform = `translate3d(${mid(tag.offsetWidth)},${n(top + size * .8 + Math.max(24, VH * .04) + o * size * .5)}px,0)`; go.style.left = mid(go.offsetWidth || 210); veil.style.setProperty('--r', n(at.r) + 'px'); veil.style.setProperty('--x', n(at.x) + 'px'); veil.style.setProperty('--y', n(at.y) + 'px'); veil.style.setProperty('--o', o.toFixed(3));
  }
  function finish() { if (ended) return; ended = true; box.classList.add('end'); go.hidden = false; skip.hidden = true; again.hidden = calm; hold.hidden = false; if (document.activeElement === document.body || box.contains(document.activeElement)) go.focus({ preventScroll: true }); }
  function tick(now) { raf = 0; const dt = last ? Math.min(.2, (now - last) / 1000) : 0; last = now; time += dt; if (time >= LEN) finish(); aim(); if (calm) Object.values(V0).forEach(o => { o.l = o.x = o.g; }); else glide(dt); draw(dt); wash(paused ? 0 : dt); if (window.Graph) Graph.draw(dt, at, Math.max(0, Math.min(1, get('net'))), hand, paused); if (open && !paused) raf = requestAnimationFrame(tick); }
  const run = () => { last = 0; if (!raf) raf = requestAnimationFrame(tick); };
  const others = v => [...document.body.children].forEach(e => { if (e !== box && e.id !== 'pick' && !['SCRIPT', 'STYLE', 'LINK'].includes(e.tagName)) e.inert = v; });
  function start() { time = calm ? LEN : 0; ended = paused = false; light = null; if (V0.g0 && !calm) P.forEach((_, j) => { const o = V0['g' + j]; o.l = o.x = o.g = 0; o.v = 0; }); if (V0.net && !calm) V0.net.l = V0.net.x = V0.net.v = 0; box.classList.remove('pick'); hold.textContent = 'Pause'; box.classList.remove('end'); words.forEach(w => w.classList.remove('on')); go.hidden = again.hidden = hold.hidden = true; skip.hidden = calm; run(); }
  const api = { on: true, enter: null, dim() { paused = true; box.classList.add('pick'); Field.set('journeys', { live: true, glass: 0 }); Scene.show(''); }, show() { open = api.on = true; box.hidden = false; box.classList.remove('bye', 'pick'); document.documentElement.classList.add('landing'); others(true); start(); (calm ? go : skip).focus({ preventScroll: true }); },
    close() { if (!open) return; open = api.on = false; box.classList.add('bye'); document.documentElement.classList.remove('landing'); others(false); const v = document.body.dataset.page || 'journeys'; Field.set(v, { glass: 0 }); Field.fade(); Scene.show(v); Scene.fade(); setTimeout(() => { if (!open) box.hidden = true; }, calm ? 0 : 650); } };
  box.addEventListener('pointermove', e => { hand = { x: e.clientX, y: e.clientY }; if (open && paused) run(); }, { passive: true });
  ['pointerleave', 'pointercancel'].forEach(k => box.addEventListener(k, () => { hand = null; if (open && paused) run(); }));
  skip.onclick = () => { time = LEN; finish(); }; again.onclick = () => { start(); skip.focus({ preventScroll: true }); };
  hold.onclick = () => { paused = !paused; hold.textContent = paused ? 'Play' : 'Pause'; Field.hold(!paused); if (!paused) run(); };
  go.onclick = () => api.enter && api.enter(); addEventListener('resize', () => { if (open) run(); });
  const logo = document.querySelector('header .logo'); if (logo) { logo.setAttribute('role', 'button'); logo.tabIndex = 0; logo.setAttribute('aria-label', 'NavKram, open the landing page'); logo.style.cursor = 'pointer'; logo.onclick = api.show; logo.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); api.show(); } }; }
  if (location.hash.length > 1) { open = api.on = false; box.hidden = true; document.documentElement.classList.remove('landing'); } else { document.documentElement.classList.add('landing'); Scene.preload(); setTimeout(() => open && others(true)); start(); }
  return api;
})();
