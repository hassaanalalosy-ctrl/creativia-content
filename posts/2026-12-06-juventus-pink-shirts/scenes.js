// Why Juventus plays in black and white: 1897 Turin students, pink shirts with a little black tie, the pink faded in the wash,
// English player Tom Gordon Savage got new shirts from Nottingham in Notts County's stripes, the Bianconeri nickname,
// Notts County invited to open Juventus Stadium (8 Sept 2011, 1-1), pink still returns as a second kit. Engine 6, Dec 1 2026.
// Safe zones: nothing above y 124 but the brand row; text right edge <= 300 below y 320; text tops <= 486.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const ringMark = (x, y, w, h) => ({ x, y, html: '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" style="overflow:visible"></svg>' });
const ringIn = (f, i, rx, ry, t, o) => { const s = f.marks[i].n.querySelector('svg'), w = +s.getAttribute('width'), h = +s.getAttribute('height'); return scribble(s, w / 2, h / 2, rx, ry, t, Object.assign({ width: 3 }, o || {})); };
const sayN = (k, a, b, o) => { const d = say(k, a, b, o); d.style.whiteSpace = 'nowrap'; return d; };
const PINK = '#FF9EC4', FADE1 = '#EFC9D6', FADE2 = '#E4DADD', RED = '#FF5A5F';
const pinkHero = d => { d.querySelectorAll('.wd.hero .wi').forEach(w => { w.style.color = PINK; w.style.textShadow = '0 0 22px rgba(255,158,196,0.35),0 2px 14px rgba(0,0,0,0.5)'; }); return d; };

