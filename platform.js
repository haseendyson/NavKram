// Views around the test: journeys, skills map, my path, class and refresh board.
// Reads live scores from window.Score, which the test in index.html keeps up to date.
{
const $ = i => document.getElementById(i), PK = 'core-eng-platform-1';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const HUE = { pods: '#b6ec8e', skills: '#ff9166', test: '#9fc4ff', path: '#ffa9c8', class: '#ffc46b', refresh: '#7fe0d2' };
const VIEWS = ['journeys', 'pods', 'skills', 'test', 'path', 'class', 'refresh'];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let P = { role: 0, dom: 0, mode: 'now', adj: {}, dec: {}, pod: 4, cls: 60 };
try { const x = JSON.parse(localStorage.getItem(PK)); if (x && typeof x === 'object' && x.dec && x.adj && ROLES[x.role] && DEMAND.domains[x.dom]) P = Object.assign(P, x); } catch (e) {}
if (![3, 4, 5, 6, 7, 8].includes(P.pod)) P.pod = 4; if (!(P.cls >= 3 && P.cls <= 500)) P.cls = 60;
const keep = () => { try { localStorage.setItem(PK, JSON.stringify(P)); } catch (e) {} };
const pct = p => p == null ? 'Not tested' : Math.round(p * 100) + '%';
const tone = p => p == null ? '#7a7a7a' : p < .5 ? '#ff8a92' : p < .75 ? '#ffd98a' : '#9dbcff';
const from = () => P.mode === 'grow' ? 'grow' : 'now', need = i => Math.max(0, Math.min(100, DEMAND.needs[i][from()] + (P.adj[i] || 0)));
const trend = g => g >= 20 ? '#ff6a35' : g >= 3 ? '#ffb58f' : g > -3 ? '#d9d9e2' : '#8f97b8', sign = g => (g > 0 ? '+' : g < 0 ? '−' : '') + Math.abs(g) + '%';

// the test that belongs to a domain, and the domain of the test that is open on the Test page
const bankOf = d => (TESTS.find(t => t.dom === d) || TESTS[0]).bank, now = () => Score.dom();
/* the model: demand x gap */
function model(d = P.dom) {
  const D = DEMAND.domains[d], sk = D.skills.map(([n, w], i) => ({ n, w, i, need: w.reduce((a, x) => a + need(x), 0) / w.length, p: D.tested && i < 5 ? Score.skill(i, d) : null })), B = bankOf(d);
  let tp; const N = D.tested ? B.topics.length : D.topics.length;
  if (D.tested) {
    tp = B.topics.map((n, i) => ({ n, i, e: D.topics.find(x => x.n === n), s: [...new Set(B.questions.filter(q => q.t === i).map(q => q.k))], p: Score.topic(i, d) }));
    // topics that are growing in research but are not in the test yet
    D.topics.filter(e => !B.topics.includes(e.n)).forEach((e, j) => tp.push({ n: e.n, i: N + 1 + j, e, s: e.s, p: null, ext: true }));
  } else tp = D.topics.map((e, i) => ({ n: e.n, i, e, s: e.s, p: null }));
  // a skill counts more for a topic when research papers on that topic use it more often
  tp.forEach(t => { t.w = t.s.map(k => t.e ? Math.max(.3, Math.min(6, t.e.a[k] == null ? 1 : t.e.a[k])) : 1); const W = t.w.reduce((a, x) => a + x, 0);
    t.need = t.s.reduce((a, k, j) => a + sk[k].need * t.w[j], 0) / W; t.val = P.mode === 'research' && t.e ? Math.max(0, Math.min(100, 50 + t.e.g)) : t.need; t.gap = t.p == null ? .5 : 1 - t.p; t.pr = t.val * t.gap; });
  sk.forEach(s => { s.pr = s.need * (s.p == null ? .5 : 1 - s.p); });
  const rank = tp.filter(t => !t.ext).sort((a, b) => b.pr - a.pr);
  return { D, sk, tp, rank, more: tp.filter(t => t.ext) };
}
const hardest = (t, d = 0) => { const l = bankOf(d).questions.filter(q => q.t === t); return l[l.length - 1]; };

/* routing */
const allowed = () => ['journeys', ...ACCESS[P.role].map(a => a[0])];
const view = () => { const h = location.hash.slice(1); return VIEWS.includes(h) && allowed().includes(h) ? h : 'journeys'; };
const navEl = document.querySelector('header nav'), NAV = Object.fromEntries([...navEl.children].map(a => [a.hash.slice(1), a]));
function applyRole() {
  document.body.dataset.role = P.role; $('role').value = P.role;
  if (P.role === 0 && $('who').disabled) $('sim').click();
  navEl.replaceChildren(...[['journeys'], ...ACCESS[P.role]].map(([v, l]) => { NAV[v].innerHTML = `<span>${PAGE[v][0]}</span>` + (l ? `<small>${l}</small>` : ''); return NAV[v]; }));
}
function setRole(i) { P.role = i; P.chosen = true; keep(); applyRole(); if (location.hash.slice(1) !== view()) { if (window.UI) UI.fresh(); location.hash = 'journeys'; } route(); dispatchEvent(new Event('resize')); if (window.UI) UI.role(); }
$('role').innerHTML = ROLES.map((r, i) => `<option value="${i}">${r.n}</option>`).join('');
$('role').onchange = () => setRole(+$('role').value);
window.Platform = { setRole, allowed, role: () => P.role, chosen: () => !!P.chosen };
function route(e) {
  const v = view();
  document.querySelectorAll('[data-view]').forEach(s => { s.hidden = s.dataset.view !== v; }); document.body.dataset.page = v; if (window.Field && !(window.Landing && Landing.on)) { Field.set(v, { glass: 0 }); Field.fade(); Scene.show(v); Scene.fade(); }
  document.querySelectorAll('header nav a').forEach(a => a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  render(); NK.fit(); NK.live(); if (e) { scrollTo(0, 0); const h = document.querySelector(`[data-view=${v}] h1`); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
}
// a count beside the page where this role has something to decide
function badge() {
  const n = P.role === 1 ? ['class', props().filter(x => !P.dec[x.key]).length, 'waiting'] : P.role === 2 ? ['refresh', Object.values(P.dec).filter(d => d.st === 'review' || d.st === 'pilot').length, 'in progress'] : null;
  ['class', 'refresh'].forEach(v => { const a = NAV[v], o = a.querySelector('.ct'), c = n && n[0] === v ? n[1] : 0; if (!c) { if (o) o.remove(); return; } if (o && o.firstChild.data === String(c)) return; const e = document.createElement('em'); e.className = 'ct' + (o ? ' pop' : ''); e.innerHTML = `${c}<span class="vh"> ${n[2]}</span>`; o ? o.replaceWith(e) : a.firstChild.append(e); });
}
function render() { badge(); ({ journeys, pods, skills, path, class: klass, refresh, test() {} })[view()](); }

/* journeys */
const stat = v => { const n = Score.done(now()), pend = props().filter(x => !P.dec[x.key]).length, on = Object.values(P.dec).filter(x => x.st !== 'keep').length;
  return v === 'pods' ? 'One new problem each week' : v === 'test' ? TESTS.map(t => `${t.n}: ${Score.done(t.dom)} of 25`).join(', ') : v === 'path' ? (n ? 'Next: ' + model(now()).rank[0].n : 'Needs a first answer') : v === 'class' ? `${pend} ${pend === 1 ? 'proposal' : 'proposals'} waiting` : v === 'refresh' ? `${on} in progress` : `${DEMAND.needs.length} employer needs`; };
function journeys() {
  const r = ROLES[P.role];
  $('roles').innerHTML = ROLES.map((x, i) => `<button data-r="${i}" aria-pressed="${i === P.role}">${x.n}</button>`).join('');
  $('goal').textContent = r.goal; $('lead').textContent = r.lead;
  $('wsh').textContent = P.role ? 'Your workspace' : 'Your learning workspace'; $('pagenote').textContent = P.role ? 'Every tool on the platform, arranged by its relevance to your role.' : 'Three tools take you from what employers need to a learning plan of your own.';
  $('pages').innerHTML = ACCESS[P.role].map(([v, l]) => `<a href="#${v}" class="${l || ''}" data-v="${v}"><b>${PAGE[v][0]}</b>${l ? `<span>${l}</span>` : ''}${PAGE[v][1]}</a>`).join('');
  $('steps').style.setProperty('--n', r.steps.length);
  $('steps').innerHTML = r.steps.map(([a, q, v, b], i) => `<li data-v="${v}"><i aria-hidden="true">${i + 1}</i><h3>${a}</h3><p class="think">${q}</p><p class="now">${esc(stat(v))}</p><a href="#${v}">${b}</a></li>`).join('');
}
$('roles').onclick = e => { const b = e.target.closest('[data-r]'); if (b) { setRole(+b.dataset.r); $('roles').children[P.role].focus(); } };

/* skills map */
const mc = $('map'); let NODES = {}, LINKS = [], sel = null, over = null, GL = {}, raf = 0, hit = [];
const kick = () => { if (!raf) raf = requestAnimationFrame(paint); };
function build() {
  const { sk, tp, rank, more, D } = model(), res = P.mode === 'research' || !D.tested, used = [...new Set(sk.flatMap(s => s.w))].sort((a, b) => need(b) - need(a)), top = rank.slice(0, 3);
  const cols = [used.map(i => ({ id: 'n' + i, n: DEMAND.needs[i].n, v: need(i), c: '#fff', r: 5 + need(i) * .13, t: Math.round(need(i)) + '%' })),
    [...sk].sort((a, b) => b.pr - a.pr).map(s => ({ id: 's' + s.i, n: s.n, c: D.tested ? tone(s.p) : '#d9d9e2', r: 6 + s.pr * .18, t: s.n === 'Teamwork' ? 'Practised in pods' : D.tested ? pct(s.p) : `Demand ${Math.round(s.need)}%` })),
    [...rank, ...more].map(t => ({ id: 't' + t.i, n: t.n, c: t.e && (res || t.ext) ? trend(t.e.g) : tone(t.p), r: 6 + t.pr * .16, t: res && !t.e ? 'No research count' : res ? `${sign(t.e.g)} since 2023` : t.ext ? `Not in the test, ${sign(t.e.g)}` : pct(t.p) })),
    [...top.map((t, i) => ({ id: 'u' + i, n: `${i + 1}. ${t.n}`, c: '#ff6a35', r: 14 - i * 2, t: D.tested ? (t.p == null ? 'Test this first' : t.p < .5 ? 'Learn and practise' : 'Practise judgement') : 'Teach first' }))]];
  const old = NODES; NODES = {};
  cols.forEach((c, x) => c.forEach((n, j) => { const id = P.dom + n.id; n.id = id; n.x = [.035, .3, .565, .81][x]; n.ty = (j + .5) / c.length; n.col = x; n.y = old[id] && !calm.matches ? old[id].y : n.ty; n.rr = old[id] ? old[id].rr : n.r; NODES[id] = n; }));
  const k = P.dom; LINKS = [];
  sk.forEach(s => s.w.forEach(w => LINKS.push([k + 'n' + w, k + 's' + s.i, need(w) / 100])));
  tp.forEach(t => t.s.forEach((s, j) => LINKS.push([k + 's' + s, k + 't' + t.i, Math.min(1, t.w[j] / 5)])));
  top.forEach((t, i) => LINKS.push([k + 't' + t.i, k + 'u' + i, 1]));
  if (sel && !NODES[sel]) sel = null; if (over && !NODES[over]) over = null; GL = Object.fromEntries(Object.entries(GL).filter(([x]) => NODES[x.split('>')[0]]));
}
function chain() {
  const s = new Set(), go = (id, a, b) => LINKS.forEach(l => { if (l[a] === id && !s.has(l[a] + l[b] + a)) { s.add(l[a] + l[b] + a); s.add(l[b]); go(l[b], a, b); } });
  const f = over || sel; if (f) { s.add(f); go(f, 0, 1); go(f, 1, 0); } else { s.add(P.dom + 'u0'); go(P.dom + 'u0', 1, 0); }
  return s;
}
const soft = (k, to) => GL[k] = GL[k] == null || calm.matches ? to : GL[k] + (to - GL[k]) * .15;
function paint(t) {
  raf = 0; const W = mc.clientWidth, H = mc.clientHeight, r = Math.min(2, devicePixelRatio || 1); if (!W) return;
  if (mc.width !== Math.round(W * r) || mc.height !== Math.round(H * r)) { mc.width = Math.round(W * r); mc.height = Math.round(H * r); }
  const g = mc.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H);
  let move = false; const top = 44, h = H - top - 10;
  Object.values(NODES).forEach(n => { const d = n.ty - n.y, e = n.r - n.rr; if (!calm.matches && (Math.abs(d) > .0008 || Math.abs(e) > .05)) { n.y += d * .12; n.rr += e * .12; move = true; } else { n.y = n.ty; n.rr = n.r; } n.X = n.x * W; n.Y = top + n.y * h; });
  const hot = chain();
  g.font = '600 14px "Inter Tight",Arial'; g.fillStyle = '#cbcbcb'; g.textBaseline = 'middle'; g.textAlign = 'left';
  ['Industry needs', 'Course skills', 'Topics to teach', DEMAND.domains[P.dom].tested ? 'Student priorities' : 'Teaching priorities'].forEach((s, i) => g.fillText(s, [.035, .3, .565, .81][i] * W - 14, 16));
  const cur = (a, b, f) => { const x1 = a.X, x2 = b.X, m = (x1 + x2) / 2, u = 1 - f; return [u * u * u * x1 + 3 * u * u * f * m + 3 * u * f * f * m + f * f * f * x2, u * u * u * a.Y + 3 * u * u * f * a.Y + 3 * u * f * f * b.Y + f * f * f * b.Y]; };
  LINKS.forEach(([a, b, w], i) => { const A = NODES[a], B = NODES[b], on = hot.has(a) && hot.has(b), m = (A.X + B.X) / 2;
    const f = soft(a + '>' + b, on ? 1 : 0), draw = (al, c, w2) => { g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = w2; g.beginPath(); g.moveTo(A.X, A.Y); g.bezierCurveTo(m, A.Y, m, B.Y, B.X, B.Y); g.stroke(); };
    draw(.16 * (1 - f), '#fff', 1); if (f > .01) draw(.85 * f, '#ff6a35', 1 + f * (.5 + Math.min(1, w) * 3));
    if (f > .05 && !calm.matches) { g.globalAlpha = f; g.fillStyle = '#fff'; for (let p = 0; p < 2; p++) { const q = cur(A, B, (t / 2600 + i * .17 + p / 2) % 1); g.beginPath(); g.arc(q[0], q[1], 2.4, 0, 6.3); g.fill(); } } });
  hit = Object.values(NODES);
  hit.forEach(n => { const on = soft(n.id, hot.has(n.id) ? 1 : 0); g.globalAlpha = .55 + .45 * on; g.fillStyle = n.c; g.beginPath(); g.arc(n.X, n.Y, n.rr, 0, 6.3); g.fill();
    if (n.id === sel || n.id === over) { g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(n.X, n.Y, n.rr + 5, 0, 6.3); g.stroke(); }
    g.lineJoin = 'round'; g.strokeStyle = '#000'; g.lineWidth = 5; g.globalAlpha = .72 + .28 * on; const x = n.X + n.rr + 9;
    g.font = '600 14px "Inter Tight",Arial'; g.strokeText(n.n, x, n.Y - 8); g.fillStyle = '#fff'; g.fillText(n.n, x, n.Y - 8);
    g.font = '13px "Inter Tight",Arial'; g.strokeText(n.t, x, n.Y + 9); g.fillStyle = '#cbcbcb'; g.fillText(n.t, x, n.Y + 9); });
  g.globalAlpha = 1;
  if (view() === 'skills' && !document.hidden && (move || !calm.matches)) kick();
}
const at = e => { const b = mc.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; return hit.filter(n => x > n.X - 20 && x < n.X + 170 && Math.abs(n.Y - y) < 22).sort((a, b) => Math.abs(a.Y - y) - Math.abs(b.Y - y))[0]; };
mc.onpointermove = e => { if (e.pointerType !== 'mouse') return; const n = at(e), id = n ? n.id : null; if (id !== over) { over = id; mc.classList.toggle('hit', !!n); kick(); } };
mc.onpointerleave = () => { over = null; mc.classList.remove('hit'); kick(); };
mc.onclick = e => { const n = at(e); sel = n && n.id !== sel ? n.id : null; if (n && n.col === 0) { $('needsel').value = n.id.slice(String(P.dom).length + 1); slider(); } detail(); kick(); };
new ResizeObserver(kick).observe(mc);
document.addEventListener('visibilitychange', kick);
function slider() { const i = +$('needsel').value; $('adj').value = need(i); $('adjv').textContent = Math.round(need(i)) + '%' + (P.adj[i] ? ', trial value' : ''); $('unadj').hidden = !Object.values(P.adj).some(Boolean); $('trial').hidden = $('unadj').hidden; }
const low = s => /^(5G|6G)/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
function detail() {
  const { rank, sk, D } = model(), t = rank[0], n = sel && NODES[sel];
  const e = n && n.col === 2 && sel ? D.topics.find(x => x.n === n.n) : null, share = x => x.g > 0 ? `has grown by ${x.g}% since 2023` : x.g < 0 ? `has fallen by ${-x.g}% since 2023` : 'has not changed since 2023';
  $('mapsay').textContent = e ? `${e.n}: ${e.k.toLocaleString('en-IN')} papers since 2023. Its share of research in this domain ${share(e)}, and ${e.ai}% of its papers use AI methods.` : n ? `${n.n} (${n.t.toLowerCase()}) is selected. The highlighted lines show everything that it is linked to.`
    : P.mode === 'research' ? `Topics are ranked by how fast their share of research papers has changed${D.tested ? ', together with the gap in the student’s score' : ''}. The first is ${low(t.n)}. ${t.e ? `Its share ${share(t.e)}.` : 'This topic has no research count of its own.'}`
    : !D.tested ? `The first topic to teach is ${low(t.n)}, because it builds the skills that employers want most. This domain has no test yet, so every topic is assumed to have the same gap.`
    : Score.done(P.dom) ? `The next topic to work on is ${low(t.n)}. Employer demand for its skills averages ${Math.round(t.need)}%, and the student ${t.p == null ? 'has not been tested on it' : 'has scored ' + pct(t.p) + ' on it'}.` : 'No questions have been answered yet, so every topic is assumed to have the same gap. The order will change once the test begins.';
  $('evt').querySelectorAll('tr[data-t]').forEach(x => x.classList.toggle('on', !!e && x.dataset.t === e.n));
}
/* evidence behind the map */
function evidence() {
  const D = DEMAND.domains[P.dom], fmt = x => x.toLocaleString('en-IN'), max = t => Math.max(...t.y), res = P.mode === 'research' || !D.tested;
  $('mapkey').innerHTML = (D.tested ? [['#7a7a7a', 'Not tested'], ['#ff8a92', 'Under 50%'], ['#ffd98a', '50 to 74%'], ['#9dbcff', '75% or more']] : []).concat(res ? [['#ff6a35', 'Topic growing fast'], ['#ffb58f', 'Growing'], ['#d9d9e2', 'Steady'], ['#8f97b8', 'Falling']] : [], [['#fff', 'Employer need']]).map(([c, t]) => `<span style="--c:${c}">${t}</span>`).join('');
  $('evn').innerHTML = `<div><b>${fmt(D.papers)}</b>research papers published from 2023 to 2026</div><div><b>${D.ai[0].toFixed(1)}% to ${D.ai[1].toFixed(1)}%</b>share of papers that use AI methods, in 2023 and in 2025 to 2026</div><div><b>${D.reports.length + 1}</b>industry findings and employer surveys</div>`;
  $('evt').innerHTML = `<thead><tr><th scope="col">Topic</th><th scope="col">Papers</th><th scope="col" class="yr">2023 to 2026</th><th scope="col">Change in share</th><th scope="col">Use AI</th></tr></thead><tbody>${[...D.topics].sort((a, b) => b.g - a.g).map(t => `<tr data-t="${esc(t.n)}"><th scope="row"><button>${esc(t.n)}</button></th><td>${fmt(t.k)}</td><td class="yr"><i aria-hidden="true">${t.y.map(v => `<u style="height:${Math.max(2, Math.round(30 * v / max(t)))}px"></u>`).join('')}</i></td><td><span class="gr" style="--c:${trend(t.g)}">${sign(t.g)}</span></td><td>${t.ai.toFixed(1)}%</td></tr>`).join('')}</tbody>`;
  $('evr').innerHTML = D.reports.map(([t, s, u]) => `<li><p>${esc(t)}</p><a href="${u}" target="_blank" rel="noopener">${esc(s)}</a></li>`).join('');
  $('evp').innerHTML = D.read.map(([t, a, d]) => `<li><a href="https://doi.org/${d}" target="_blank" rel="noopener">${esc(t)}</a><span>${esc(a)}</span></li>`).join('');
}
$('evt').onclick = e => { const x = e.target.closest('tr[data-t]'); if (!x) return; const n = Object.values(NODES).find(n => n.col === 2 && n.n === x.dataset.t); if (n) { sel = sel === n.id ? null : n.id; detail(); kick(); if (sel) $('mapbox').scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' }); } };
function skills() {
  $('doms').innerHTML = DEMAND.domains.map((d, i) => `<button data-d="${i}" aria-pressed="${i === P.dom}">${d.n}</button>`).join('');
  document.querySelectorAll('[data-m]').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === P.mode));
  build(); evidence(); slider(); detail();
  const { rank, sk } = model();
  const { D } = model();
  $('teachp').textContent = P.mode === 'research' ? `Topics are ranked by the growth of their share of research papers${D.tested ? ', multiplied by the gap in the student’s score' : ''}.` : D.tested ? 'Topics are ranked by employer demand multiplied by the gap in the student’s score.' : 'Topics are ranked by employer demand for the skills that they use most.';
  $('upsp').textContent = D.tested ? 'The bars show the student’s score in each skill. The highest priority is listed first.' : 'The bars show employer demand for each skill. This domain has no test yet.';
  $('teach').innerHTML = rank.slice(0, 5).map(t => `<div><span>${esc(t.n)}</span><b>${Math.round(t.pr)}</b><i><u style="width:${Math.min(100, t.pr * 1.4)}%"></u></i></div>`).join('');
  $('ups').innerHTML = [...sk].sort((a, b) => b.pr - a.pr).slice(0, 5).map(s => `<div><span>${esc(s.n)}</span><b>${s.n === 'Teamwork' ? 'Practised in pods' : D.tested ? pct(s.p) : Math.round(s.need) + '%'}</b><i><u style="width:${D.tested ? (s.p || 0) * 100 : s.need}%"></u></i></div>`).join('');
  kick();
}
$('doms').onclick = e => { const b = e.target.closest('[data-d]'); if (b) { P.dom = +b.dataset.d; sel = null; keep(); skills(); $('doms').children[P.dom].focus(); } };
$('modes').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { P.mode = b.dataset.m; keep(); skills(); } };
$('needsel').innerHTML = DEMAND.needs.map((n, i) => `<option value="${i}">${n.n}</option>`).join('');
$('needsel').onchange = () => { const id = P.dom + 'n' + $('needsel').value; sel = NODES[id] ? id : null; slider(); detail(); kick(); };
$('adj').oninput = () => { const i = +$('needsel').value; P.adj[i] = +$('adj').value - DEMAND.needs[i][from()]; if (P.mode === 'research') P.mode = 'now'; keep(); skills(); };
$('unadj').onclick = () => { P.adj = {}; keep(); skills(); $('needsel').focus(); };

/* pods: three or more students, one problem, roles that change every week */
const LEAD = ['Lead', 'Keeps the pod to its plan and makes sure that every student contributes.', 'What do we need to find out first?'],
  TEST = ['Tester', 'Checks the answer with a calculation, a test or data.', 'How would we know if this is wrong?'],
  REC = ['Recorder', 'Writes down the decision, the evidence and how AI was used.', 'What did we decide, and why?'],
  SCEP = ['Sceptic', 'Questions every claim, including the answers that AI gives.', 'What does this answer leave out?'],
  BOTH = ['Tester and recorder', 'Checks the answer, then writes down the decision, the evidence and how AI was used.', 'How do we know this, and is it written down?'],
  FIND = ['Researcher', 'Finds the facts, standards and sources that the pod needs, and checks every source that AI gives.', 'Where does this information come from?'],
  POD = { 3: [LEAD, BOTH, SCEP], 4: [LEAD, TEST, REC, SCEP], 5: [LEAD, TEST, REC, SCEP, FIND] },
  WHO = ['Asha', 'Ravi', 'Meera', 'Imran', 'Priya', 'Arjun', 'Fatima', 'Joseph'],
  NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'],
  AT = { 3: [[0, -.92], [.82, .9], [-.82, .9]], 4: [[0, -1], [1, 0], [0, 1], [-1, 0]], 5: [[0, -1], [1, -.3], [.66, 1], [-.66, 1], [-1, -.3]] },
  FIT = {
    3: ['Short problems, and classes where many students stay quiet.', 'The tester also keeps the record, so that all the work is covered.', 'If one student is absent, the other two join another pod for that week.'],
    4: ['Most courses. This is the suggested starting size.', 'Each student has one role, and no role is shared.', 'One student can be left out, so the tutor checks that all four can explain the solution.'],
    5: ['Problems that need outside sources or more than one subject.', 'A researcher joins the four roles and checks every source.', 'Each student has less time to speak, and meetings are harder to arrange.'],
    6: ['Large projects that can be solved in two ways.', 'The pod works as two teams. Each team has its own roles and solves the same problem, and then the two compare answers.', 'Students can do less in larger groups without being noticed, so no team is larger than four.']
  };
const teams = n => n < 6 ? [n] : [Math.ceil(n / 2), Math.floor(n / 2)];
const roleOf = (i, n, w) => { const [a] = teams(n), t = i < a ? a : n - a; return POD[t][((i < a ? i : i - a) + w) % t]; };
const place = (i, n) => { if (n < 6) return AT[n][i]; const [a] = teams(n), t = i < a ? a : n - a, j = i < a ? i : i - a; return [i < a ? -1 : 1, -.66 + (t === 3 ? 1.54 : 1.66) * j / (t - 1)]; };
// Splits a class into pods of nearly equal size. No pod has fewer than three students.
const split = (N, s) => { let k = Math.ceil(N / s); if (Math.floor(N / k) < 3) k = Math.max(1, Math.floor(N / s)); const b = Math.floor(N / k), x = N % k; return [[x, b + 1], [k - x, b]].filter(p => p[0]); };
let week = 0, seat = 0;
function plan() {
  const v = $('cls').value.trim(), N = +v, ok = /^\d+$/.test(v) && N >= 3 && N <= 500, out = $('clsout');
  $('cls').setAttribute('aria-invalid', !ok);
  if (!ok) { out.innerHTML = '<b>Enter a class of 3 to 500 students.</b><p>A pod needs at least three students.</p>'; return; }
  P.cls = N; const g = split(N, P.pod), k = g.reduce((a, p) => a + p[0], 0);
  out.innerHTML = `<b>${g.map(([c, z]) => `${c} ${c === 1 ? 'pod' : 'pods'} of ${NUM[z]}`).join(' and ')}</b><p>Each week the tutor receives ${k} pod ${k === 1 ? 'record' : 'records'} and ${N} individual explanations.${g.some(p => p[1] !== P.pod) ? ' The sizes vary slightly so that every student has a pod and no pod has fewer than three.' : ''}</p>`;
}
function pods() {
  const n = P.pod, T = teams(n), cyc = T[0], tutor = P.role === 1;
  week = Math.min(week, cyc - 1); seat = Math.min(seat, n - 1);
  const { rank } = model(now()), t = rank[week % rank.length], q = hardest(t.i, now()), of = i => roleOf(i, n, week), me = of(seat), f = FIT[Math.min(n, 6)];
  $('sizes').hidden = !tutor; $('sizenote').textContent = tutor ? 'Your choice applies to the whole class.' : `The tutor has chosen pods of ${NUM[n]} for this class. Only the tutor can change the size.`;
  $('sizes').innerHTML = [3, 4, 5, 6, 7, 8].map(x => `<button data-n="${x}" aria-pressed="${x === n}" aria-label="${x} students">${x}</button>`).join('');
  $('weeks').innerHTML = Array.from({ length: cyc }, (_, i) => `<button data-w="${i}" aria-pressed="${i === week}">Week ${i + 1}</button>`).join('');
  $('ring').classList.toggle('two', T.length > 1);
  $('seats').innerHTML = (T.length > 1 ? '<p class="team">Team 1</p><p class="team r">Team 2</p>' : '') + WHO.slice(0, n).map((w, i) => { const [c, s] = place(i, n); return `<button class="seat" style="--c:${c};--s:${s}" data-s="${i}" aria-pressed="${i === seat}"><b>${of(i)[0]}</b><span>${w}</span></button>`; }).join('');
  $('podq').innerHTML = `<span>Problem for week ${week + 1}</span><b>${esc(q.h)}</b>`;
  $('podsay').innerHTML = `<h3>${me[0]}: ${WHO[seat]}</h3><p>${me[1]}</p><p class="ask">“${me[2]}”</p>`;
  $('podwhy').innerHTML = `<h3>${esc(q.h)}</h3><p>${esc(q.c)}</p><p class="soft">${t.p == null ? `This problem comes from ${esc(low(t.n))}, a topic that is high in employer demand.` : `This problem comes from ${esc(low(t.n))}, where the score is ${pct(t.p)}.`}</p>`;
  $('podfit').innerHTML = [['Suited to', f[0]], ['How roles work', f[1]], ['What to watch', f[2]], ['Full cycle', T.length > 1 && T[0] !== T[1] ? `The larger team completes all its roles in ${NUM[T[0]]} weeks and the smaller team in ${NUM[T[1]]}.` : `Every student takes every role once in ${NUM[cyc]} weeks.`]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('fith').textContent = `A pod of ${NUM[n]}`;
  $('fx').innerHTML = [[2, .31, '6 results, not statistically significant'], [3, .48, '12 results'], [4, .49, '6 results'], [5, .49, '2 results'], [6, 0, 'No results reported']].map(([z, e, k]) => `<li${Math.min(n, 6) === z ? ' class="on"' : z === 2 ? ' class="no"' : ''}><span>${z === 6 ? 'Six or more' : NUM[z][0].toUpperCase() + NUM[z].slice(1)}</span><i><u style="width:${e / .5 * 100}%"></u></i><b>${e ? e.toFixed(2) : '–'}</b><small>${k}</small></li>`).join('');
  $('clscol').hidden = !tutor; $('podplan').classList.toggle('one', !tutor); if (document.activeElement !== $('cls')) $('cls').value = P.cls; plan();
}
$('weeks').onclick = e => { const b = e.target.closest('[data-w]'); if (b) { week = +b.dataset.w; pods(); $('weeks').children[week].focus(); } };
$('seats').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { seat = +b.dataset.s; pods(); $('seats').querySelector(`[data-s="${seat}"]`).focus(); } };
$('sizes').onclick = e => { const b = e.target.closest('[data-n]'); if (!b || +b.dataset.n === P.pod) return; P.pod = +b.dataset.n; keep(); pods(); $('sizes').querySelector(`[data-n="${P.pod}"]`).focus(); };
$('cls').oninput = () => { plan(); keep(); };

/* my path */
function path() {
  const d = now(), n = Score.done(d), subj = DEMAND.domains[d].n, { rank, sk } = model(d), tested = rank.filter(t => t.p != null), list = (tested.length > 2 ? tested : rank).slice(0, 3);
  $('pathlead').textContent = P.role ? 'This is an example of a student’s learning plan. It is based on the ' + subj + ' results in this browser.' : n ? `This plan is based on your answers to ${n} of the 25 questions in the ${subj} test and on the skills that employers need. Change the test on the Test page to see the other plan.` : `This plan is for ${subj} and is based only on employer demand for now. It will become personal once you have answered a few questions in that test.`;
  $('plan').innerHTML = list.map((t, i) => { const q = hardest(t.i, d), s = sk[t.s[0]], w = s.w.slice().sort((a, b) => need(b) - need(a))[0];
    return `<li><i aria-hidden="true">${i + 1}</i><div><h2>${esc(t.n)}</h2><p>${t.p == null ? 'This topic has not been tested yet.' : `${P.role ? 'The student’s' : 'Your'} score is ${pct(t.p)}.`} The topic builds skill in ${esc(s.n.toLowerCase())}, which supports ${esc(DEMAND.needs[w].n.replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase()))}. ${P.adj[w] ? `In the current trial, demand for it is set to ${Math.round(need(w))}%` : P.mode !== 'grow' ? `In the survey, ${Math.round(need(w))}% of employers call it a core skill` : `The survey shows net growth of ${Math.round(need(w))}% in its use by 2030`}.</p></div><div class="do"><b>Pod problem: ${esc(q.h)}</b><p>${esc(q.c)}</p></div></li>`; }).join('');
  const best = Score.best(d), set = POD[teams(P.pod)[0]], fit = best && set.find(r => r[0].toLowerCase().includes(best.role.toLowerCase())); $('podrole').textContent = best ? `${fit ? fit[0] : best.role[0].toUpperCase() + best.role.slice(1)} is a good first role, because the strongest skill so far is ${best.n.toLowerCase()}. Roles change every week, so each student takes every role in turn.` : 'A first role will be suggested after a few questions have been answered. Roles change every week, so each student takes every role in turn.';
}

/* class */
const NAMES = ['Pod A', 'Pod B', 'Pod C', 'Pod D', 'Pod E'], SAMPLE = [[72, 58, 44, 66, 38], [55, 47, 62, 51, 43], [81, 74, 57, 70, 61], [46, 39, 48, 57, 29], [63, 68, 53, 45, 50]];
function props() {
  const { rank, sk } = model(0), avg = k => SAMPLE.reduce((a, r) => a + r[k], 0) / SAMPLE.length / 100;
  const sc = rank.map(t => ({ t, v: t.need * (1 - (t.s.reduce((a, k) => a + avg(k), 0) / t.s.length * .7 + (t.p == null ? .5 : t.p) * .3)) })).sort((a, b) => b.v - a.v).slice(0, 3).map(x => x.t.i);
  Object.keys(P.dec).forEach(k => { const i = +k.slice(1); if (BANK.topics[i] && !sc.includes(i)) sc.push(i); });
  return sc.map(i => { const q = hardest(i), t = rank.find(x => x.i === i), k = q.k; return { key: 't' + i, topic: BANK.topics[i], txt: `Add the pod problem “${q.h}”`, why: `Demand for its skills averages ${Math.round(t.need)}%. The sample class scores ${Math.round(avg(k) * 100)}% on ${BANK.skills[k].n.toLowerCase()}.` }; });
}
function klass() {
  const live = BANK.skills.map((_, k) => Score.skill(k)), cell = p => `<td><span class="${p == null ? 'na' : p < .5 ? 'lo' : p < .75 ? 'mi' : 'hi'}" style="--p:${p || 0}">${p == null ? '–' : Math.round(p * 100) + '%'}</span></td>`;
  $('heat').innerHTML = `<thead><tr><th scope="col">Group</th>${BANK.skills.map(s => `<th scope="col">${s.n}</th>`).join('')}</tr></thead><tbody>${P.role === 3 ? '' : `<tr class="me"><th scope="row">This student, live</th>${live.map(cell).join('')}</tr>`}${SAMPLE.map((r, i) => `<tr><th scope="row">${NAMES[i]}</th>${r.map(x => cell(x / 100)).join('')}</tr>`).join('')}</tbody>`;
  if (document.activeElement && document.activeElement.matches('#props textarea')) return;
  $('props').innerHTML = props().map(p => { const d = P.dec[p.key]; return `<li data-k="${p.key}"><p class="soft">${esc(p.topic)}</p><h3>${esc(d && d.txt || p.txt)}</h3><p>${esc(p.why)}</p>${P.role !== 1 ? `<p class="now">${d ? (d.st === 'keep' ? 'Kept unchanged by the tutor' : 'Accepted by the tutor') : 'Waiting for the tutor'}</p>` : d ? `<p class="now">${d.st === 'keep' ? 'Kept as it is' : 'Accepted, listed in Course updates'}</p><div class="btns"><button data-a="undo">Change decision</button></div>` : `<div class="btns"><button class="go" data-a="ok">Accept</button><button data-a="edit">Edit first</button><button data-a="keep">Keep as it is</button></div>`}</li>`; }).join('');
}
$('props').onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; const li = b.closest('li'), k = li.dataset.k, p = props().find(x => x.key === k), a = b.dataset.a;
  if (a === 'undo') delete P.dec[k]; else if (a === 'edit') { li.querySelector('.btns').innerHTML = `<label for="ed-${k}" style="width:100%">Your wording<textarea id="ed-${k}" rows="2"></textarea></label><button class="go" data-a="save">Accept with edits</button>`; const x = $('ed-' + k); x.value = p.txt; x.focus(); return; }
  else P.dec[k] = { st: a === 'keep' ? 'keep' : 'review', txt: a === 'save' ? (li.querySelector('textarea').value.trim() || p.txt) : p.txt };
  const was = a === 'undo' ? null : k; keep(); b.blur(); klass(); badge();
  if (was) UI.tell(a === 'keep' ? 'The course will stay as it is for this topic.' : 'The proposal has been accepted and added to Course updates.', { to: a === 'keep' ? '' : 'refresh', undo() { delete P.dec[k]; keep(); render(); } });
  const n = $('props').querySelector(`[data-k=${k}] button`); if (n) n.focus(); };

