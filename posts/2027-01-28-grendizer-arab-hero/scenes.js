const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = SC.length - 2;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const RED = '#FF5A5A', YEL = '#FFD84A';
const div = (css, parent, html) => el('div', '', html || '', 'position:absolute;' + css, parent);
const holder = p => el('div', 'holder', '', 'position:absolute;inset:0', p || TX);
const big = (text, y, t, size, parent, o) => { o = o || {}; const n = el('div', 'solo' + (o.plain ? '' : ' hero'), '<span class="wi" dir="ltr">' + esc(text) + '</span>', 'left:0;right:0;text-align:center;top:' + y + 'px;font-size:' + (size || 58) + 'px;' + (o.css || ''), parent || TX); tl.fromTo(n, { scale: 1.6, opacity: 0, filter: 'blur(12px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'back.out(1.5)', immediateRender: true }, t); if (o.out != null) out(n, o.out); return n; };
const pill = n => { const s = (n.querySelector('.wi') || n).style; s.display = 'inline-block'; s.background = 'rgba(6,16,11,0.86)'; s.borderRadius = '18px'; s.padding = '0 18px'; s.lineHeight = '1.25'; return n; };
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
// Why Grendizer is a bigger star with Arabs than at home. Engine 6, extra reel.
// an old TV (tv photo) that plays an image on its screen
function tele(x, y, w, parent, name, o) {
  o = o || {}; const im = IMG.tv, h = w * im.h / im.w, n = div('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:14px;overflow:hidden;box-shadow:0 24px 50px rgba(0,0,0,0.6)', parent, '<img src="' + im.src + '" style="width:100%;height:100%;display:block;filter:brightness(' + (o.dim || 0.75) + ')">');
  n.scr = div('left:32.6%;top:23.6%;width:29.4%;height:31.5%;border-radius:9% / 11%;overflow:hidden;background:#0B1410;box-shadow:0 0 30px rgba(155,255,194,0.35)', n, '<img src="' + IMG[name].src + '" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:' + (o.pos || '50% 30%') + '"><div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,0.22) 0 1px,transparent 1px 3px)"></div>');
  return n;
}
const CEDAR = '#2EE86B';
// ===== 0 · HOOK =====
{
  const k = 0; tg(k, 0.0); const f = full('hero', 0, T1(k) + 0.3, { x: 0.5, y: 0.3, z: 1.5, cx: 180, cy: 250, shade: 0.45 }); camTo(f, 0, { x: 0.52, y: 0.4, z: 1.0 }, T1(k), 'power2.out'); cue(0.05, 'impact', 0.4);
  plate(k, 0, 3, { y: 124, size: 30, hero: { 2: 40 } }, [1]); plate(k, 4, 7, { y: 428, size: 28, hero: { 4: 34, 7: 38 } }, [1]); cue(W(k, 7).s, 'impact', 0.45); cut(f, T1(k) - 0.1);
}
// ===== 1 · In Japan it was part three; the star was Mazinger =====
{
  const k = 1, g = G(k); tg(k);
  const a = pic('mz', 196, 232, 134, g, { h: 180, pos: '50% 0%' }), b = pic('grman', 28, 232, 134, g, { h: 180, pos: '50% 0%' }); b.style.background = 'linear-gradient(180deg,#1B3A66,#0B1A33)'; enter(b, T0(k) + 0.05, { x: -60, opacity: 0 }, 0.5); enter(a, W(k, 7).s - 0.15, { x: 60, opacity: 0, scale: 1.2 }, 0.5); cue(W(k, 8).s, 'impact', 0.4); tl.to(b, { scale: 0.86, opacity: 0.6, duration: 0.4 }, W(k, 7).s); tl.to(a, { scale: 1.06, duration: 0.4, ease: 'back.out(2)' }, W(k, 8).s);
  const n = div('left:28px;top:250px;width:134px;text-align:center;font-weight:800;font-size:92px;color:#FFD84A;text-shadow:0 4px 20px #000', g, '3'); enter(n, W(k, 3).s - 0.1, { scale: 2, opacity: 0 }, 0.45); cue(W(k, 3).s, 'pop', 0.35); fadeOut(n, W(k, 7).s - 0.2, 0.2);
  say(k, 0, 4, { y: 120, size: 26, hero: { 3: 31 } }); say(k, 5, 8, { y: 436, size: 27, hero: { 8: 38 } }); end(k, g, 'whip');
}
// ===== 2 · 1979: Grendizer lands in Beirut =====
{
  const k = 2; tg(k); const f = shot('beirut', k, { x: 0.6, y: 0.5, z: 1.0, shade: 0.65 }, { x: 0.35, z: 1.2 }); const H = holder(), n = big('1979', 226, W(k, 1).s, 74, H, { out: W(k, 6).s - 0.35 }); count(n, 1960, 1979, W(k, 1).s, 1.4);
  const g = GT(k), p = flatPic('grman', 118, 178, 120, g); enter(p, W(k, 6).s - 0.2, { y: -260, scale: 0.4, opacity: 0 }, 0.7, 'power3.in'); cue(W(k, 6).s + 0.4, 'impact', 0.55); tl.to(f.L, { y: 6, duration: 0.06, yoyo: true, repeat: 5 }, W(k, 6).s + 0.5);
  plate(k, 6, 8, { y: 430, size: 28, hero: { 7: 34, 8: 34 } }); cut(f, T1(k) - 0.1);
}
// ===== 3 · Beirut is in the middle of a civil war =====
{
  const k = 3; tg(k); const f = shot('beirut2', k, { x: 0.3, y: 0.5, z: 1.0, shade: 1 }, { x: 0.6, z: 1.25 }, { how: 'fade' }); const H = holder(); const bp = pic('beirut2', 20, 206, 320, H); enter(bp, T0(k), { scale: 1.25, opacity: 0 }, 0.8); tl.to(bp, { scale: 1.06, duration: T1(k) - T0(k) - 0.8, ease: 'none' }, T0(k) + 0.8); tag('بيروت · صورة أرشيفية', 32, 374, T0(k) + 0.6, H); cue(W(k, 3).s, 'tension', 0.3);
  plate(k, 0, 1, { y: 124, size: 28 }); plate(k, 2, 4, { y: 428, size: 30, hero: { 3: 40 } }); cut(f, T1(k) - 0.1);
}
// ===== 4 · In the middle of it, Lebanese actors dub it into Arabic =====
{
  const k = 4, g = G(k); tg(k);
  const mic = svgBox('<rect x="34" y="0" width="52" height="92" rx="26" fill="#C9D3D8"/><path d="M34 26H86M34 44H86M34 62H86" stroke="#7F8E95" stroke-width="4"/><path d="M16 58Q16 112 60 112T104 58" fill="none" stroke="#9BFFC2" stroke-width="7" stroke-linecap="round"/><path d="M60 112V150M34 152H86" stroke="#9BFFC2" stroke-width="7" stroke-linecap="round"/>', 210, 220, 120, 156, g, '0 0 120 156'); enter(mic, T0(k) + 0.05, { y: 60, opacity: 0 }, 0.5);
  const p = pic('duke', 28, 238, 164, g); enter(p, W(k, 2).s - 0.15, { x: -70, opacity: 0 }, 0.5); cue(W(k, 2).s, 'pop', 0.35);
  for (let i = 0; i < 3; i++) { const c = div('left:' + (256 - 26 * (i + 1) + 14) + 'px;top:' + (266 - 26 * (i + 1)) + 'px;width:' + 52 * (i + 1) + 'px;height:' + 52 * (i + 1) + 'px;border-radius:50%;border:2px solid #2EE86B', g); tl.fromTo(c, { scale: 0.5, opacity: 0 }, { scale: 1.1, opacity: 0.55, duration: 0.5, repeat: 2, yoyo: true, ease: 'sine.inOut', immediateRender: true }, W(k, 4).s + i * 0.12); tl.to(c, { opacity: 0, duration: 0.2 }, T1(k) - 0.5); }
  say(k, 0, 1, { y: 124, size: 32, hero: { 1: 38 } }); say(k, 2, 5, { y: 428, size: 27, hero: { 5: 36 } }); end(k, g, 'flash');
}
// ===== 5 · Jihad Al-Atrash becomes Duke Fleed =====
{
  const k = 5; tg(k); const f = shot('duke', k, { x: 0.68, y: 0.45, z: 1.0, shade: 0.4 }, { x: 0.62, z: 1.12 }); const g = GT(k), bars = []; for (let i = 0; i < 17; i++) { const b = div('left:' + (40 + i * 16.8) + 'px;top:340px;width:8px;height:50px;border-radius:4px;background:#2EE86B;transform-origin:50% 50%', g); fade(b, W(k, 0).s, 0.2); tl.fromTo(b, { scaleY: 0.15 }, { scaleY: 0.35 + ((i * 7) % 9) / 11, duration: 0.18 + (i % 4) * 0.05, yoyo: true, repeat: 15, ease: 'sine.inOut', immediateRender: true }, W(k, 0).s); }
  plate(k, 0, 2, { y: 124, size: 28, hero: { 1: 36, 2: 36 } }); plate(k, 3, 6, { y: 432, size: 26, hero: { 5: 34, 6: 34 } }, []); cut(f, T1(k) - 0.1);
}
// ===== 6 · A prince whose planet was invaded flees to Earth and defends it =====
{
  const k = 6; tg(k); const f = shot('vega', k, { x: 0.5, y: 0.4, z: 1.15, shade: 0.45 }, null); camTo(f, T0(k), { z: 1.0 }, W(k, 4).s - T0(k), 'power1.out'); cue(W(k, 2).s, 'impact', 0.45);
  const t = W(k, 4).s - 0.15, h = full('grfly', t, T1(k) + 0.3, { x: 0.5, y: 0.45, z: 1.0, cx: 180, cy: 300, shade: 0.45 }); clipIn(h, t, [330, 560, 10, 10, 6], 0.6); camTo(h, t, { z: 1.18 }, T1(k) - t, 'power1.out'); cue(t + 0.1, 'whoosh', 0.45); fadeOut(f.L, t + 0.6, 0.1);
  plate(k, 0, 3, { y: 124, size: 27, hero: { 1: 36 }, out: t - 0.1 }, [1]); plate(k, 4, 8, { y: 424, size: 27, hero: { 7: 36 } }, [1]); cue(W(k, 7).s, 'impact', 0.4); cut(h, T1(k) - 0.1);
}
// ===== 7 · A whole generation of Arab kids saw their story in him (the old TV) =====
{
  const k = 7, g = G(k); tg(k); const t = tele(18, 206, 324, g, 'grfly'); enter(t, T0(k) + 0.05, { y: 50, opacity: 0 }, 0.6); tl.fromTo(t.scr, { opacity: 0.2 }, { opacity: 1, duration: 0.12, yoyo: true, repeat: 4, immediateRender: false }, T0(k) + 0.3); tl.to(t, { scale: 1.5, y: 18, transformOrigin: '47% 40%', duration: 1.2, ease: 'power2.inOut' }, W(k, 5).s - 0.2); cue(W(k, 5).s, 'whoosh-soft', 0.35);
  const sh = div('left:0;right:0;top:418px;height:222px;background:linear-gradient(180deg,rgba(4,12,8,0),rgba(4,12,8,0.96) 14%)', TX), s2 = div('left:0;right:0;top:0;height:196px;background:linear-gradient(180deg,rgba(6,24,16,0.96) 82%,rgba(6,24,16,0))', TX);
  say(k, 0, 4, { y: 118, size: 25, hero: { 0: 30, 1: 30 } }); say(k, 5, 7, { y: 440, size: 32, hero: { 6: 42 } }); end(k, g, 'whip'); fade(sh, T0(k), 0.3); fade(s2, T0(k), 0.3);
}
// ===== 8 · Go Nagai: the timing was not planned =====
{
  const k = 8, g = G(k); tg(k); setBG(T0(k) - 0.2, 1, 0.45); setBG(T1(k) - 0.2, 0, 0.3); const p = pic('manga', 114, 210, 132, g); enter(p, T0(k) + 0.05, { y: 60, rotation: -8, opacity: 0 }, 0.6, 'back.out(1.3)'); tl.to(p, { rotation: 3, duration: 2, ease: 'sine.inOut' }, T0(k) + 0.7);
  say(k, 0, 4, { y: 116, size: 24, dark: true, hero: { 1: 30, 2: 30 } }); say(k, 5, 9, { y: 440, size: 26, dark: true, hero: { 9: 36 } }); cue(W(k, 9).s, 'pop', 0.4); tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}
// ===== 9-10 · The statue in Riyadh: 33.7 m, Guinness =====
{
  const g = group(T0(9) - 0.1, T1(10) + 0.1); const sky = div('left:0;right:0;top:0;height:640px;background:linear-gradient(180deg,#0B1A33,#3A1F4A 45%,#B4532A 72%,#1A0E08 73%)', g); fade(sky, T0(9), 0.4);
  let c = ''; [[0, 50, 70], [44, 34, 110], [84, 44, 60], [246, 40, 84], [290, 26, 130], [320, 44, 70]].forEach(([x, w, h]) => { c += '<rect x="' + x + '" y="' + (200 - h) + '" width="' + w + '" height="' + h + '" fill="#120B1A"/>'; for (let i = 0; i < h / 16 - 1; i++) c += '<rect x="' + (x + 6) + '" y="' + (208 - h + i * 16) + '" width="5" height="6" fill="#FFD84A" opacity="' + (i % 3 ? 0.5 : 0.15) + '"/>'; }); const city = svgBox(c, 0, 268, 364, 200, g, '0 0 364 200'); fade(city, T0(9) + 0.1, 0.4);
  const st = flatPic('grman', 112, 206, 137, g); tl.fromTo(st, { y: 300, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', immediateRender: true }, W(9, 5).s - 0.75); cue(W(9, 5).s, 'riser', 0.3); cue(W(9, 7).s, 'impact', 0.5);
  const base = div('left:96px;top:460px;width:168px;height:12px;border-radius:4px;background:#2A1A12', g); fade(base, T0(9) + 0.2);
  const sv = marks(g); path(sv, 'M276 466V212M268 466H284M268 212H284', W(10, 0).s, 0.8, { width: 3 }); const m = div('left:282px;top:318px;white-space:nowrap;font-weight:800;font-size:19px;direction:ltr;color:#9BFFC2;text-shadow:0 2px 8px #000', g, '0 m'); fade(m, W(10, 0).s); count(m, 0, 33.7, W(10, 0).s, 1.4, v => v.toFixed(1) + ' m');
  const md = svgBox('<path d="M20 0L34 40L46 40L60 0Z" fill="#D7263D"/><circle cx="40" cy="62" r="30" fill="#FFD84A" stroke="#B98A1A" stroke-width="4"/><path d="M40 44L45.5 56L58 57.5L48.5 66L51 79L40 72.5L29 79L31.5 66L22 57.5L34.5 56Z" fill="#B98A1A"/>', 26, 226, 72, 90, g, '0 0 80 96'); enter(md, W(10, 4).s - 0.1, { y: -80, opacity: 0, rotation: -20 }, 0.6, 'back.out(1.6)'); cue(W(10, 4).s, 'shimmer', 0.45);
  tg(9); plate(9, 0, 4, { y: 118, size: 23, hero: { 3: 28 } }); plate(9, 5, 7, { y: 488, size: 24, hero: { 7: 32 } }); tg(10); plate(10, 0, 3, { y: 124, size: 27, hero: { 1: 33, 2: 33 } }); plate(10, 4, 5, { y: 488, size: 28, hero: { 5: 36 } }); end(10, g, 'flash');
}
// ===== 11 · Grendizer U: a Saudi company co-produced it =====
{
  const k = 11; tg(k); const f = shot('gu', k, { x: 0.5, y: 0.35, z: 1.25, shade: 0.4 }, { y: 0.45, z: 1.0 }); plate(k, 0, 1, { y: 124, size: 28, hero: { 1: 36 } }); plate(k, 2, 5, { y: 428, size: 27, hero: { 5: 36 } }, [1]); cue(W(k, 5).s, 'impact', 0.4); cut(f, T1(k) - 0.1);
}
// ===== 12 · PAYOFF =====
{
  const k = 12; tg(k); const f = shot('grfly', k, { x: 0.5, y: 0.4, z: 1.25, shade: 0.5 }, { z: 1.0 }); cue(T0(k), 'riser', 0.3); plate(k, 0, 4, { y: 124, size: 28, hero: { 1: 36 } }, [1]); plate(k, 5, 7, { y: 432, size: 28, hero: { 7: 38 } }, []); cue(W(k, 7).s, 'impact', 0.5); cut(f, T1(k) - 0.1);
}
// ===== 13 · Grendizer or Mazinger? =====
{
  const k = 13, g = G(k); tg(k); const a = pic('grman', 194, 206, 140, g, { h: 196, pos: '50% 0%' }), b = pic('mz', 26, 206, 140, g, { h: 196, pos: '50% 0%' }); a.style.background = 'linear-gradient(180deg,#5A1420,#1A0608)'; enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5); [[a, 1], [b, 3]].forEach(([n, i]) => { tl.to(n, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1 }, W(k, i).s); cue(W(k, i).s, 'pop', 0.35); });
  say(k, 0, 0, { y: 124, size: 34 }); word('غرندايزر', 0, 440, 30, W(k, 1).s, { kash: false, hero: false, css: 'left:194px;width:140px;text-align:center;color:#FF6B6B', from: 1.4 }); word('مازنجر', 0, 440, 30, W(k, 3).s, { kash: false, hero: false, css: 'left:26px;width:140px;text-align:center;color:#5B9BFF', from: 1.4 }); lastOut(k, g);
}
endCard();
