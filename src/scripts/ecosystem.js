// Sector ecosystem: seven CSS 3D environments, camera moves to the selected one. Static highlight only for reduced motion / small screens.
import { box, reduced } from './box3d.js';
const root = document.querySelector('[data-eco]');
if (root) {
  const cam = root.querySelector('.eco-cam'), btns = [...root.querySelectorAll('[data-s]')], panels = [...root.querySelectorAll('[data-sp]')], nodes = {};
  const small = matchMedia('(max-width:800px)');
  const DIM = { telecoms: [[26, 26, 120], [60, 44, 26]], banking: [[96, 64, 120], [40, 40, 36]], energy: [[44, 44, 54], [44, 44, 72], [60, 30, 22]], facilities: [[110, 60, 60], [50, 50, 90]], retail: [[84, 60, 38]], 'data-centres': [[110, 70, 46], [40, 30, 20]], logistics: [[130, 64, 34], [60, 44, 26]] };
  root.querySelectorAll('[data-n]').forEach((n) => {
    nodes[n.dataset.n] = n; let ox = -34, top = 0;
    (DIM[n.dataset.n] || []).forEach(([w, d, h], i) => { const b = box(w, d, h, 'eco-b'); b.style.transform = `translate3d(${ox + (i ? w / 2 + 6 : 0)}px,${i ? 26 : 0}px,${h / 2}px) rotateX(90deg)`; n.appendChild(b); top = Math.max(top, h); if (i === 0) ox = 34; });
    n.style.setProperty('--top', top + 16 + 'px');
  });
  let cur = null;
  function pick(id, user) {
    cur = id;
    btns.forEach((b) => { const on = b.dataset.s === id; b.setAttribute('aria-pressed', on); });
    panels.forEach((p) => { p.hidden = p.dataset.sp !== id; });
    Object.entries(nodes).forEach(([k, n]) => n.classList.toggle('on', k === id));
    const n = nodes[id]; if (!n) return;
    if (reduced || small.matches) { cam.style.setProperty('--cx', '0px'); cam.style.setProperty('--cy', '0px'); cam.style.setProperty('--cs', 1); return; }
    cam.style.setProperty('--cx', -n.dataset.x + 'px'); cam.style.setProperty('--cy', -n.dataset.y + 'px'); cam.style.setProperty('--cs', 1.15);
  }
  btns.forEach((b) => b.addEventListener('click', () => pick(b.dataset.s, true)));
  Object.entries(nodes).forEach(([k, n]) => n.addEventListener('click', () => pick(k, true)));
  root.querySelector('[data-eco-all]')?.addEventListener('click', () => { cam.style.setProperty('--cx', '0px'); cam.style.setProperty('--cy', '0px'); cam.style.setProperty('--cs', 1); });
  small.addEventListener?.('change', () => pick(cur));
  pick(btns[0].dataset.s);
  if (!reduced) { const io = new IntersectionObserver(([e]) => root.classList.toggle('run', e.isIntersecting), { threshold: .1 }); io.observe(root); } else root.classList.add('run');
}
