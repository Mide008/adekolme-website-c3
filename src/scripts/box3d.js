// Tiny CSS 3D box builder shared by the internal pages. Faces are plain divs so they print and fall back cleanly.
export function box(w, d, h, cls = '') {
  const f = document.createElement('div'); f.className = 'b3 ' + cls;
  const mk = (c, wd, ht, tr) => { const e = document.createElement('div'); e.className = 'f3 ' + c; e.style.cssText = `width:${wd}px;height:${ht}px;left:${-wd / 2}px;top:${-ht / 2}px;transform:${tr}`; f.appendChild(e); };
  mk('sd', w, h, `translateZ(${d / 2}px)`); mk('sd', w, h, `rotateY(180deg) translateZ(${d / 2}px)`);
  mk('sd', d, h, `rotateY(90deg) translateZ(${w / 2}px)`); mk('sd', d, h, `rotateY(-90deg) translateZ(${w / 2}px)`);
  mk('tp', w, d, `rotateX(90deg) translateZ(${h / 2}px)`); mk('tp', w, d, `rotateX(-90deg) translateZ(${h / 2}px)`);
  return f;
}
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