/* refresh board */
const COL = [['review', 'Accepted', 'A tutor has accepted these changes.'], ['pilot', 'In trial', 'These changes are being tried in one section.'], ['done', 'Decision made', 'Adopted changes apply from next semester.']];
function refresh() {
  const D = Object.entries(P.dec).filter(([, d]) => d.st !== 'keep'), wait = props().filter(p => !P.dec[p.key]);
  $('board').innerHTML = `<section><h2>Proposed<span class="n">${wait.length}</span></h2><p class="soft">These changes are waiting for a tutor.</p>${wait.map(p => `<div><b>${esc(p.txt)}</b>${P.role === 1 ? '<a href="#class">Review</a>' : ''}</div>`).join('') || '<p>There are no proposals waiting.</p>'}</section>` + COL.map(([s, n, x]) => `<section><h2>${n}<span class="n">${D.filter(([, d]) => d.st === s).length}</span></h2><p class="soft">${x}</p>${D.filter(([, d]) => d.st === s).map(([k, d]) => `<div data-k="${esc(k)}"><b>${esc(d.txt)}</b>${P.role === 3 ? (d.out && s === 'done' ? `<p class="now">${esc(d.out)}</p>` : '') : s === 'review' ? '<button data-s="pilot">Start trial</button>' : s === 'pilot' ? '<p>Before deciding, check the learning gain, the work done without AI and how well students work together.</p><button data-s="Adopted">Adopt</button><button data-s="Revise and try again">Revise</button><button data-s="Stopped">Stop</button>' : `<p class="now">${esc(d.out)}</p><button data-s="pilot">Reopen</button>`}</div>`).join('') || '<p>There are no changes here yet.</p>'}</section>`).join('');
}
$('board').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; const k = b.closest('[data-k]').dataset.k, s = b.dataset.s, before = P.dec[k], redo = () => { keep(); UI.move('#board [data-k]', refresh); badge(); }; P.dec[k] = Object.assign({}, P.dec[k], s === 'pilot' ? { st: 'pilot' } : { st: 'done', out: s }); redo(); UI.tell(s === 'pilot' ? 'The trial has started in one section.' : s === 'Adopted' ? 'The change has been adopted and will apply from next semester.' : s === 'Stopped' ? 'The change has been stopped.' : 'The change will be revised and tried again.', { undo() { P.dec[k] = before; redo(); } }); const n = $('board').querySelector(`[data-k="${k}"] button`); if (n) n.focus(); };

addEventListener('wipe', () => { P.dec = {}; P.adj = {}; P.pod = 4; P.cls = 60; sel = null; keep(); }); addEventListener('hashchange', route); addEventListener('score', render);
$('src').innerHTML = `The employer figures come from the <a href="${DEMAND.url}" target="_blank" rel="noopener">${DEMAND.source}</a>, ${DEMAND.date}, which is a global survey. The research figures come from <a href="https://openalex.org" target="_blank" rel="noopener">OpenAlex</a>, an open index of research papers, and were taken on 22 December 2026.`;
applyRole(); route();
}