// a drawn football shirt (1900s cut): fill colour, optional black stripes (hidden until drawn) and a small black bow tie
const SHIRT = 'M70 10 L40 20 L5 55 L30 85 L45 72 L45 210 L155 210 L155 72 L170 85 L195 55 L160 20 L130 10 C122 30 78 30 70 10 Z';
let _sid = 0;
function shirt(x, y, w, parent, o) {
  o = o || {}; const id = 'sh' + (_sid++), h = Math.round(w * 1.1);
  let st = ''; for (let i = 0; i < 8; i++) st += '<rect class="st" x="' + (12.5 + i * 25) + '" y="0" width="12.5" height="220" fill="#0E1210" style="transform-box:fill-box;transform-origin:50% 0%;transform:scaleY(' + (o.striped ? 1 : 0) + ')"/>';
  const tie = '<g class="tie" ' + (o.tie ? '' : 'transform="translate(100 38) scale(0) translate(-100 -38)"') + '><path d="M100 38 L80 27 L80 49 Z M100 38 L120 27 L120 49 Z" fill="#0E1210"/><circle cx="100" cy="38" r="5" fill="#0E1210"/></g>';
  const n = el('div', 'card', '<svg width="' + w + '" height="' + h + '" viewBox="0 0 200 220" style="overflow:visible;filter:drop-shadow(0 18px 30px rgba(0,0,0,0.5))"><defs><clipPath id="' + id + '"><path d="' + SHIRT + '"/></clipPath></defs><g clip-path="url(#' + id + ')"><rect class="fill" x="0" y="0" width="200" height="220" fill="' + (o.fill || '#F4F4F2') + '"/>' + st + '</g><path d="' + SHIRT + '" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="3" stroke-linejoin="round"/>' + tie + '</svg>', 'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent || world);
  n.fill = n.querySelector('.fill'); n.st = [...n.querySelectorAll('.st')]; n.tie = n.querySelector('.tie'); n.W = w; n.H = h; return n;
}
const stripesIn = (s, t) => s.st.slice().reverse().forEach((r, j) => tl.fromTo(r, { scaleY: 0 }, { scaleY: 1, duration: 0.4, ease: 'expo.out', immediateRender: true }, t + j * 0.06));   // right → left
const tint = (s, c, t, d) => tl.to(s.fill, { attr: { fill: c }, duration: d || 0.5, ease: 'power2.inOut' }, t);

// ================= 0 · HOOK — Juventus used to wear PINK =================
{
  const k = 0;
  textGroup(k, 0.0);
  const f = full('pink', 0, T1(k) + 0.25, { x: 0.47, y: 0.36, z: 1.45, cx: 180, cy: 320, shade: 0.45 });
  camTo(f, 0, { z: 1.55 }, W(k, 7).s - 0.3, 'none');
  camTo(f, W(k, 7).s - 0.25, { x: 0.5, y: 0.5, z: 1.0, cy: 300 }, 1.0, 'expo.inOut'); cue(W(k, 7).s - 0.2, 'whoosh', 0.4);
  sayN(k, 0, 2, { y: 136, size: 28, bg: true, hero: { 2: 38 }, out: W(k, 7).s - 0.3 });
  pinkHero(sayN(k, 3, 6, { y: 200, size: 24, bg: true, hero: { 6: 34 }, out: W(k, 7).s - 0.3 }));
  say(k, 7, 9, { y: 420, size: 26, bg: true, hero: { 8: 32, 9: 32 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 1 · 1897 — school students in Turin found the club =================
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  textGroup(k);
  ghost('TORINO', -20, 160, 110, T0(k), T1(k) - 0.3, g);
  const yr = word('1897', 0, 150, 76, W(k, 1).s - 0.05, { ltr: true, css: 'left:0;right:0;text-align:center' });
  count(yr, 1850, 1897, W(k, 1).s - 0.05, 1.3, v => String(Math.round(v)));
  // a classical school front draws itself (columns right → left)
  path(sv, 'M105 300 H255 L180 262 Z', W(k, 5).s - 0.15, 0.45, { width: 2.6 });
  [240, 210, 180, 150, 120].forEach((x, j) => path(sv, 'M' + x + ' 306 V352', W(k, 5).s + 0.1 + j * 0.07, 0.25, { width: 2.6 }));
  path(sv, 'M100 358 H260', W(k, 6).s, 0.3, { width: 2.6 });
  tag("Liceo Massimo D'Azeglio · Torino", 0, 372, W(k, 7).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  say(k, 5, 9, { y: 414, size: 24, hero: { 9: 32 } });
  cue(W(k, 9).s, 'pop', 0.3);
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 2-3 · PINK SHIRTS + a little black tie → the pink fades with every wash =================
{
  const g = group(T0(2) - 0.15, T1(3) + 0.1), sv = svgLayer(g);
  const s = shirt(97, 202, 166, g);
  enter(s, T0(2) - 0.1, { x: 120, opacity: 0, rotation: 8 }, 0.6); cue(T0(2), 'whoosh', 0.35);
  tint(s, PINK, W(2, 2).s - 0.1, 0.5); cue(W(2, 2).s, 'shimmer', 0.3);
  tl.fromTo(s.tie, { scale: 0, svgOrigin: '100 38' }, { scale: 1, svgOrigin: '100 38', duration: 0.5, ease: 'back.out(2.2)', immediateRender: true }, W(2, 4).s - 0.05); cue(W(2, 4).s, 'pop', 0.35);
  // 3: the wash — arrows spin around the shirt, the shirt rocks, the pink drains in two steps
  path(sv, 'M302 294 A122 94 0 0 0 58 294 M70 284 L58 296 L48 282', W(3, 2).s - 0.1, 0.6, { width: 2.6 });
  path(sv, 'M58 300 A122 84 0 0 0 302 300 M290 290 L302 302 L312 288', W(3, 2).s + 0.25, 0.6, { width: 2.6 });
  tl.fromTo(s, { rotation: 0 }, { rotation: 6, duration: 0.22, yoyo: true, repeat: 7, ease: 'sine.inOut', immediateRender: false, transformOrigin: '50% 50%' }, W(3, 3).s);
  tint(s, FADE1, W(3, 4).s - 0.05, 0.6); tint(s, FADE2, W(3, 7).s - 0.05, 0.6);
  cue(W(3, 4).s, 'whoosh-soft', 0.3); cue(W(3, 7).s, 'impact', 0.3);
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(3) - 0.15);
}
{ const k = 2; textGroup(k); pinkHero(say(k, 0, 2, { y: 128, size: 26, hero: { 2: 34 } })); say(k, 3, 6, { y: 414, size: 24, hero: { 4: 30 } }); }
{ const k = 3; textGroup(k); say(k, 0, 1, { y: 128, size: 28, hero: { 1: 34 } }); say(k, 2, 7, { y: 414, size: 23, hero: { 4: 30 } }); whip(T1(k) - 0.1); }

// ================= 4 · YEARS LATER — the shirts are embarrassingly washed out (1900 photo) =================
{
  const k = 4;
  textGroup(k);
  const f = full('pink1900', T0(k) - 0.2, T1(k) + 0.3, { x: 0.62, y: 0.5, z: 1.0, cx: 180, cy: 300, shade: 0.5 });
  clipIn(f, T0(k) - 0.2, [97, 202, 166, 183, 24], 0.7);
  camTo(f, T0(k) + 0.4, { x: 0.4 }, SC[k].dur - 0.4, 'sine.inOut');
  say(k, 0, 4, { y: 136, size: 24, bg: true, hero: { 4: 30 } });
  say(k, 5, 7, { y: 424, size: 26, bg: true, hero: { 7: 32 } });
  tag('Juventus · 1900', 24, 388, W(k, 3).s, TX, { ltr: true });
  fadeOut(f.L, T1(k) - 0.1, 0.3); flash(T1(k) - 0.1);
}

// ================= 5 · They asked an English player: Tom Savage =================
{
  const k = 5, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  textGroup(k);
  ghost('SAVAGE', -40, 200, 120, T0(k), T1(k) - 0.3, g);
  path(sv, 'M154 262 A26 26 0 1 1 206 262 A26 26 0 1 1 154 262', W(k, 1).s - 0.1, 0.5, { width: 3 });
  path(sv, 'M126 362 C126 316 150 296 180 296 C210 296 234 316 234 362', W(k, 1).s + 0.15, 0.5, { width: 3 });
  path(sv, 'M262 244 h34 v22 h-34 z', W(k, 2).s - 0.05, 0.4, { width: 2.2, color: '#FFFFFF' }); path(sv, 'M279 244 v22 M262 255 h34', W(k, 2).s + 0.2, 0.3, { width: 3.4, color: RED });   // an English flag, drawn
  tag('Tom Gordon Savage', 0, 376, W(k, 5).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  say(k, 0, 3, { y: 128, size: 24, hero: { 2: 30 } });
  say(k, 4, 6, { y: 418, size: 28, hero: { 5: 36, 6: 36 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15);
}

// ================= 6 · From Nottingham — he got new shirts from there =================
{
  const k = 6;
  textGroup(k);
  const f = full('nottingham', T0(k) - 0.3, T1(k) + 0.3, { x: 0.5, y: 0.42, z: 1.0, cx: 180, cy: 300, shade: 0.5 });
  iris(f, T0(k) - 0.3, 180, 300, 0.7); whip(T0(k) - 0.3);
  camTo(f, T0(k) + 0.4, { z: 1.14 }, SC[k].dur - 0.4, 'none');
  say(k, 0, 3, { y: 136, size: 26, bg: true, hero: { 3: 32 } });
  tag('Nottingham · England', 24, 392, W(k, 3).s, TX, { ltr: true });
  say(k, 4, 8, { y: 430, size: 24, bg: true, hero: { 5: 30 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); flash(T1(k) - 0.1);
}

// ================= 7 · The shirts arrive: striped, black and white =================
{
  const k = 7, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  textGroup(k);
  const s = shirt(100, 196, 160, g);
  enter(s, T0(k) + 0.05, { x: 140, opacity: 0, rotation: 10, scale: 0.8 }, 0.7); cue(T0(k) + 0.1, 'whoosh', 0.35);
  stripesIn(s, W(k, 2).s - 0.1); cue(W(k, 2).s, 'tick', 0.3);
  bracket(sv, 84, 186, 192, 196, W(k, 3).s - 0.05, { len: 16, width: 2.4 });
  say(k, 0, 1, { y: 124, size: 26, hero: { 1: 30 } });
  say(k, 2, 4, { y: 410, size: 30, hero: { 3: 36, 4: 36 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 8 · Same colours as his city's club: Notts County (1894) =================
{
  const k = 8, g = group(T0(k) - 0.1, T1(k) + 0.1);
  textGroup(k);
  const p = pic('notts', 20, 150, 320, g);
  enter(p, T0(k) + 0.05, { x: 90, opacity: 0, rotationY: -20 }, 0.6); sweep(p, W(k, 1).s);
  tl.to(p, { scale: 1.04, duration: SC[k].dur, ease: 'none' }, T0(k) + 0.6);
  tag('Notts County · 1894', 20, 364, W(k, 4).s, TX, { ltr: true });
  say(k, 0, 5, { y: 406, size: 24, hero: { 4: 30, 5: 30 } });
  cue(W(k, 4).s, 'pop', 0.3);
  tl.to(g, { opacity: 0, duration: 0.25 }, T1(k) - 0.05);
}

// ================= 9 · Juventus loved it (1903 photo, match-cut from the Notts County frame) =================
{
  const k = 9;
  textGroup(k);
  const f = full('s1903', T0(k) - 0.25, T1(k) + 0.3, { x: 0.6, y: 0.5, z: 1.0, cx: 180, cy: 300, shade: 0.5 });
  clipIn(f, T0(k) - 0.25, [20, 150, 320, 186, 12], 0.7);
  camTo(f, T0(k) + 0.4, { x: 0.42, z: 1.08 }, SC[k].dur - 0.4, 'sine.inOut');
  say(k, 0, 2, { y: 136, size: 26, bg: true, hero: { 0: 32 } });
  tag('Juventus · 1903', 24, 384, W(k, 1).s, TX, { ltr: true });
  pinkHero(say(k, 3, 6, { y: 424, size: 24, bg: true, hero: { 5: 30 } }));
  fadeOut(f.L, T1(k) - 0.1, 0.3); flash(T1(k) - 0.1, '#FFFFFF');
}

// ================= 10 · Bianconeri — the white and the black =================
{
  const k = 10, g = group(T0(k) - 0.15, T1(k) + 0.1);
  textGroup(k);
  const bars = el('div', '', '', 'position:absolute;inset:0', g);
  for (let i = 0; i < 9; i++) { const b = el('i', '', '', 'position:absolute;top:0;bottom:0;left:' + (i * 40) + 'px;width:20px;background:#FFFFFF;transform-origin:50% 0%', bars); tl.fromTo(b, { scaleY: 0 }, { scaleY: 1, duration: 0.35, ease: 'expo.out', immediateRender: true }, T0(k) - 0.15 + (8 - i) * 0.03); }
  tl.fromTo(bars, { opacity: 0.85 }, { opacity: 0.06, duration: 0.6, ease: 'power2.out', immediateRender: false }, T0(k) + 0.25);
  const cr = el('div', '', '<img src="' + IMG.crest.src + '" style="width:100%;height:100%;filter:invert(1) drop-shadow(0 0 18px rgba(255,255,255,0.25))">', 'position:absolute;left:146px;top:180px;width:68px;height:108px', g);
  enter(cr, W(k, 1).s - 0.1, { scale: 0.4, opacity: 0, rotation: -10 }, 0.7, 'back.out(1.6)'); cue(W(k, 1).s, 'pop', 0.3);
  say(k, 0, 3, { y: 128, size: 24, hero: { 3: 28 } });
  say(k, 4, 4, { x: 24, w: 276, y: 312, size: 40, align: 'center', hero: { 4: 40 } }); cue(W(k, 4).s, 'shimmer', 0.35);
  say(k, 5, 7, { y: 410, size: 24, hero: { 6: 30, 7: 30 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 11 · 2011 — the new stadium opens, and they invite Notts County =================
{
  const k = 11;
  textGroup(k);
  const f = full('stadium', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.55, z: 1.0, cx: 180, cy: 300, shade: 0.5 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.4, { z: 1.16 }, SC[k].dur - 0.4, 'none');
  say(k, 0, 4, { y: 136, size: 24, bg: true, hero: { 1: 30 } });
  tag('افتتاح الملعب · 8 سبتمبر 2011', 24, 384, W(k, 2).s);
  say(k, 5, 7, { y: 428, size: 26, bg: true, hero: { 6: 32, 7: 32 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); flash(T1(k) - 0.1);
}

// ================= 12 · The match ends 1-1 =================
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1);
  textGroup(k);
  const card = el('div', 'card holder tw', '<div dir="ltr" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 16px;color:#EFF7F1"><b style="font-size:15px;font-weight:800;width:84px;text-align:center">JUVENTUS</b><span style="font-size:44px;font-weight:800;color:#2EE86B;white-space:nowrap"><i class="a" style="font-style:normal">0</i> – <i class="b" style="font-style:normal">0</i></span><b style="font-size:15px;font-weight:800;width:84px;text-align:center">NOTTS<br>COUNTY</b></div>', 'left:24px;top:214px;width:312px;height:112px', g);
  enter(card, T0(k) + 0.05, { x: 80, opacity: 0, rotationY: -25 }, 0.6);
  tl.set(card.querySelector('.a'), { textContent: '1' }, W(k, 3).s); tl.set(card.querySelector('.b'), { textContent: '1' }, W(k, 3).s);
  cue(W(k, 3).s, 'pop', 0.4); cue(W(k, 4).s, 'pop', 0.4);
  tl.fromTo(card, { scale: 1 }, { scale: 1.05, duration: 0.15, yoyo: true, repeat: 1, immediateRender: false }, W(k, 4).s);
  say(k, 0, 2, { y: 136, size: 26, hero: { 2: 32 } });
  say(k, 3, 4, { y: 404, size: 30, hero: { 3: 36, 4: 36 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 13 · And pink still comes back, as a second kit =================
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1);
  textGroup(k);
  const a = shirt(40, 222, 118, g, { striped: true });
  enter(a, T0(k) + 0.05, { x: -60, opacity: 0 }, 0.6);
  const b = shirt(196, 206, 130, g, { fill: PINK });
  enter(b, W(k, 1).s - 0.1, { x: 90, opacity: 0, rotation: 10, scale: 0.8 }, 0.7, 'back.out(1.4)'); cue(W(k, 1).s, 'shimmer', 0.35);
  tl.fromTo(b, { y: 0 }, { y: -6, duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, W(k, 2).s + 0.3);
  say(k, 0, 0, { y: 128, size: 28 });
  pinkHero(say(k, 1, 7, { y: 404, size: 24, hero: { 1: 30 } }));
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 14 · THE LESSON — Italy's most famous striped shirt came from a bad wash =================
{
  const k = 14, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  textGroup(k);
  const a = shirt(34, 224, 124, g, { striped: true });
  enter(a, T0(k) + 0.05, { x: -60, opacity: 0, rotationY: 20 }, 0.6);
  const b = shirt(202, 224, 124, g, { fill: FADE2, tie: true });
  enter(b, W(k, 5).s - 0.1, { x: 60, opacity: 0, rotationY: -20 }, 0.6);
  path(sv, 'M196 294 H166 M174 286 L166 294 L174 302', W(k, 6).s - 0.05, 0.35, { width: 2.8 });
  say(k, 0, 4, { y: 124, size: 24, hero: { 3: 30 } });
  say(k, 5, 7, { y: 404, size: 26, hero: { 6: 32, 7: 32 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15);
}

// ================= 15 · YOUR CALL — pink or black and white? =================
{
  const k = 15, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  textGroup(k);
  const p = shirt(196, 214, 128, g, { fill: PINK, tie: true });
  enter(p, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const s = shirt(36, 214, 128, g, { striped: true });
  enter(s, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  scribble(sv, 260, 290, 74, 86, W(k, 1).s, { color: PINK, width: 3 });
  scribble(sv, 100, 290, 74, 86, W(k, 3).s, { width: 3 });
  const d = sayN(k, 0, 4, { y: 128, size: 22, hero: { 1: 28 } }); pinkHero(d);
  tl.to(TX, { opacity: 0, filter: 'blur(6px)', duration: 0.35, ease: 'power2.in' }, T1(k) - 0.4);
  tl.to(g, { opacity: 0, duration: 0.35 }, T1(k) - 0.35);
}

// ================= 16 · END CARD =================
{
  const k = 16, g = group(T0(k) - 0.05, null);
  const b = el('div', 'endb', '<div class="ks">' + D.kreti.wave.replace(/width="\d+" height="\d+"/, 'width="170" height="170"') + '</div><div class="p">تابع كريتيفيا</div><div class="h2" dir="ltr">@creativia.mag</div><div class="n">كل يوم شي مبدع، الساعة 9 بالليل</div>', '', g);
  enter(b.querySelector('.ks'), T0(k), { scale: 0.2, opacity: 0, rotation: -12 }, 0.9, 'elastic.out(1,0.55)');
  tl.fromTo(b.querySelector('.ks'), { y: 0 }, { y: -5, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, T0(k) + 0.9);
  enter(b.querySelector('.p'), T0(k) + 0.4, { scaleX: 0.2, opacity: 0 }, 0.6); cue(T0(k) + 0.45, 'shimmer', 0.4);
  enter(b.querySelector('.h2'), T0(k) + 0.7, { y: 10, opacity: 0 }, 0.5);
  enter(b.querySelector('.n'), T0(k) + 1.0, { y: 10, opacity: 0 }, 0.5);
}
