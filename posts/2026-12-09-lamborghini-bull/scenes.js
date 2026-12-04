// Why Lamborghini's logo is a bull: Ferruccio Lamborghini built tractors from surplus military machines after WWII
// (Lamborghini Trattori, 1948), bought a Ferrari 250 GT whose clutch kept failing, complained to Enzo Ferrari, who told him
// the problem was him and to keep dealing with tractors; he fixed it with a part from his tractors and founded Automobili
// Lamborghini in 1963 (350 GTV). The charging bull: his zodiac sign (Taurus, b. 28 Apr 1916) and his love of bullfighting;
// model names from the bull world (Miura, Murcielago, Aventador).
// Engine 6, Dec 4 2026. Safe zones: nothing above y 124 but the brand row; text right edge <= 300 below y 320; text tops <= 486.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const sayN = (k, a, b, o) => { const d = say(k, a, b, o); d.style.whiteSpace = 'nowrap'; return d; };
// every beat's text leaves with a short fade before the cut
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < 15) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
// a picture zoomed into one point (badge close-ups inside a card)
const zoomPic = (name, x, y, w, h, fx, fy, z, parent) => { const p = pic(name, x, y, w, parent, { h, fit: 'cover', pos: (fx * 100) + '% ' + (fy * 100) + '%' }); const im = p.querySelector('img'); im.style.transformOrigin = (fx * 100) + '% ' + (fy * 100) + '%'; im.style.transform = 'scale(' + z + ')'; return p; };
const RED = '#FF6B6B';
// badge points (fractions of the photo)
const LB = [0.2675, 0.592];   // Lamborghini bull on the Aventador S nose (aventador2)
const FH = [0.255, 0.643];    // Ferrari prancing horse on the 250 GT California grille (f2502)
const MB = [0.81, 0.565];     // bull badge on the Miura nose (miura1)
// a clutch disc drawn in SVG
const DISC = '<svg width="150" height="150" viewBox="0 0 150 150"><g fill="none" stroke="#9BFFC2" stroke-width="4"><circle cx="75" cy="75" r="68"/><circle cx="75" cy="75" r="44"/><circle cx="75" cy="75" r="16"/></g><g stroke="#9BFFC2" stroke-width="3">' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return '<line x1="' + (75 + 16 * Math.cos(r)) + '" y1="' + (75 + 16 * Math.sin(r)) + '" x2="' + (75 + 44 * Math.cos(r)) + '" y2="' + (75 + 44 * Math.sin(r)) + '"/>'; }).join('') + '</g><g fill="#9BFFC2">' + [20, 110, 200, 290].map(a => { const r = a * Math.PI / 180; return '<circle cx="' + (75 + 56 * Math.cos(r)) + '" cy="' + (75 + 56 * Math.sin(r)) + '" r="5"/>'; }).join('') + '</g></svg>';

