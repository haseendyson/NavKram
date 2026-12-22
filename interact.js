// Navigation and small interactions: travelling markers, page changes, messages, counting bars, keyboard use.
window.UI = (() => {
  const $ = i => document.getElementById(i), all = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement, body = document.body;
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), E = 'cubic-bezier(.2,.7,.2,1)', nav = document.querySelector('header nav'), head = document.querySelector('header');
  const go = (e, k, o) => calm.matches || !e.animate ? null : e.animate(k, Object.assign({ duration: 620, easing: E, fill: 'backwards' }, o));

  /* travelling markers */
  const put = (box, a, n = '') => { if (!a || !a.offsetWidth) return; box.style.setProperty(`--${n}x`, a.offsetLeft + 'px'); box.style.setProperty(`--${n}w`, a.offsetWidth + 'px'); if (!n) { box.style.setProperty('--y', a.offsetTop + 'px'); box.style.setProperty('--h', a.offsetHeight + 'px'); } };
  const sets = [[nav, '[aria-current]'], ...all('.tabs').map(t => [t, '[aria-pressed=true]'])];
  const mark = () => { sets.forEach(([b, s]) => put(b, b.querySelector(s))); more(); };
  const more = () => nav.classList.toggle('more', nav.scrollWidth - nav.clientWidth - nav.scrollLeft > 4);
  const size = () => { const h = head.offsetHeight, up = nav.offsetTop > 40 ? nav.offsetTop - 8 : 0; root.style.setProperty('--up', -up + 'px'); root.style.setProperty('--head', h - up + 'px'); mark(); };
  const ro = new ResizeObserver(size); sets.forEach(([b]) => { ro.observe(b); new MutationObserver(mark).observe(b, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-current', 'aria-pressed'] }); }); ro.observe(head);
  if (document.fonts) document.fonts.ready.then(size); nav.addEventListener('scroll', more, { passive: true });
  const near = a => { put(nav, a, 'h'); nav.style.setProperty('--ho', 1); requestAnimationFrame(() => nav.classList.add('near')); }, far = () => { nav.style.setProperty('--ho', 0); nav.classList.remove('near'); };
  nav.addEventListener('pointerover', e => { const a = e.target.closest('a'); if (a && e.pointerType === 'mouse') near(a); }); nav.addEventListener('pointerleave', far);
  const seen = () => { const a = nav.querySelector('[aria-current]'); if (a && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: a.offsetLeft - 24, behavior: calm.matches ? 'auto' : 'smooth' }); };
  [nav, ...all('.tabs')].forEach(b => b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const l = all('a,button', b), i = l.indexOf(document.activeElement); if (i < 0) return; e.preventDefault(); l[(i + d + l.length) % l.length].focus(); }));

  /* scrolling: header tone and how far the page has been read */
  const place = {}; let page = body.dataset.page, tick = 0;
  const scroll = () => { tick = 0; const m = root.scrollHeight - innerHeight; root.classList.toggle('moved', scrollY > 40); head.style.setProperty('--read', m > 200 ? Math.min(1, scrollY / m).toFixed(4) : 0); };
  addEventListener('scroll', () => { place[body.dataset.page] = scrollY; if (!tick) tick = requestAnimationFrame(scroll); }, { passive: true });

  /* page changes */
  const PARTS = '.card,#podweek li,#steps li,#pages a,#props li,#board section,#plan li,#stages li';
  let io;
  const rise = (l, step = 55, from = 0) => l.forEach((e, i) => go(e, [{ opacity: 0, transform: 'translateY(22px)' }, {}], { delay: from + Math.min(i, 8) * step }));
  const enter = dir => { const v = document.querySelector(`[data-view=${body.dataset.page}]`); if (!v || calm.matches) return;
    all('.tag0,h1,.page>div:first-child>p,.top p', v).forEach((e, i) => go(e, [{ opacity: 0, transform: `translateX(${dir * 34}px)` }, {}], { duration: 700, delay: i * 60 }));
    if (io) io.disconnect(); const l = all(PARTS, v).filter(e => !e.parentElement.closest('.card') || e.id === 'x'), now = l.filter(e => e.getBoundingClientRect().top < innerHeight); rise(now, 55, 120);
    io = new IntersectionObserver(r => { const n = r.filter(x => x.isIntersecting).map(x => x.target); n.forEach(e => io.unobserve(e)); rise(n, 70); }, { rootMargin: '0px 0px 40px' }); l.filter(e => !now.includes(e)).forEach(e => io.observe(e)); };
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  let link = false; document.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) { link = true; setTimeout(() => { link = false; }, 400); } }, true);
  // platform.js has already drawn the new page when this runs
  addEventListener('hashchange', () => { const v = body.dataset.page, back = !link && place[v], l = Platform.allowed(), d = Math.sign(l.indexOf(v) - l.indexOf(page)) || 1; link = false; if (v === page) return; page = v; far(); seen(); onward(); if (back) scrollTo(0, back); scroll(); if (!body.classList.contains('touring')) enter(d); });

  /* previous and next page */
  const box = document.createElement('section'); box.id = 'onward'; box.className = 'wrap'; box.setAttribute('aria-label', 'Previous and next page'); document.querySelector('body>footer').before(box);
  const onward = () => { const l = Platform.allowed(), i = l.indexOf(body.dataset.page), p = l[i - 1], n = l[i + 1]; box.hidden = i < 1; if (i < 1) return;
    box.innerHTML = `<a class="prev" href="#${p}"><span>Previous page</span><b>${PAGE[p][0]}</b></a>` + (n ? `<a class="next" data-v="${n}" href="#${n}"><span>Next page</span><b class="go2">${PAGE[n][0]}</b><p>${PAGE[n][1]}</p></a>` : `<a href="#journeys"><span>This is the last page for your role</span><b class="go2">Return to Home</b></a>`); };

  /* light under the pointer, picture leaning towards it */
  const LIT = '.seat,#pages a,#props li,#board div,.opts button,#onward a', sc = $('scene');
  document.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const t = e.target.closest && e.target.closest(LIT); if (t) { const r = t.getBoundingClientRect(); t.style.setProperty('--mx', e.clientX - r.left + 'px'); t.style.setProperty('--my', e.clientY - r.top + 'px'); }
    if (sc && !calm.matches && scrollY < innerHeight) { sc.style.setProperty('--dx', ((e.clientX / innerWidth - .5) * -18).toFixed(1) + 'px'); sc.style.setProperty('--dy', ((e.clientY / innerHeight - .5) * -12).toFixed(1) + 'px'); } }, { passive: true });

  /* bars and headline scores move from the old value to the new one */
  const old = {};
  const bars = b => all('u', b).forEach((u, i) => { const n = u.closest('div,li').querySelector('span,b'), k = b.id + (b.id === 'stages' || !n ? i : n.textContent), w = u.style.width || '0%', p = old[k] || '0%'; old[k] = w; if (p !== w && u.offsetParent && document.activeElement !== $('adj')) go(u, [{ width: p }, { width: w }], { duration: 900 }); });
  ['teach', 'ups', 'skills', 'levels', 'stages'].map($).filter(Boolean).forEach(b => { bars(b); new MutationObserver(() => bars(b)).observe(b, { childList: true }); });
  ['fp', 'cpct'].map($).filter(Boolean).forEach(e => { let from = parseInt(e.textContent) || 0, raf = 0, mine = '';
    new MutationObserver(() => { if (e.textContent === mine) return; const end = e.textContent, to = parseInt(end); cancelAnimationFrame(raf); if (isNaN(to) || calm.matches || !e.offsetParent) { from = to || 0; return; } const a = from, t0 = performance.now(); from = to; const f = t => { const x = Math.max(0, Math.min(1, (t - t0) / 700)), y = 1 - (1 - x) ** 3; mine = x < 1 ? end.replace(/\d+/, Math.round(a + (to - a) * y)) : end; e.textContent = mine; if (x < 1) raf = requestAnimationFrame(f); }; f(t0); }).observe(e, { childList: true, characterData: true, subtree: true }); });

  /* test: the new part arrives, letters A to D answer */
  const quiz = $('quiz'); let was = {};
  const qz = () => { const h = quiz.querySelector('h2'), n = { h: h && h.textContent, c: !!quiz.querySelector('#crit'), f: !!quiz.querySelector('.fb') };
    if (n.h !== was.h) [...quiz.children].forEach((e, i) => go(e, [{ opacity: 0, transform: 'translateX(30px)' }, {}], { duration: 560, delay: i * 45 }));
    else { if (n.c && !was.c) go(quiz.querySelector('#crit'), [{ opacity: 0, transform: 'translateY(26px)' }, {}], { delay: 160 }); if (n.f && !was.f) [quiz.querySelector('.fb'), $('nx')].forEach((e, i) => e && go(e, [{ opacity: 0, transform: 'translateY(18px)' }, {}], { delay: 120 + i * 90 })); if (n.c !== was.c || n.f !== was.f) { const o = all('.opts', quiz), m = o[n.f ? 1 : 0]; if (m) all('.best', m).forEach(e => go(e, [{ scale: 1 }, { scale: 1.015, offset: .4 }, { scale: 1 }], { duration: 480 })); } }
    was = n; };
  qz(); new MutationObserver(qz).observe(quiz, { childList: true });
  document.addEventListener('keydown', e => { const a = document.activeElement; if (body.dataset.page !== 'test' || e.ctrlKey || e.metaKey || e.altKey || !/^[a-d]$/i.test(e.key) || body.classList.contains('touring') || document.querySelector('dialog[open]') || !(a === body || a.tagName === 'H1' || quiz.contains(a))) return; const o = all('.opts', quiz).pop(), b = o && all('button:not(:disabled)', o)[e.key.toLowerCase().charCodeAt(0) - 97]; if (b) { e.preventDefault(); b.click(); } });

  /* results table: follow a row and a column */
  const heat = $('heat'); heat.addEventListener('pointerover', e => { const td = e.target.closest('td'); all('.col', heat).forEach(x => x.classList.remove('col')); heat.classList.toggle('look', !!td && e.pointerType === 'mouse'); if (td) all(`tr>:nth-child(${td.cellIndex + 1})`, heat).forEach(x => x.classList.add('col')); }); heat.addEventListener('pointerleave', () => heat.classList.remove('look'));

  /* messages */
  const say = document.createElement('div'); say.id = 'say'; say.innerHTML = '<p role="status" aria-live="polite"></p>'; body.append(say); let gone = 0;
  const shut = () => say.classList.remove('on'), wait = () => { clearTimeout(gone); gone = setTimeout(shut, 7000); };
  say.onpointerenter = () => clearTimeout(gone); say.onpointerleave = wait; say.addEventListener('focusin', () => clearTimeout(gone)); say.addEventListener('focusout', wait); document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
  const tell = (text, o = {}) => { all('a,button', say).forEach(x => x.remove()); say.firstChild.textContent = text; if (o.to) { const a = document.createElement('a'); a.href = '#' + o.to; a.textContent = 'Open ' + PAGE[o.to][0]; a.onclick = shut; say.append(a); } if (o.undo) { const b = document.createElement('button'); b.textContent = 'Undo'; b.onclick = () => { shut(); o.undo(); }; say.append(b); } say.classList.add('on'); wait(); };
  addEventListener('wipe', () => setTimeout(() => tell('All answers and decisions have been cleared.')));

  /* cards travel to their new place */
  const move = (sel, draw) => { const p = {}; all(sel).forEach(e => { p[e.dataset.k] = e.getBoundingClientRect(); }); draw(); all(sel).forEach(e => { const a = p[e.dataset.k], b = e.getBoundingClientRect(); if (a && (Math.abs(a.left - b.left) > 2 || Math.abs(a.top - b.top) > 2)) go(e, [{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)`, zIndex: 3, position: 'relative' }, { transform: 'none', zIndex: 3, position: 'relative' }], { duration: 650 }); }); };

  const top = document.createElement('button'); top.id = 'totop'; top.textContent = 'Back to top'; top.onclick = () => { scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); const h = document.querySelector(`[data-view=${body.dataset.page}] h1`); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }; document.querySelector('.fend').append(top);
  const skip = document.createElement('a'); skip.className = 'skip'; skip.href = '#main'; skip.textContent = 'Skip to the page content'; skip.onclick = e => { e.preventDefault(); const h = document.querySelector(`[data-view=${body.dataset.page}] h1`); h.tabIndex = -1; h.focus(); scrollTo(0, 0); }; body.prepend(skip);

  /* pods page: every section folds, one button opens or closes them all, and the choice is kept in this browser */
  const FK = 'core-eng-folds-1', folds = all('[data-view=pods] details[id]'), fbtn = $('foldall');
  try { const o = JSON.parse(localStorage.getItem(FK)); if (o && typeof o === 'object') folds.forEach(d => { if (typeof o[d.id] === 'boolean') d.open = o[d.id]; }); } catch (e) {}
  const flab = () => { fbtn.textContent = folds.every(d => d.open) ? 'Close all sections' : 'Open all sections'; };
  let fwait = 0; const fkeep = () => { flab(); clearTimeout(fwait); fwait = setTimeout(() => { try { localStorage.setItem(FK, JSON.stringify(Object.fromEntries(folds.map(d => [d.id, d.open])))); } catch (e) {} }, 100); };
  folds.forEach(d => d.addEventListener('toggle', fkeep)); fbtn.onclick = () => { const o = !folds.every(d => d.open); folds.forEach(d => { d.open = o; }); flab(); }; flab();

  size(); onward(); scroll(); requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('ready')));
  return { tell, move, fresh() { link = true; }, role() { onward(); far(); rise(all('#goal,#lead,#steps li,#pages a').filter(e => e.offsetParent && e.getBoundingClientRect().top < innerHeight), 45); } };
})();
