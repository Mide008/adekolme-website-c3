// Shared enhancements for internal pages: delivery timeline, in-view flags, anchor spy. No dependencies.
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;

$$('[data-tl]').forEach((tl) => {
  const tabs = $$('[role=tab]', tl), panels = $$('[role=tabpanel]', tl), fill = tl.querySelector('.i-tlf');
  const sel = (i, focus) => {
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
    panels.forEach((p, j) => { p.hidden = j !== i; });
    tl.querySelector('.i-tlb').style.setProperty('--i', i);
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => sel(i));
    t.addEventListener('keydown', (e) => {
      const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (k) { e.preventDefault(); sel((i + k + tabs.length) % tabs.length, true); }
    });
  });
  sel(0);
});

// Sticky in-page anchor nav highlight
const links = $$('[data-spy] a[href^="#"]');
if (links.length && 'IntersectionObserver' in window) {
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { links.forEach((a) => a.removeAttribute('aria-current')); map.get(e.target.id)?.setAttribute('aria-current', 'true'); } }), { rootMargin: '-40% 0px -55% 0px' });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

// Parallax-lite for editorial images (5 to 8 percent), off for reduced motion
if (!rm) {
  const imgs = $$('[data-par]');
  if (imgs.length) {
    let t = false;
    const run = () => { t = false; imgs.forEach((el) => { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; el.style.setProperty('--py', (p * -6).toFixed(2) + '%'); }); };
    addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(run); } }, { passive: true }); run();
  }
}