// ================= 0 · HOOK — the bull on the nose of an Aventador S =================
{
  const k = 0, sv = svgLayer(group(0, W(k, 4).s, fx));
  tg(k, 0.0);
  const f = full('aventador2', 0, T1(k) + 0.3, { x: LB[0], y: LB[1], z: 3.4, cx: 180, cy: 300, shade: 0.3, free: true });
  camTo(f, 0, { z: 3.6 }, W(k, 4).s - 0.3, 'none');
  scribble(sv, 180, 300, 62, 70, W(k, 3).s - 0.15, { width: 3.5 }); cue(W(k, 3).s, 'pop', 0.35);
  tl.to(sv, { opacity: 0, duration: 0.25 }, W(k, 4).s - 0.3);
  camTo(f, W(k, 4).s - 0.25, { x: 0.5, y: 0.5, z: 1.0, cy: 300, shade: 0.55 }, 1.0, 'expo.inOut'); cue(W(k, 4).s - 0.2, 'whoosh', 0.4);
  sayN(k, 0, 3, { y: 136, size: 24, bg: true, hero: { 2: 30, 3: 34 } });
  say(k, 4, 7, { y: 424, size: 28, bg: true, hero: { 6: 34, 7: 34 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 1 · Ferruccio after the war: tractors from old army machines (Ferruccio, his car and his tractor) =================
{
  const k = 1;
  tg(k);
  const f = full('ferruccio1', T0(k) - 0.25, T1(k) + 0.3, { x: 0.87, y: 0.55, z: 1.6, cx: 180, cy: 330, shade: 0.45 });
  clipIn(f, T0(k) - 0.25, [60, 200, 240, 200, 14], 0.7);
  camTo(f, T0(k) + 0.5, { x: 0.55, y: 0.5, z: 1.25, cy: 360 }, W(k, 3).s - T0(k) - 0.3, 'sine.inOut');
  camTo(f, W(k, 4).s, { x: 0.78, y: 0.55, z: 1.3, cy: 330 }, SC[k].dur - 1.5, 'sine.inOut');
  sayN(k, 0, 1, { y: 132, size: 24, bg: true, hero: { 1: 30 } });
  tag('Ferruccio Lamborghini', 24, 196, W(k, 1).s, TX, { ltr: true, out: W(k, 4).s - 0.2 });
  sayN(k, 2, 5, { y: 392, size: 22, bg: true, hero: {} });
  say(k, 6, 10, { y: 440, size: 21, bg: true, hero: { 6: 27 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); flash(T1(k) - 0.1);
}

// ================= 2 · He got rich and bought a Ferrari (250 GT California) =================
{
  const k = 2, g = group(T0(k) - 0.15, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const p = pic('f2502', 30, 220, 300, g);   // landscape, own ratio
  enter(p, T0(k) - 0.1, { x: 140, opacity: 0, rotationY: -25 }, 0.7); cue(T0(k), 'whoosh', 0.35); sweep(p, W(k, 4).s);
  tl.to(p, { scale: 1.05, duration: SC[k].dur, ease: 'none' }, T0(k) + 0.6);
  // coins pop up on "rich"
  [[290, 186], [60, 190], [180, 182]].forEach(([x, y], j) => { const c = el('i', '', '', 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:22px;height:22px;border-radius:50%;background:#9BFFC2;box-shadow:0 3px 0 #1F6B49', g); enter(c, W(k, 1).s - 0.1 + j * 0.08, { y: 20, opacity: 0, scale: 0.3 }, 0.45, 'back.out(2)'); tl.to(c, { opacity: 0, duration: 0.25 }, W(k, 3).s - 0.2); });
  say(k, 0, 1, { y: 132, size: 28, hero: { 1: 36 } });
  tag('Ferrari 250 GT', 0, 404, W(k, 4).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  say(k, 2, 4, { y: 442, size: 28, hero: { 4: 36 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 3 · But its clutch was weak and kept breaking (a clutch disc that cracks) =================
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const d = el('div', 'card', DISC, 'left:105px;top:240px;width:150px;height:150px', g);
  enter(d, T0(k) + 0.05, { scale: 0.3, opacity: 0 }, 0.6, 'back.out(1.4)'); cue(T0(k) + 0.1, 'whoosh-soft', 0.3);
  tl.to(d.querySelector('svg'), { rotation: 200, transformOrigin: '50% 50%', duration: 1.4, ease: 'power1.in' }, T0(k) + 0.6);
  // the disc stutters and cracks
  tl.fromTo(d, { x: 0 }, { x: 5, duration: 0.06, yoyo: true, repeat: 7, ease: 'none', immediateRender: false }, W(k, 4).s - 0.1);
  path(sv, 'M184 242 L170 280 L190 296 L172 334 L186 358 L176 388', W(k, 4).s, 0.4, { width: 4, color: RED }); cue(W(k, 4).s + 0.05, 'impact', 0.4);
  tl.to(d, { opacity: 0.55, filter: 'grayscale(1)', duration: 0.4 }, W(k, 5).s);
  say(k, 0, 3, { y: 124, size: 26, hero: { 1: 32, 3: 32 } });
  say(k, 4, 6, { y: 432, size: 28, hero: { 4: 36 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 4 · So he went to Enzo Ferrari himself to complain (Cento → Maranello) =================
{
  const k = 4, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const a = el('div', 'card', '<svg width="70" height="70" viewBox="0 0 70 70"><circle cx="35" cy="35" r="33" fill="#0B2219" stroke="#9BFFC2" stroke-width="3"/><circle cx="35" cy="30" r="9" fill="none" stroke="#9BFFC2" stroke-width="3"/><path d="M19 56 C 19 40, 51 40, 51 56" fill="none" stroke="#9BFFC2" stroke-width="3"/></svg>', 'left:250px;top:250px;width:70px;height:70px', g);
  enter(a, T0(k) + 0.05, { x: 40, opacity: 0 }, 0.5);
  tag('Cento', 0, 342, T0(k) + 0.2, g, { ltr: true, css: 'left:285px;transform:translateX(-50%)' });
  path(sv, 'M246 285 C 210 230, 150 230, 112 280', W(k, 1).s - 0.1, 0.9, { width: 2.6, dash: '5 7' });
  const b = el('div', 'card', '<svg width="80" height="80" viewBox="0 0 80 80"><rect x="3" y="3" width="74" height="74" rx="14" fill="#0B2219" stroke="#FFD34D" stroke-width="3"/><path d="M40 16 L40 64 M22 30 H58" stroke="#FFD34D" stroke-width="4" stroke-linecap="round"/></svg>', 'left:40px;top:245px;width:80px;height:80px', g);
  enter(b, W(k, 2).s - 0.1, { x: -40, opacity: 0, scale: 0.7 }, 0.5, 'back.out(1.6)'); cue(W(k, 2).s, 'pop', 0.35);
  tag('Maranello', 0, 342, W(k, 2).s, g, { ltr: true, css: 'left:80px;transform:translateX(-50%)' });
  tl.fromTo(a, { x: 0 }, { x: -110, duration: 1.1, ease: 'power2.inOut', immediateRender: false }, W(k, 3).s);
  say(k, 0, 2, { y: 132, size: 28, hero: { 2: 36 } });
  say(k, 3, 4, { y: 420, size: 30, hero: { 4: 38 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 5-6 · Enzo's answer: "My cars are fine — the problem is you. Go work on your tractors" =================
{
  const g = group(T0(5) - 0.1, T1(6) + 0.1);
  const q = el('div', 'card holder tw', '<div class="twh"><i class="av"></i><div><b>إنزو فيراري</b><span>لفيروتشيو لامبورغيني</span></div></div><div class="twf">حسب الرواية المشهورة · Motor Valley</div>', 'left:30px;top:196px;width:300px;height:222px', g);
  enter(q, T0(5) + 0.05, { y: 30, scale: 0.92, opacity: 0 }, 0.5); cue(T0(5) + 0.1, 'whoosh-soft', 0.3);
  tl.fromTo(q, { rotation: 0 }, { rotation: -1.5, duration: 4, ease: 'sine.inOut', immediateRender: false }, T0(5) + 0.6);
  { const k = 5; tg(k); say(k, 0, 1, { y: 128, size: 28, hero: { 0: 34 } }); say(k, 2, 7, { x: 18, w: 264, y: 66, size: 24, hero: { 6: 30, 7: 30 }, parent: q, out: T1(k) - 0.3 }); }
  { const k = 6; tg(k); say(k, 0, 0, { y: 128, size: 28, hero: {} }); say(k, 1, 8, { x: 18, w: 264, y: 66, size: 22, hero: { 4: 28 }, parent: q }); }
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(6) - 0.15); flash(T1(6) - 0.1, RED);
}

// ================= 7 · He swapped the clutch for a part from his tractors — and it worked =================
{
  const k = 7, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const d = el('div', 'card', DISC, 'left:186px;top:236px;width:130px;height:130px', g);
  d.querySelector('svg').setAttribute('width', 130); d.querySelector('svg').setAttribute('height', 130);
  enter(d, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.6);
  const tr = pic('ferruccio1', 40, 244, 116, g, { h: 116, fit: 'cover', pos: '88% 60%' });
  enter(tr, W(k, 3).s - 0.15, { x: -60, opacity: 0 }, 0.5); cue(W(k, 3).s, 'whoosh-soft', 0.3);
  path(sv, 'M160 302 H182 M174 294 L182 302 L174 310', W(k, 4).s, 0.35, { width: 3 });
  tl.to(d.querySelector('svg'), { rotation: 360, transformOrigin: '50% 50%', duration: 1.2, ease: 'expo.inOut' }, W(k, 5).s - 0.1);
  path(sv, 'M230 392 L244 406 L272 378', W(k, 5).s + 0.1, 0.4, { width: 5 }); cue(W(k, 5).s + 0.2, 'shimmer', 0.35);
  tag('من جرار لامبورغيني', 0, 380, W(k, 4).s, TX, { css: 'left:98px;transform:translateX(-50%)' });
  say(k, 0, 4, { y: 128, size: 22, hero: { 1: 28, 4: 28 } });
  say(k, 5, 6, { y: 434, size: 30, hero: { 6: 40 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 8 · He decided to build a sports car better than Ferrari =================
{
  const k = 8, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const fe = pic('f2502', 186, 230, 134, g, { h: 100, fit: 'cover', pos: '30% 60%' });
  enter(fe, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const mine = el('div', 'card', '<svg width="134" height="100" viewBox="0 0 134 100"><rect x="2" y="2" width="130" height="96" rx="12" fill="rgba(155,255,194,0.06)" stroke="#9BFFC2" stroke-width="2.5" stroke-dasharray="7 6"/><text x="67" y="66" text-anchor="middle" font-family="Rubik" font-weight="800" font-size="44" fill="#9BFFC2">?</text></svg>', 'left:40px;top:230px;width:134px;height:100px', g);
  enter(mine, W(k, 2).s - 0.1, { x: -60, opacity: 0, scale: 0.8 }, 0.5, 'back.out(1.6)'); cue(W(k, 2).s, 'pop', 0.3);
  tl.to(mine, { y: -20, scale: 1.12, duration: 0.6, ease: 'back.out(2)' }, W(k, 4).s - 0.1);
  tl.to(fe, { opacity: 0.45, filter: 'grayscale(1)', duration: 0.5 }, W(k, 4).s - 0.1);
  say(k, 0, 3, { y: 128, size: 28, hero: { 0: 34 } });
  say(k, 4, 6, { y: 420, size: 30, hero: { 4: 40 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 9 · 1963: his company, and the first car the same year (Ferruccio with the 350 GTV, 1963) =================
{
  const k = 9, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const yr = word('1963', 0, 240, 64, W(k, 0).s - 0.05, { ltr: true, css: 'left:0;right:0;text-align:center', out: W(k, 6).s - 0.3 });
  count(yr, 1948, 1963, W(k, 0).s, 1.2, v => String(Math.round(v)));
  const p = pic('gtv2', 80, 216, 200, g);    // own ratio (737x669)
  enter(p, W(k, 6).s - 0.2, { x: 120, opacity: 0, rotationY: -25 }, 0.7); cue(W(k, 6).s - 0.1, 'whoosh', 0.35); sweep(p, W(k, 8).s);
  tl.to(p, { scale: 1.05, duration: 2.5, ease: 'none' }, W(k, 6).s + 0.4);
  say(k, 0, 6, { y: 128, size: 22, hero: { 5: 28 }, out: W(k, 7).s - 0.4 });
  tag('350 GTV · 1963', 0, 426, W(k, 8).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  say(k, 7, 11, { y: 128, size: 24, hero: { 8: 30 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 10 · The logo? Ferruccio was born a Taurus (calendar 28 April 1916 + the sign drawn) =================
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const cal = el('div', 'cal', '<div class="h">28 أبريل</div><div class="d" dir="ltr">1916</div><div class="y">فيروتشيو</div>', 'left:180px;top:216px;width:140px;height:176px', g);
  cal.querySelector('.d').style.fontSize = '44px';
  enter(cal, W(k, 1).s - 0.1, { rotationX: -95, z: -200, opacity: 0, transformOrigin: '50% 0%' }, 0.9, 'back.out(1.3)'); cue(W(k, 1).s + 0.2, 'impact', 0.35);
  // the Taurus sign: a circle with horns, drawn
  path(sv, 'M100 316 m -30 0 a 30 30 0 1 0 60 0 a 30 30 0 1 0 -60 0', W(k, 3).s - 0.1, 0.6, { width: 4 });
  path(sv, 'M58 252 C 66 282, 134 282, 142 252', W(k, 4).s - 0.05, 0.5, { width: 4 }); cue(W(k, 4).s, 'shimmer', 0.3);
  say(k, 0, 0, { y: 132, size: 34, hero: { 0: 40 } });
  say(k, 1, 4, { y: 424, size: 28, hero: { 3: 34, 4: 38 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 11 · He loved bullfighting: a charging bull, a symbol of power (the Miura's badge) =================
{
  const k = 11;
  tg(k);
  const f = full('miura1', T0(k) - 0.25, T1(k) + 0.3, { x: 0.6, y: 0.55, z: 1.0, cx: 180, cy: 300, shade: 0.5 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, W(k, 3).s - 0.3, { x: MB[0], y: MB[1], z: 3.2, cy: 300, shade: 0.35 }, 1.1, 'expo.inOut'); cue(W(k, 3).s - 0.2, 'whoosh', 0.4);
  camTo(f, W(k, 3).s + 0.9, { z: 3.4 }, 2.5, 'none');
  say(k, 0, 2, { y: 136, size: 26, bg: true, hero: { 2: 32 }, out: W(k, 3).s - 0.35 });
  tag('Lamborghini Miura', 24, 384, W(k, 2).s, TX, { ltr: true, out: W(k, 3).s - 0.2 });
  say(k, 3, 5, { y: 136, size: 30, bg: true, hero: { 4: 38 } });
  say(k, 6, 7, { y: 424, size: 30, bg: true, hero: { 7: 38 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 12 · Even the car names come from the bull world: Miura, Murciélago, Aventador =================
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const a = pic('miura1', 30, 226, 300, g, { h: 120, fit: 'cover', pos: '50% 55%' });
  enter(a, T0(k) + 0.05, { x: 100, opacity: 0 }, 0.6); cue(T0(k) + 0.1, 'whoosh-soft', 0.3);
  const b = pic('aventador2', 30, 226, 300, g, { h: 120, fit: 'cover', pos: '50% 50%' });
  enter(b, W(k, 9).s - 0.15, { x: 100, opacity: 0 }, 0.5);
  const names = [['Miura', 7], ['Murciélago', 8], ['Aventador', 9]];
  names.forEach(([n, i], j) => tag(n, 0, 372, W(k, i).s - 0.05, TX, { ltr: true, css: 'left:' + [278, 180, 76][j] + 'px;transform:translateX(-50%);font-size:14px' }));
  say(k, 0, 5, { y: 128, size: 24, hero: { 5: 30 } });
  say(k, 6, 9, { y: 426, size: 26, hero: {} });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 13 · So Ferrari's horse got a rival: a bull (two badge close-ups face off) =================
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const h = zoomPic('f2502', 186, 214, 134, 160, FH[0], FH[1], 5.5, g);
  enter(h, T0(k) + 0.05, { x: 60, opacity: 0, rotationY: -20 }, 0.6);
  const b = zoomPic('aventador2', 40, 214, 134, 160, LB[0], LB[1], 9, g);
  enter(b, W(k, 6).s - 0.15, { x: -60, opacity: 0, rotationY: 20 }, 0.6); cue(W(k, 6).s, 'impact', 0.4);
  path(sv, 'M180 262 L176 284 L184 284 L180 306', W(k, 4).s, 0.3, { width: 3.5, color: '#FFD34D' });
  tag('Ferrari', 0, 398, W(k, 1).s, TX, { ltr: true, css: 'left:253px;transform:translateX(-50%)' });
  tag('Lamborghini', 0, 398, W(k, 6).s, TX, { ltr: true, css: 'left:107px;transform:translateX(-50%)' });
  say(k, 0, 2, { y: 128, size: 28, hero: { 2: 36 } });
  say(k, 3, 6, { y: 436, size: 30, hero: { 6: 42 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 14 · THE LESSON — one provoking sentence made Ferrari's most famous rival (350 GTV) =================
{
  const k = 14, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const p = pic('gtv1', 30, 232, 300, g);    // 701x384 → 164 high
  enter(p, T0(k) + 0.05, { scale: 0.85, opacity: 0, filter: 'blur(8px)' }, 0.7); sweep(p, W(k, 4).s);
  tl.to(p, { scale: 1.06, duration: SC[k].dur, ease: 'none' }, T0(k) + 0.7);
  say(k, 0, 2, { y: 128, size: 28, hero: { 2: 34 } });
  say(k, 3, 6, { y: 420, size: 28, hero: { 4: 36, 5: 36 } }); cue(W(k, 4).s, 'riser', 0.3);
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 15 · YOUR CALL — team horse or team bull? =================
{
  const k = 15, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const h = zoomPic('f2502', 196, 240, 124, 140, FH[0], FH[1], 5.5, g);
  enter(h, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const b = zoomPic('aventador2', 40, 240, 124, 140, LB[0], LB[1], 9, g);
  enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  scribble(sv, 258, 310, 74, 80, W(k, 2).s, { width: 3 });
  scribble(sv, 102, 310, 74, 80, W(k, 5).s, { width: 3 });
  say(k, 0, 5, { y: 128, size: 26, hero: { 2: 32, 5: 32 } });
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
