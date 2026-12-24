const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = SC.length - 2;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const RED = '#FF5A5A', YEL = '#FFD84A';
const div = (css, parent, html) => el('div', '', html || '', 'position:absolute;' + css, parent);
const holder = p => el('div', 'holder', '', 'position:absolute;inset:0', p || TX);
const big = (text, y, t, size, parent, o) => { o = o || {}; const n = el('div', 'solo' + (o.plain ? '' : ' hero'), '<span class="wi" dir="ltr">' + esc(text) + '</span>', 'left:0;right:0;text-align:center;top:' + y + 'px;font-size:' + (size || 58) + 'px;' + (o.css || ''), parent || TX); tl.fromTo(n, { scale: 1.6, opacity: 0, filter: 'blur(12px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'back.out(1.5)', immediateRender: true }, t); if (o.out != null) out(n, o.out); return n; };
const svgBox = (inner, x, y, w, h, parent, vb) => div('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent, '<svg width="' + w + '" height="' + h + '" viewBox="' + (vb || ('0 0 ' + w + ' ' + h)) + '" style="overflow:visible;display:block">' + inner + '</svg>');
const end = (k, g, how, color) => { tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); if (how === 'flash') flash(T1(k) - 0.1, color); else whip(T1(k) - 0.1); };
const cut = (f, t) => { fadeOut(f.L, t, 0.3); whip(t); };
const plate = (k, a, b, o, br) => { const d = say(k, a, b, Object.assign({ bg: true }, o)); d.style.whiteSpace = 'nowrap'; const w = [...d.children]; (br || []).forEach(i => w[i] && w[i].after(document.createElement('br'))); return d; };
const marks = g => { const v = svgLayer(g); v.parentElement.style.zIndex = 5; v.parentElement.style.transform = 'translateZ(1px)'; return v; };
const white = (p, pad) => { p.style.background = '#F4F7FA'; const i = p.querySelector('img'); i.style.padding = pad || '10px 14px'; i.style.boxSizing = 'border-box'; return p; };
const shot = (name, k, P0, P1, o) => { o = o || {}; const f = full(name, T0(k) - 0.25, T1(k) + 0.3, Object.assign({ cx: 180, cy: 300, shade: 0.6 }, P0)); if (o.how === 'fade') fade(f.L, T0(k) - 0.25, 0.35); else iris(f, T0(k) - 0.25, o.ix || 180, o.iy || 300, 0.75); if (P1) camTo(f, T0(k), P1, T1(k) - T0(k), 'power1.inOut'); return f; };
const G = k => group(T0(k) - 0.1, T1(k) + 0.1);
const GT = k => { const g = group(T0(k) - 0.1, T1(k) + 0.1, txt); return g; };   // over full-bleed pictures
function endCard() {
  const k = SC.length - 1, g = group(T0(k) - 0.05, null);
  const b = el('div', 'endb', '<div class="ks">' + D.kreti.wave.replace(/width="\d+" height="\d+"/, 'width="170" height="170"') + '</div><div class="p">تابع كريتيفيا</div><div class="h2" dir="ltr">@creativia.mag</div><div class="n">كل يوم شي مبدع، الساعة 9 بالليل</div>', '', g);
  enter(b.querySelector('.ks'), T0(k), { scale: 0.2, opacity: 0, rotation: -12 }, 0.9, 'elastic.out(1,0.55)');
  tl.fromTo(b.querySelector('.ks'), { y: 0 }, { y: -5, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, T0(k) + 0.9);
  enter(b.querySelector('.p'), T0(k) + 0.4, { scaleX: 0.2, opacity: 0 }, 0.6); cue(T0(k) + 0.45, 'shimmer', 0.4);
  enter(b.querySelector('.h2'), T0(k) + 0.7, { y: 10, opacity: 0 }, 0.5);
  enter(b.querySelector('.n'), T0(k) + 1.0, { y: 10, opacity: 0 }, 0.5);
}
const lastOut = (k, g) => { tl.to(TX, { opacity: 0, filter: 'blur(6px)', duration: 0.35, ease: 'power2.in' }, T1(k) - 0.4); tl.to(g, { opacity: 0, duration: 0.35 }, T1(k) - 0.35); };
const flatPic = (n, x, y, w, g) => { const p = pic(n, x, y, w, g, { flat: true }); p.querySelector('.sweep').remove(); return p; };
// Why Super Saiyan hair is blond: one assistant, one bottle of ink. Engine 6, extra reel.
// The ink on the hair is an overlay cut from the 1991 page (img/hairink.png); it is painted in and lifted off live.
let IK = 0;
// ink layer over a picture of the page: revealed by a thick zigzag brush (t, dur) — returns the node
function inkOver(parent, css, t, dur) {
  const id = 'ik' + (IK++), n = div(css, parent, '<svg viewBox="0 0 887 1323" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="887" height="1323"><path d="M820 20L200 60L820 110L200 160L820 210L200 260L830 310L190 360L820 410L190 450L700 500" fill="none" stroke="#fff" stroke-width="76" stroke-linejoin="round" stroke-linecap="round"/></mask><image href="' + IMG.ink.src + '" x="0" y="0" width="887" height="1323" preserveAspectRatio="none" mask="url(#' + id + ')"/></svg>');
  const p = n.querySelector('path'), L = p.getTotalLength(); p.setAttribute('stroke-dasharray', L);
  if (t != null) { tl.fromTo(p, { strokeDashoffset: L, opacity: 0 }, { strokeDashoffset: L, opacity: 1, duration: 0.02, immediateRender: true }, t); tl.fromTo(p, { strokeDashoffset: L }, { strokeDashoffset: 0, duration: dur, ease: 'power1.inOut', immediateRender: true }, t); }
  return n;
}
const PEN = '<path d="M0 0L12 -34L92 -128L112 -112L30 -20Z" fill="#23282B" stroke="#EFF7F1" stroke-width="2"/><path d="M0 0L12 -34L30 -20Z" fill="#E7B64A"/><circle cx="14" cy="-16" r="3" fill="#23282B"/>';
// ===== 0 · HOOK — the same drawing, black hair → blond hair =====
{
  const k = 0; tg(k, 0.0); const P = { x: 0.52, y: 0.1, z: 1.5, cx: 180, cy: 240, shade: 0.3 };
  const a = full('mcolb', 0, T1(k) + 0.3, P), b = full('mcol', W(k, 4).s - 0.4, T1(k) + 0.3, P);
  [a, b].forEach(f => { camTo(f, 0, { z: 1.3 }, W(k, 6).s, 'power1.out'); camTo(f, W(k, 6).s, { z: 1.05 }, T1(k) - W(k, 6).s, 'power2.out'); });
  let t = W(k, 4).s; tl.set(b.L, { opacity: 0 }, t - 0.4); [[0.55, 0.12], [0.1, 0.12], [0.8, 0.12], [0.25, 0.1], [1, 0.2]].forEach(([o, d]) => { tl.to(b.L, { opacity: o, duration: d, ease: 'sine.inOut' }, t); t += d; });
  cue(W(k, 4).s, 'riser', 0.3); cue(W(k, 6).s, 'impact', 0.5); flash(W(k, 6).s - 0.1, YEL);
  plate(k, 0, 2, { y: 416, size: 33, hero: { 2: 44 }, out: W(k, 3).s - 0.32 }, [1]); plate(k, 3, 6, { y: 416, size: 27, hero: { 6: 42 }, out: W(k, 7).s - 0.3 }, [1]); plate(k, 7, 7, { y: 416, size: 40, hero: { 7: 56 } });
  fadeOut(a.L, W(k, 6).s + 0.2, 0.1); cut(b, T1(k) - 0.1);
}
// ===== 1 · The secret is on the artist's desk =====
{
  const k = 1, g = G(k); tg(k); setBG(T0(k) - 0.2, 1, 0.45); setBG(T1(k) - 0.2, 0, 0.3);
  const p = pic('mbw', 104, 200, 146, g); enter(p, T0(k) + 0.05, { y: 60, opacity: 0, rotation: -10 }, 0.6, 'back.out(1.3)'); tl.to(p, { rotation: -3, duration: 1.5, ease: 'sine.inOut' }, T0(k) + 0.65);
  const pen = svgBox(PEN, 210, 340, 10, 10, g, '0 0 10 10'); enter(pen, W(k, 3).s - 0.1, { x: 160, y: -120, opacity: 0 }, 0.6); cue(W(k, 3).s, 'whoosh-soft', 0.4);
  tl.to(pen, { x: -30, y: -20, duration: 0.25, yoyo: true, repeat: 5, ease: 'sine.inOut' }, W(k, 4).s);
  say(k, 0, 2, { y: 124, size: 31, dark: true, hero: { 2: 38 } }); say(k, 3, 5, { y: 446, size: 26, dark: true, hero: { 4: 34, 5: 34 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}
// ===== 2 · Toriyama: a new chapter every week =====
{
  const k = 2, g = G(k); tg(k);
  const p = pic('tori', 196, 230, 134, g); enter(p, T0(k) + 0.05, { x: 80, opacity: 0, rotation: 5 }, 0.55); sweep(p, W(k, 1).s);
  ['jump5', 'jump3', 'jump'].forEach((n, i) => { const c = pic(n, 24 + i * 8, 234 + i * 5, 126, g), t = W(k, 6 + i).s - 0.12; tl.fromTo(c, { y: 170, rotation: 16 - i * 12, opacity: 0 }, { y: 0, rotation: -6 + i * 5, opacity: 1, duration: 0.5, ease: 'back.out(1.2)', immediateRender: true }, t); cue(t + 0.3, 'pop', 0.35); });
  say(k, 0, 5, { y: 120, size: 23, hero: { 1: 28, 4: 27, 5: 27 } }); say(k, 6, 10, { y: 448, size: 26, hero: { 7: 33 } }); end(k, g, 'whip');
}
// ===== 3 · Manga prints in black and white: the colour drains =====
{
  const k = 3; tg(k); const P = { x: 0.5, y: 0.2, z: 1.0, shade: 0.4 }; const c = shot('mcol', k, P, { y: 0.26, z: 1.12 }), b = full('mbw', T0(k), T1(k) + 0.3, Object.assign({ cx: 180, cy: 300 }, P)); camTo(b, T0(k), { y: 0.26, z: 1.12 }, T1(k) - T0(k), 'power1.inOut');
  tl.fromTo(b.L, { clipPath: 'inset(0px 0px 0px 360px)' }, { clipPath: 'inset(0px 0px 0px 0px)', duration: 0.9, ease: 'power2.inOut', immediateRender: true }, W(k, 2).s - 0.15); cue(W(k, 2).s, 'whoosh', 0.4);
  plate(k, 0, 3, { y: 124, size: 27, hero: { 2: 36, 3: 36 } }, [1]); plate(k, 4, 5, { y: 440, size: 29, hero: { 5: 36 } }); fadeOut(c.L, T1(k) - 0.3, 0.1); fadeOut(b.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}
// ===== 4 · Black hair must be inked by hand, every shot =====
{
  const k = 4; tg(k); const f = full('mbw', T0(k) - 0.25, T1(k) + 0.3, { x: 0.54, y: 0.2, z: 1.15, cx: 180, cy: 300, shade: 0.3 }, [{ x: 0.5, y: 0.5 }]); fade(f.L, T0(k) - 0.25, 0.35);
  const m = f.marks[0].n; m.style.width = '100%'; m.style.height = '100%'; const t = W(k, 3).s - 0.1, d = Math.max(1.6, W(k, 8).s - t); inkOver(m, 'inset:0', t, d); camTo(f, T0(k), { z: 1.0 }, T1(k) - T0(k), 'power1.inOut');
  for (let i = 0; i < 7; i++) cue(t + i * d / 7, 'tick', 0.3);
  plate(k, 0, 3, { y: 424, size: 25, hero: { 3: 34 }, out: W(k, 4).s - 0.3 }); plate(k, 4, 8, { y: 424, size: 26, hero: { 6: 36 } }, [2]); cut(f, T1(k) - 0.1);
}
// ===== 5 · Only one assistant =====
{
  const k = 5, g = G(k); tg(k);
  const p = pic('tori', 190, 220, 140, g); enter(p, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const man = svgBox('<circle cx="60" cy="42" r="30" fill="#2EE86B"/><path d="M8 150Q8 84 60 84T112 150Z" fill="#2EE86B"/><path d="M44 44Q60 58 76 44" stroke="#06140C" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="50" cy="36" r="3.5" fill="#06140C"/><circle cx="70" cy="36" r="3.5" fill="#06140C"/>', 38, 236, 120, 150, g, '0 0 120 150');
  enter(man, W(k, 2).s - 0.1, { y: 60, opacity: 0, scale: 0.6 }, 0.5, 'back.out(1.7)'); cue(W(k, 2).s, 'pop', 0.4); tl.to(man, { rotation: 4, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' }, W(k, 3).s);
  say(k, 0, 0, { y: 124, size: 32 }); say(k, 1, 4, { y: 436, size: 29, hero: { 3: 44 } }); cue(W(k, 3).s, 'impact', 0.4); end(k, g, 'flash');
}
// ===== 6 · All his time goes into this hair =====
{
  const k = 6, g = G(k); tg(k); const n = 6;
  for (let i = 0; i < n; i++) { const c = i % 3, r = Math.floor(i / 3), x = 246 - c * 108, y = 222 + r * 98, p = pic('blank', x, y, 96, g, { h: 88 }), q = pic('inked', x, y, 96, g, { h: 88 }); const t0 = T0(k) + 0.05 + i * 0.07, t = W(k, 2).s - 0.1 + i * (W(k, 6).s - W(k, 2).s) / n; enter(p, t0, { scale: 0.6, opacity: 0 }, 0.4); tl.fromTo(q, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.4, ease: 'power2.inOut', immediateRender: true }, t); cue(t + 0.1, 'tick', 0.35); }
  say(k, 0, 4, { y: 118, size: 25, hero: { 3: 31, 4: 31 } }); say(k, 5, 6, { y: 432, size: 31, hero: { 6: 40 } }); end(k, g, 'whip');
}
// ===== 7 · 1991: Frieza kills Krillin =====
{
  const k = 7, g = G(k); tg(k);
  const n = big('1991', 210, W(k, 1).s, 84, g, { out: W(k, 6).s - 0.35 }); count(n, 1984, 1991, W(k, 1).s, 1.4);
  const p = pic('frieza', 60, 206, 240, g); enter(p, W(k, 6).s - 0.12, { scale: 1.5, opacity: 0 }, 0.45); cue(W(k, 6).s, 'impact', 0.45);
  const q = pic('krillin', 40, 218, 280, g); enter(q, W(k, 7).s - 0.05, { scale: 1.4, opacity: 0, rotation: 5 }, 0.4); fadeOut(p, W(k, 7).s, 0.2); const r = div('inset:0;background:radial-gradient(circle at 50% 46%,rgba(255,40,40,0) 40%,rgba(255,30,30,0.5))', g); fade(r, W(k, 7).s, 0.3); cue(W(k, 8).s, 'impact', 0.5);
  say(k, 0, 5, { y: 124, size: 23, out: W(k, 6).s - 0.35 }); say(k, 6, 8, { y: 432, size: 30, hero: { 7: 38, 8: 38 } }); end(k, g, 'flash', RED);
}
// ===== 8 · Goku explodes — and the change has to show =====
{
  const k = 8; tg(k); const f = shot('red', k, { x: 0.5, y: 0.5, z: 1.35, shade: 0.35 }, null); camTo(f, T0(k), { z: 1.0 }, 1.6, 'power2.out'); camTo(f, T0(k) + 1.6, { z: 1.15 }, T1(k) - T0(k) - 1.6, 'none');
  tl.to(f.L, { x: 4, duration: 0.05, yoyo: true, repeat: 15 }, W(k, 1).s); cue(W(k, 1).s, 'impact', 0.55);
  plate(k, 0, 3, { y: 124, size: 28, hero: { 1: 36 } }, [1]); plate(k, 4, 7, { y: 432, size: 26, hero: { 7: 34 } }, [1]); cut(f, T1(k) - 0.1);
}
// ===== 9 · The smartest move: leave the hair empty =====
{
  const k = 9; tg(k); const f = full('mbw', T0(k) - 0.25, T1(k) + 0.3, { x: 0.54, y: 0.2, z: 1.0, cx: 180, cy: 300, shade: 0.3 }, [{ x: 0.5, y: 0.5 }]); fade(f.L, T0(k) - 0.25, 0.35);
  const m = f.marks[0].n; m.style.width = '100%'; m.style.height = '100%'; const n = inkOver(m, 'inset:0', null), t = W(k, 5).s - 0.1; camTo(f, T0(k), { z: 1.18 }, t - T0(k), 'power1.inOut'); camTo(f, t, { z: 1.05 }, 1, 'power2.out');
  tl.fromTo(n, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 62% 0%)', duration: 0.55, ease: 'power3.inOut', immediateRender: false }, t); tl.to(n, { opacity: 0, duration: 0.35 }, t + 0.3); flash(t + 0.05, '#FFFFFF'); cue(t + 0.1, 'whoosh', 0.5); cue(W(k, 7).s, 'shimmer', 0.4);
  plate(k, 0, 2, { y: 424, size: 28, hero: { 1: 36 }, out: W(k, 3).s - 0.3 }); plate(k, 3, 7, { y: 424, size: 27, hero: { 5: 38 } }, [2]); cut(f, T1(k) - 0.1);
}
// ===== 10 · The assistant rests; the change reads at a glance =====
{
  const k = 10, g = G(k); tg(k);
  const a = pic('inked', 190, 216, 146, g), b = pic('blank', 24, 216, 146, g); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, W(k, 2).s - 0.1, { x: -60, opacity: 0 }, 0.5); cue(W(k, 2).s, 'pop', 0.4);
  const sv = marks(g); path(sv, 'M188 286 L172 286', W(k, 2).s, 0.25, { width: 4 }); tl.to(b, { scale: 1.1, duration: 0.4, ease: 'back.out(2)' }, W(k, 4).s); tl.to(a, { opacity: 0.45, duration: 0.4 }, W(k, 4).s);
  tag('قبل', 0, 356, T0(k) + 0.3, g, { css: 'left:244px' }); tag('بعد', 0, 364, W(k, 2).s + 0.1, g, { css: 'left:78px' });
  say(k, 0, 1, { y: 124, size: 32, hero: { 1: 40 } }); say(k, 2, 5, { y: 432, size: 28, hero: { 4: 34 } }); end(k, g, 'whip');
}
// ===== 11 · In colour, the white became gold =====
{
  const k = 11; tg(k); const P = { x: 0.54, y: 0.2, z: 1.1, cx: 180, cy: 300, shade: 0.35 }, b = full('mbw', T0(k) - 0.25, T1(k) + 0.3, P), c = full('mcol', T0(k) - 0.2, T1(k) + 0.3, P); fade(b.L, T0(k) - 0.25, 0.35); [b, c].forEach(f => camTo(f, T0(k), { z: 1.25 }, T1(k) - T0(k), 'power1.inOut'));
  const t = W(k, 5).s - 0.25; tl.fromTo(c.L, { clipPath: 'circle(0% at 200px 230px)' }, { clipPath: 'circle(120% at 200px 230px)', duration: 0.9, ease: 'power2.inOut', immediateRender: true }, t); flash(t + 0.2, YEL); cue(W(k, 6).s, 'impact', 0.5);
  plate(k, 0, 3, { y: 432, size: 27, hero: { 2: 32 }, out: W(k, 4).s - 0.3 }); plate(k, 4, 6, { y: 432, size: 29, hero: { 6: 42 } }, [1]); fadeOut(b.L, T1(k) - 0.3, 0.1); cut(c, T1(k) - 0.1);
}
// ===== 12 · The glare came from Bruce Lee =====
{
  const k = 12, g = G(k); tg(k);
  const a = pic('gface', 190, 218, 146, g, { h: 156 }), b = pic('lee', 24, 218, 146, g, { h: 156 }); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, W(k, 5).s - 0.12, { x: -60, opacity: 0, rotationY: 50 }, 0.55); cue(W(k, 5).s, 'impact', 0.45);
  say(k, 0, 2, { y: 124, size: 31, hero: { 1: 38 } }); say(k, 3, 6, { y: 428, size: 28, hero: { 5: 40, 6: 40 } }); end(k, g, 'flash');
}
// ===== 13 · PAYOFF =====
{
  const k = 13; tg(k); const f = shot('back', k, { x: 0.5, y: 0.5, z: 1.3, shade: 0.5 }, { z: 1.0 }); cue(T0(k), 'riser', 0.3);
  plate(k, 0, 3, { y: 124, size: 27, hero: { 1: 34, 2: 34 } }, [1]); plate(k, 4, 8, { y: 428, size: 27, hero: { 7: 36, 8: 36 } }, [2]); cue(W(k, 7).s, 'impact', 0.5); cut(f, T1(k) - 0.1);
}
// ===== 14 · Black or blond? =====
{
  const k = 14, g = G(k); tg(k); const a = pic('mcolb', 194, 216, 140, g, { h: 186, pos: '50% 0%' }), b = pic('mcol', 26, 216, 140, g, { h: 186, pos: '50% 0%' }); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  word('الأسود', 0, 430, 30, W(k, 4).s, { kash: false, hero: false, css: 'left:194px;width:140px;text-align:center', from: 1.4 }); word('الأشقر', 0, 430, 30, W(k, 6).s, { kash: false, hero: false, css: 'left:26px;width:140px;text-align:center;color:#FFD84A', from: 1.4 });
  tl.to(a, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1 }, W(k, 4).s); tl.to(b, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1 }, W(k, 6).s); cue(W(k, 4).s, 'pop', 0.35); cue(W(k, 6).s, 'pop', 0.35);
  say(k, 0, 6, { y: 122, size: 25 }); lastOut(k, g);
}
endCard();
