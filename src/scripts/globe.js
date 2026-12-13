// Orthographic globe on a 2D canvas. No libraries. Pauses when off screen or tab hidden, DPR capped, static frame for reduced motion.
const host = document.querySelector('[data-globe]');
if (host) {
  const cv = host.querySelector('canvas'), ctx = cv.getContext('2d'), labels = [...host.querySelectorAll('[data-p]')];
  const pauseBtn = host.querySelector('[data-globe-pause]');
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches, small = matchMedia('(max-width: 800px)').matches;
  const R2D = Math.PI / 180;
  const PT = { e: [50, 10], s: [-29, 24], n: [9.1, 8.7] };
  const xyz = (lon, lat, k = 1) => { const a = lat * R2D, b = lon * R2D; return [k * Math.cos(a) * Math.sin(b), k * Math.sin(a), k * Math.cos(a) * Math.cos(b)]; };
  let rings = [], W = 0, H = 0, R = 0, dpr = 1, l0 = 14, p0 = 14, tx = 0, ty = 0, t = 0, vis = false, paused = rm, raf = 0, last = 0;
  const rot = (v, L, P) => { const cl = Math.cos(L), sl = Math.sin(L), cp = Math.cos(P), sp = Math.sin(P); const x1 = v[0] * cl - v[2] * sl, z1 = v[0] * sl + v[2] * cl; return [x1, v[1] * cp - z1 * sp, v[1] * sp + z1 * cp]; };
  const scr = (v) => [W / 2 + R * v[0], H / 2 - R * v[1]];
  const col = { x: 'rgba(245,236,226,.10)', e: 'rgba(255,143,82,.30)', s: 'rgba(255,143,82,.55)', n: 'rgba(255,143,82,.95)' };
  function size() { const r = host.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); R = Math.min(W, H) * 0.44; draw(); }
  function draw() {
    const L = l0 * R2D, P = p0 * R2D; ctx.clearRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W / 2 - R * .3, H / 2 - R * .35, R * .1, W / 2, H / 2, R * 1.05); g.addColorStop(0, '#3a2b20'); g.addColorStop(1, '#16110d');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, H / 2, R, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,190,150,.10)'; ctx.lineWidth = 1;
    for (let lat = -60; lat <= 60; lat += 30) { ctx.beginPath(); let on = false; for (let lon = -180; lon <= 180; lon += 4) { const v = rot(xyz(lon, lat), L, P); if (v[2] > 0) { const [x, y] = scr(v); on ? ctx.lineTo(x, y) : ctx.moveTo(x, y); on = true; } else on = false; } ctx.stroke(); }
    for (let lon = -180; lon < 180; lon += 30) { ctx.beginPath(); let on = false; for (let lat = -90; lat <= 90; lat += 4) { const v = rot(xyz(lon, lat), L, P); if (v[2] > 0) { const [x, y] = scr(v); on ? ctx.lineTo(x, y) : ctx.moveTo(x, y); on = true; } else on = false; } ctx.stroke(); }
    for (const ring of rings) {
      let any = false; const pts = ring.v.map((q) => { const v = rot(q, L, P); if (v[2] > 0) any = true; return v; }); if (!any) continue;
      ctx.beginPath(); pts.forEach((v, i) => { let x = v[0], y = v[1]; if (v[2] <= 0) { const m = Math.hypot(x, y) || 1; x /= m; y /= m; } const X = W / 2 + R * x, Y = H / 2 - R * y; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
      ctx.closePath(); ctx.fillStyle = col[ring.t]; ctx.fill(); ctx.strokeStyle = ring.t === 'x' ? 'rgba(245,236,226,.16)' : 'rgba(255,200,160,.55)'; ctx.lineWidth = ring.t === 'x' ? .6 : .9; ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,190,150,.35)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(W / 2, H / 2, R, 0, 7); ctx.stroke();
    // arcs and pulses: great circles lifted off the surface
    const dest = xyz(PT.n[1], PT.n[0]);
    ['e', 's'].forEach((k, ai) => {
      const o = xyz(PT[k][1], PT[k][0]); const dot = Math.min(1, Math.max(-1, o[0] * dest[0] + o[1] * dest[1] + o[2] * dest[2])), om = Math.acos(dot), so = Math.sin(om);
      const at = (u) => { const a = Math.sin((1 - u) * om) / so, b = Math.sin(u * om) / so; const p = [a * o[0] + b * dest[0], a * o[1] + b * dest[1], a * o[2] + b * dest[2]]; const k2 = 1 + 0.22 * Math.sin(Math.PI * u); return [p[0] * k2, p[1] * k2, p[2] * k2]; };
      const N = 48, prog = rm ? 1 : Math.min(1, (t * 0.00035 + ai * .25) % 1.6); ctx.lineWidth = 1.8; ctx.strokeStyle = 'rgba(255,143,82,.9)'; ctx.beginPath(); let on = false;
      for (let i = 0; i <= N * Math.min(1, prog); i++) { const v = rot(at(i / N), L, P); if (v[2] > -0.05) { const [x, y] = scr(v); on ? ctx.lineTo(x, y) : ctx.moveTo(x, y); on = true; } else on = false; } ctx.stroke();
      if (!rm) { const u = (t * 0.00028 + ai * .4) % 1, v = rot(at(u), L, P); if (v[2] > 0) { const [x, y] = scr(v); ctx.fillStyle = '#fff'; ctx.shadowColor = '#FF8F52'; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); ctx.shadowBlur = 0; } }
    });
    labels.forEach((li) => { const q = PT[li.dataset.p], v = rot(xyz(q[1], q[0]), L, P), [x, y] = scr(v); const show = v[2] > 0.05; li.style.opacity = show ? 1 : 0; li.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      if (show) { const pulse = rm ? 0 : (t * 0.0012 + (li.dataset.p === 'n' ? 0 : 1)) % 1; ctx.strokeStyle = `rgba(255,143,82,${1 - pulse})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 4 + pulse * 16, 0, 7); ctx.stroke(); ctx.fillStyle = li.dataset.p === 'n' ? '#fff' : '#FF8F52'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); } });
  }
  function frame(now) { const dt = Math.min(50, now - last || 16); last = now; t += dt; l0 += ((14 + Math.sin(t * 0.00022) * 22 + tx * 14) - l0) * 0.04; p0 += ((14 + Math.cos(t * 0.00017) * 5 + ty * 8) - p0) * 0.04; draw(); raf = vis && !paused && !document.hidden ? requestAnimationFrame(frame) : 0; }
  const kick = () => { if (!raf && !rm && vis && !paused && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
  fetch('/x/geo.json').then((r) => r.json()).then((d) => { rings = d.map((o) => ({ t: o.t, v: o.r.map(([x, y]) => xyz(x, y)) })); size(); kick(); }).catch(() => {});
  new ResizeObserver(size).observe(host);
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; kick(); }, { threshold: 0.1 }).observe(host);
  document.addEventListener('visibilitychange', kick);
  if (!rm && !small) host.addEventListener('pointermove', (e) => { const r = host.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5; });
  pauseBtn?.addEventListener('click', () => { paused = !paused; pauseBtn.setAttribute('aria-pressed', paused); pauseBtn.textContent = paused ? 'Play motion' : 'Pause motion'; if (!paused) kick(); });
  if (rm) pauseBtn?.setAttribute('hidden', '');
  if (small && !rm) paused = false;
}
