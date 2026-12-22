// The dream image behind each page. Images dissolve into one another and fade as the page scrolls.
window.Scene = (() => {
  const SRC = { journeys: 'home', pods: 'pods', skills: 'skills', test: 'test', path: 'path', class: 'klass', refresh: 'updates' }, box = document.createElement('div'), img = {};
  box.id = 'scene'; box.setAttribute('aria-hidden', 'true'); document.getElementById('field').after(box);
  const get = k => { if (!img[k]) { const e = img[k] = new Image(); e.alt = ''; e.decoding = 'async'; e.src = 'img/' + SRC[k] + '.webp'; box.append(e); } return img[k]; };
  let cur = '';
  const show = k => { if (k === cur) return; cur = k; if (k && SRC[k]) { const e = get(k), go = () => { if (cur === k) Object.entries(img).forEach(([n, x]) => x.classList.toggle('on', n === k)); }; e.complete && e.naturalWidth ? requestAnimationFrame(go) : (e.onload = go); } else Object.values(img).forEach(x => x.classList.remove('on')); };
  const fade = () => { box.style.opacity = document.documentElement.classList.contains('landing') ? 1 : Math.max(.12, 1 - scrollY / (innerHeight * .8)).toFixed(3); };
  addEventListener('scroll', fade, { passive: true });
  return { show, fade, preload() { Object.keys(SRC).forEach(get); } };
})();
