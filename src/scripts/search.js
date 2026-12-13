// Live product search layered on top of the category chips handled in motion.js.
const f = document.querySelector('[data-psearch]');
if (f) {
  const q = f.querySelector('input'), cards = [...document.querySelectorAll('.pk')], out = document.querySelector('[data-pcount]'), empty = document.querySelector('[data-empty]'), reset = document.querySelector('[data-reset]'), chips = [...document.querySelectorAll('.chip')];
  const run = () => {
    const t = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    cards.forEach((c) => { const ok = t.every((w) => c.dataset.h.includes(w)); c.classList.toggle('miss', !ok); if (ok && !c.hidden) n++; });
    out.textContent = n + (n === 1 ? ' product' : ' products'); empty.hidden = n > 0; reset.hidden = !t.length && chips[0]?.getAttribute('aria-pressed') !== 'false';
  };
  q.addEventListener('input', run); f.addEventListener('submit', (e) => e.preventDefault());
  chips.forEach((c) => c.addEventListener('click', () => setTimeout(run, 0)));
  reset.addEventListener('click', () => { q.value = ''; chips[0]?.click(); q.focus(); });
  run();
}
