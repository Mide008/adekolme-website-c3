const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rm = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer: fine)').matches;
const root = document.documentElement, nav = $('#nav'), bar = $('#bar');

$('#theme')?.addEventListener('click', () => {
  const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = t; try { localStorage.setItem('t', t); } catch {}
});
$('#burger')?.addEventListener('click', (e) => {
  const o = nav.classList.toggle('o'); e.currentTarget.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : '';
});
$$('.menu a').forEach((a) => a.addEventListener('click', () => { nav.classList.remove('o'); document.body.style.overflow = ''; }));

let ly = 0, tick = false;
addEventListener('scroll', () => {
  if (tick) return; tick = true;
  requestAnimationFrame(() => {
    const y = scrollY, max = root.scrollHeight - innerHeight || 1;
    nav.classList.toggle('s', y > 20);
    nav.classList.toggle('h', y > ly && y > 320 && !nav.classList.contains('o'));
    bar.style.transform = `scaleX(${Math.min(y / max, 1)})`; ly = y; tick = false;
  });
}, { passive: true });

const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
$$('[data-r]').forEach((el, i) => { el.style.setProperty('--d', (el.dataset.d || 0) + 's'); io.observe(el); });

const co = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return; co.unobserve(e.target);
  const end = +e.target.dataset.count; if (rm) { e.target.textContent = end; return; }
  const t0 = performance.now(), run = (t) => { const p = Math.min((t - t0) / 1400, 1); e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(run); };
  requestAnimationFrame(run);
}), { threshold: 0.6 });
$$('[data-count]').forEach((el) => co.observe(el));

if (fine && !rm) {
  $$('.tilt').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ty', ((x - 0.5) * 9) + 'deg'); el.style.setProperty('--tx', ((0.5 - y) * 9) + 'deg');
      el.style.setProperty('--gx', x * 100 + '%'); el.style.setProperty('--gy', y * 100 + '%');
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--tx', '0deg'); el.style.setProperty('--ty', '0deg'); });
  });
  $$('.mag').forEach((el) => {
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.28}px)`; });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
  const hero = $('.hero'), stage = $('.stage');
  hero?.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    hero.style.setProperty('--mx', x * 100 + '%'); hero.style.setProperty('--my', y * 100 + '%');
    if (stage) { stage.style.setProperty('--ry', (x - 0.5) * 26 + 'deg'); stage.style.setProperty('--rx', -8 + (0.5 - y) * 14 + 'deg'); }
  });
}

// Film player: the video loads only when someone presses play
$$('[data-film]').forEach((b) => b.addEventListener('click', () => {
  const v = document.createElement('video'); v.src = b.dataset.film; v.controls = true; v.autoplay = true; v.playsInline = true; v.setAttribute('aria-label', 'Zenith Bank headquarters film');
  const box = b.parentElement; box.querySelector('img')?.remove(); b.remove(); box.append(v); v.play().catch(() => {});
}));
const hv = $('.hm video');
if (hv) { if (rm) { hv.removeAttribute('autoplay'); hv.pause(); } else { hv.play().catch(() => {}); } }

const open = (d) => { d.showModal(); document.body.style.overflow = 'hidden'; };
$$('dialog').forEach((d) => {
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => { document.body.style.overflow = ''; });
});
$$('[data-close]').forEach((b) => b.addEventListener('click', () => b.closest('dialog').close()));
$$('[data-open]').forEach((b) => b.addEventListener('click', () => { nav.classList.remove('o'); open($('#' + b.dataset.open)); }));

const pm = $('#pm');
$$('[data-p]').forEach((c) => c.addEventListener('click', () => {
  const d = c.dataset, f = JSON.parse(d.f);
  const has = d.img !== '0'; $('#pm-im').classList.toggle('noimg', !has);
  if (has) { $('#pm-img').src = '/p/' + d.p + '.webp'; $('#pm-img').alt = d.name; }
  $('#pm-name').textContent = d.name; $('#pm-code').textContent = d.code ? 'Code ' + d.code : d.catl;
  $('#pm-desc').textContent = d.desc; $('#pm-f').innerHTML = f.map((x) => `<li>${x}</li>`).join('');
  $$('#pm-f li').forEach((li, i) => { li.textContent = f[i]; });
  $('#pm-tel').href = 'tel:' + d.tel; $('#pm-mail').href = 'mailto:' + d.mail + '@adekolme.com?subject=' + encodeURIComponent('Enquiry: ' + d.name + (d.code ? ' (' + d.code + ')' : ''));
  open(pm);
}));

const chips = $$('.chip');
chips.forEach((ch) => ch.addEventListener('click', () => {
  chips.forEach((c) => c.setAttribute('aria-pressed', c === ch));
  $$('[data-cat]').forEach((p) => { p.hidden = ch.dataset.f !== 'all' && p.dataset.cat !== ch.dataset.f; });
}));

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  navigator.clipboard?.writeText(b.dataset.copy).then(() => { const t = b.textContent; b.textContent = 'Copied'; setTimeout(() => (b.textContent = t), 1400); });
});

/* Hero stage */
(() => {
  const st = $('[data-hs]'); if (!st) return;
  const sl = $$('.hs-m', st), cp = $$('.hs-c', st), tb = $$('.hs-t', st), pb = $('[data-hs-pause]', st), list = $$('.hs-sec li', st), vid = $('.m2 video', st);
  let cur = -1, lt;
  const lit = (k) => list.forEach((l, j) => l.classList.toggle('hi', j === k));
  function go(n) {
    const i = (n + tb.length) % tb.length; if (i === cur) return; cur = i;
    sl.forEach((e, j) => e.classList.toggle('on', j === i));
    cp.forEach((e, j) => { e.classList.toggle('on', j === i); e.inert = j !== i; });
    tb.forEach((e, j) => { e.setAttribute('aria-pressed', String(j === i)); if (j === i) { const b = e.querySelector('i'); b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; } });
    if (vid) { if (i === 1) { try { vid.currentTime = 0; } catch (e) {} if (!rm) vid.play().catch(() => {}); } else vid.pause(); }
    clearInterval(lt); lit(i === 3 ? 0 : -1);
    if (i === 3 && !rm) { let k = 0; lt = setInterval(() => { k = (k + 1) % list.length; lit(k); }, 1100); }
  }
  tb.forEach((b, i) => b.addEventListener('click', () => go(i)));
  st.addEventListener('animationend', (e) => { if (e.animationName === 'hsfill') go(cur + 1); });
  pb.addEventListener('click', () => { const p = st.classList.toggle('paused'); pb.setAttribute('aria-pressed', String(p)); pb.setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow'); });
  if (rm) { st.classList.add('static'); pb.hidden = true; }
  else {
    new IntersectionObserver(([e]) => st.classList.toggle('off', !e.isIntersecting), { threshold: 0.2 }).observe(st);
    if (fine) st.addEventListener('pointermove', (e) => { const r = st.getBoundingClientRect(); st.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); st.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3)); });
  }
  go(0);
})();
