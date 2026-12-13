// Conceptual exploded assembly: frame, panels, branding crown. Built from CSS 3D boxes, assembles on first view.
import { box, reduced } from './box3d.js';
const wrap = document.querySelector('[data-asm]');
if (wrap) {
  const host = wrap.querySelector('.i-asm'), btn = wrap.querySelector('[data-asm-btn]');
  const rig = document.createElement('div'); rig.className = 'asm-rig'; host.appendChild(rig);
  const L = (cls, tr) => { const d = document.createElement('div'); d.className = 'asm-l ' + cls; d.style.transform = tr; rig.appendChild(d); return d; };
  const base = L('l-base', 'translateY(calc(var(--e) * 70px))'); const b0 = box(230, 230, 12); b0.style.transform = 'translateY(70px)'; base.appendChild(b0);
  [[-100, -100], [100, -100], [-100, 100], [100, 100]].forEach(([x, z]) => { const p = box(14, 14, 140, 'post'); p.style.transform = `translate3d(${x}px,0,${z}px)`; base.appendChild(p); });
  [['0,0,106', 218, 8, 'translateZ(calc(var(--e) * 90px))'], ['0,0,-106', 218, 8, 'translateZ(calc(var(--e) * -90px))'], ['106,0,0', 8, 218, 'translateX(calc(var(--e) * 90px))'], ['-106,0,0', 8, 218, 'translateX(calc(var(--e) * -90px))']].forEach(([pos, w, d, tr]) => {
    const l = L('l-panel', tr); const b = box(w, d, 128, 'pnl'); b.style.transform = `translate3d(${pos.split(',').map((n) => n + 'px').join(',')})`; l.appendChild(b);
  });
  const crown = L('l-crown', 'translateY(calc(var(--e) * -90px))'); const c1 = box(160, 160, 34, 'crn'); c1.style.transform = 'translateY(-86px)'; crown.appendChild(c1);
  const cap = L('l-cap', 'translateY(calc(var(--e) * -150px))'); const c2 = box(112, 112, 10, 'cap'); c2.style.transform = 'translateY(-112px)'; cap.appendChild(c2);
  let e = reduced ? 0 : 1, target = e, ry = -32, run = false, vis = false, mx = 0;
  const draw = () => { rig.style.setProperty('--e', e.toFixed(3)); rig.style.transform = `rotateX(-22deg) rotateY(${(ry + mx * 14).toFixed(1)}deg)`; };
  const loop = (t0) => { let last = t0; const f = (t) => { const dt = Math.min(40, t - last); last = t; e += (target - e) * Math.min(1, dt / 420); if (!reduced && vis) ry += dt * 0.012; draw(); if (vis) requestAnimationFrame(f); else run = false; }; requestAnimationFrame(f); };
  const kick = () => { if (!run) { run = true; loop(performance.now()); } };
  new IntersectionObserver(([en]) => { vis = en.isIntersecting; if (vis) { if (!reduced && target === e && e === 1) target = 0; kick(); } }, { threshold: 0.35 }).observe(wrap);
  btn.addEventListener('click', () => { const on = btn.getAttribute('aria-pressed') !== 'true'; btn.setAttribute('aria-pressed', on); btn.textContent = on ? 'Assemble' : 'Explode view'; target = on ? 1 : 0; if (reduced) { e = target; draw(); } else kick(); });
  if (!reduced) wrap.addEventListener('pointermove', (ev) => { const r = wrap.getBoundingClientRect(); mx = (ev.clientX - r.left) / r.width - 0.5; });
  draw();
}
