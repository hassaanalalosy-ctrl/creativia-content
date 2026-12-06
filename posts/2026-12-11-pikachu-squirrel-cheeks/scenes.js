// Why Pikachu has red cheeks: Ken Sugimori wanted cuter Pokémon and brought in female designers; Atsuko Nishida's first
// sketch was a long daifuku-like blob with ears; she loved squirrels (Rattata already existed), so Pikachu became a squirrel
// that stores electricity in its cheeks like squirrels store food; back stripes because the player sees its back in battle;
// pika + chu; Satoshi Tajiri made it a Mouse Pokémon; the anime slimmed it; it beat Clefairy as the face of Pokémon partly
// because yellow reads from far away and only Winnie-the-Pooh shared the colour. Engine 6, Dec 6 2026.
// Safe zones: nothing above y 124 but the brand row; text right edge <= 300 below y 320; text tops <= 486.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const sayN = (k, a, b, o) => { const d = say(k, a, b, o); d.style.whiteSpace = 'nowrap'; return d; };
const LAST = 15;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const pix = p => { const im = p.querySelector('img'); im.style.imageRendering = 'pixelated'; return p; };
const RED = '#FF6B6B', YEL = '#FFD84A';
// points (fractions of the picture)
const CHEEK = [0.375, 0.33], CHEEK2 = [0.11, 0.45], FACE = [0.3, 0.36];   // pika (official art)
const NUTCHEEK = [0.36, 0.55];                                               // nut (chipmunk with a peanut in its cheek)
const BOLT = '<svg width="46" height="70" viewBox="0 0 46 70"><path d="M28 2 L4 40 H22 L16 68 L42 26 H24 Z" fill="#FFD84A" stroke="#0B1410" stroke-width="2.5" stroke-linejoin="round"/></svg>';
const MON = (c) => '<svg width="64" height="64" viewBox="0 0 64 64"><path d="M8 58 C 6 34, 14 18, 32 16 C 50 18, 58 34, 56 58 Z" fill="' + c + '"/><path d="M14 22 L10 4 L24 16 Z M50 22 L54 4 L40 16 Z" fill="' + c + '"/><path d="M20 30 L28 34 M44 30 L36 34" stroke="#0B1410" stroke-width="3.5" stroke-linecap="round"/><path d="M20 44 L24 50 L28 44 L32 50 L36 44 L40 50 L44 44" fill="none" stroke="#0B1410" stroke-width="3" stroke-linejoin="round"/></svg>';

// ================= 0 · HOOK — close on Pikachu's red cheek =================
{
  const k = 0, sv = svgLayer(group(0, W(k, 4).s + 0.2, fx));
  tg(k, 0.0);
  const f = full('pika', 0, T1(k) + 0.3, { x: CHEEK[0], y: CHEEK[1], z: 2.6, cx: 180, cy: 300, shade: 0.2, free: true });
  camTo(f, 0, { z: 2.75 }, W(k, 3).s, 'none');
  scribble(sv, 180, 300, 62, 56, W(k, 3).s - 0.15, { width: 3.5 }); cue(W(k, 3).s, 'pop', 0.35);
  camTo(f, W(k, 4).s - 0.1, { x: FACE[0], y: FACE[1] + 0.12, z: 1.05, cy: 300, shade: 0.45 }, 1.0, 'expo.inOut'); cue(W(k, 4).s, 'whoosh', 0.4);
  sayN(k, 0, 3, { y: 134, size: 25, bg: true, hero: { 1: 31, 3: 31 } });
  say(k, 4, 7, { y: 436, size: 25, bg: true, hero: { 7: 32 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 1 · The first Pokémon game: mostly scary monsters (a wall of spiky silhouettes) =================
{
  const k = 1, g = group(T0(k) - 0.15, T1(k) + 0.1);
  tg(k);
  const cols = ['#3E5A4B', '#4A3E5A', '#5A3E3E', '#3E4A5A', '#5A523E', '#3E5A57'];
  const ms = [];
  for (let i = 0; i < 12; i++) {
    const c = i % 4, r = Math.floor(i / 4);
    const m = el('div', 'card', MON(cols[i % 6]), 'left:' + (262 - c * 74) + 'px;top:' + (214 + r * 72) + 'px;width:64px;height:64px', g);
    enter(m, T0(k) + 0.05 + i * 0.06, { x: 40, opacity: 0, scale: 0.6 }, 0.45, 'back.out(1.6)'); ms.push(m);
  }
  cue(T0(k) + 0.1, 'whoosh-soft', 0.3);
  tl.to(ms, { y: -4, duration: 0.12, yoyo: true, repeat: 3, ease: 'none', stagger: 0.02 }, W(k, 6).s);
  cue(W(k, 6).s, 'impact', 0.3);
  say(k, 0, 2, { y: 128, size: 26, hero: { 2: 32 } });
  say(k, 3, 7, { y: 438, size: 25, hero: { 6: 32 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 2 · Sugimori: "we want cute ones" — and he brought in women designers =================
{
  const k = 2, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const q = el('div', 'card tw holder', '', 'left:40px;top:214px;width:280px;height:120px', g);
  enter(q, T0(k) + 0.05, { scale: 0.7, opacity: 0, rotation: -3 }, 0.6, 'back.out(1.5)'); cue(T0(k) + 0.1, 'pop', 0.3);
  tag('Ken Sugimori · Game Freak', 0, 16, W(k, 1).s, q, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  say(k, 4, 6, { y: 52, size: 28, parent: q, hero: { 6: 36 }, x: 20, w: 240 });
  // three pencils = the designers he brought in
  [0, 1, 2].forEach(j => { const p = el('div', 'card', '<svg width="22" height="66" viewBox="0 0 22 66"><rect x="3" y="2" width="16" height="48" rx="3" fill="#9BFFC2"/><path d="M3 50 L11 64 L19 50 Z" fill="#E8D9B5"/><path d="M8 58 L11 64 L14 58 Z" fill="#0B1410"/></svg>', 'left:' + (204 - j * 36) + 'px;top:352px;width:22px;height:66px', g); enter(p, W(k, 8).s - 0.1 + j * 0.12, { y: 30, opacity: 0, rotation: 20 }, 0.45, 'back.out(1.8)'); });
  cue(W(k, 8).s, 'tick', 0.3);
  say(k, 0, 3, { y: 128, size: 24, hero: { 2: 30 } });
  say(k, 7, 8, { y: 440, size: 28, hero: { 8: 34 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 3 · Atsuko Nishida's first draft looked like a daifuku =================
{
  const k = 3;
  tg(k);
  const f = full('daif', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.0, cx: 180, cy: 310, shade: 0.55 });
  iris(f, T0(k) - 0.25, 180, 310, 0.7);
  camTo(f, W(k, 5).s - 0.2, { x: 0.33, y: 0.45, z: 1.9, cy: 300, shade: 0.3 }, 1.1, 'expo.inOut'); cue(W(k, 5).s - 0.1, 'whoosh', 0.4);
  camTo(f, W(k, 5).s + 0.9, { z: 2.0 }, 2, 'none');
  tag('Atsuko Nishida', 0, 200, W(k, 1).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%)', out: W(k, 5).s - 0.3 });
  say(k, 0, 4, { y: 132, size: 24, bg: true, hero: { 1: 30 }, out: W(k, 5).s - 0.35 });
  say(k, 5, 8, { y: 430, size: 26, bg: true, hero: { 8: 32 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 4 · Long, with ears — which part is the head and which the body? (a drawn blob) =================
{
  const k = 4, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  path(sv, 'M110 392 C 92 330, 104 262, 150 246 C 190 234, 236 250, 250 300 C 262 344, 256 384, 240 394 C 196 404, 150 404, 110 392 Z', T0(k) + 0.05, 0.9, { width: 4, color: YEL });
  path(sv, 'M150 250 L134 196 L170 242 M220 246 L240 196 L246 262', W(k, 2).s - 0.1, 0.5, { width: 4, color: YEL });
  cue(W(k, 2).s, 'pop', 0.3);
  tag('راس؟', 262, 250, W(k, 6).s - 0.05, g, { css: 'color:#9BFFC2' }); cue(W(k, 6).s, 'tick', 0.3);
  tag('جسم؟', 40, 352, W(k, 8).s - 0.05, g, { css: 'color:#9BFFC2' }); cue(W(k, 8).s, 'tick', 0.3);
  path(sv, 'M258 266 C 246 270, 238 276, 232 284', W(k, 6).s, 0.3, { width: 2.5 });
  path(sv, 'M96 356 C 104 352, 110 350, 118 350', W(k, 8).s, 0.3, { width: 2.5 });
  say(k, 0, 2, { y: 128, size: 28, hero: { 2: 34 } });
  say(k, 3, 8, { y: 440, size: 24, hero: { 6: 30, 8: 30 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, YEL);
}

// ================= 5 · Nishida loved squirrels — and Rattata (the rat) already existed =================
{
  const k = 5, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const sq = pic('chip', 170, 222, 150, g);   // 3684x2456 -> 100 high
  enter(sq, W(k, 2).s - 0.15, { x: 60, opacity: 0, rotationY: -20 }, 0.6); cue(W(k, 2).s - 0.1, 'whoosh-soft', 0.3); sweep(sq, W(k, 3).s);
  const r = pic('ratt', 40, 222, 110, g, { h: 110 });
  enter(r, W(k, 4).s - 0.15, { x: -50, opacity: 0 }, 0.5); cue(W(k, 4).s, 'pop', 0.3);
  tag('Rattata', 0, 340, W(k, 5).s, g, { ltr: true, css: 'left:95px;transform:translateX(-50%)' });
  path(sv, 'M44 226 L146 328 M146 226 L44 328', W(k, 6).s + 0.1, 0.35, { width: 4, color: RED }); cue(W(k, 6).s + 0.1, 'click', 0.3);
  tl.to(r, { opacity: 0.45, filter: 'grayscale(0.8)', duration: 0.4 }, W(k, 6).s + 0.2);
  tl.to(sq, { scale: 1.12, x: -40, y: 20, duration: 0.6, ease: 'expo.inOut' }, W(k, 7).s + 0.2);
  say(k, 0, 3, { y: 128, size: 26, hero: { 3: 33 } });
  say(k, 4, 7, { y: 440, size: 25, hero: { 5: 31 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 6 · So Pikachu became a squirrel — and a squirrel stores food in its cheeks (peanut in the cheek) =================
{
  const k = 6, g = group(T0(k) - 0.1, W(k, 3).s + 0.1), sv = svgLayer(group(W(k, 4).s - 0.2, T1(k) + 0.1, fx));
  tg(k);
  const pk = pic('pika', 190, 214, 130, g, { h: 130 });
  enter(pk, T0(k) + 0.05, { x: 60, opacity: 0, scale: 0.8 }, 0.55, 'back.out(1.5)');
  const eq = el('div', 'card', '<svg width="40" height="40" viewBox="0 0 40 40"><path d="M6 14 H34 M6 26 H34" stroke="#9BFFC2" stroke-width="4" stroke-linecap="round"/></svg>', 'left:160px;top:258px;width:40px;height:40px', g);
  enter(eq, W(k, 1).s, { scale: 0.2, opacity: 0 }, 0.35, 'back.out(2)');
  const ch = pic('chip', 30, 230, 130, g);   // 87 high
  enter(ch, W(k, 2).s - 0.1, { x: -50, opacity: 0 }, 0.5); cue(W(k, 2).s, 'pop', 0.3);
  tl.to(g, { opacity: 0, duration: 0.3 }, W(k, 3).s - 0.25);
  const f = full('nut', W(k, 3).s - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.0, cx: 180, cy: 310, shade: 0.5 });
  clipIn(f, W(k, 3).s - 0.25, [30, 230, 300, 120, 14], 0.7); cue(W(k, 3).s - 0.2, 'whoosh', 0.4);
  camTo(f, W(k, 4).s - 0.1, { x: NUTCHEEK[0], y: NUTCHEEK[1], z: 2.4, cy: 300, shade: 0.3 }, 1.0, 'expo.inOut');
  scribble(sv, 180, 300, 70, 62, W(k, 6).s - 0.1, { width: 3.5 });
  sayN(k, 0, 2, { y: 128, size: 28, hero: { 2: 34 }, out: W(k, 3).s - 0.3 });
  say(k, 3, 6, { y: 432, size: 26, bg: true, hero: { 6: 32 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); flash(T1(k) - 0.1, YEL);
}

// ================= 7 · So Pikachu stores ELECTRICITY in its red cheeks (bolts burst from the cheek) =================
{
  const k = 7, sv = svgLayer(group(W(k, 3).s - 0.2, T1(k) + 0.1, fx));
  tg(k);
  const f = full('pika', T0(k) - 0.25, T1(k) + 0.3, { x: FACE[0], y: FACE[1] + 0.1, z: 1.1, cx: 180, cy: 310, shade: 0.45 });
  iris(f, T0(k) - 0.25, 180, 310, 0.7);
  camTo(f, W(k, 3).s - 0.3, { x: CHEEK[0], y: CHEEK[1], z: 2.4, cy: 300, shade: 0.25 }, 0.9, 'expo.inOut'); cue(W(k, 3).s - 0.2, 'whoosh', 0.4);
  scribble(sv, 180, 300, 58, 52, W(k, 4).s - 0.1, { width: 3.5, color: YEL });
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach((d, j) => { const b = el('div', 'card', BOLT, 'left:' + (180 + d[0] * 84 - 23) + 'px;top:' + (300 + d[1] * 78 - 35) + 'px;width:46px;height:70px', fx); tl.set(b, { visibility: 'hidden' }, 0); tl.set(b, { visibility: 'visible' }, W(k, 5).s - 0.1); enter(b, W(k, 5).s - 0.1 + j * 0.06, { scale: 0.2, opacity: 0, rotation: d[0] * 30 }, 0.4, 'back.out(2.2)'); tl.to(b, { opacity: 0, duration: 0.2 }, T1(k) - 0.3); });
  cue(W(k, 5).s - 0.05, 'impact', 0.4); flash(W(k, 3).s, YEL);
  say(k, 0, 3, { y: 130, size: 26, bg: true, hero: { 3: 34 } });
  say(k, 4, 5, { y: 440, size: 30, bg: true, hero: { 5: 38 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 8 · Even the stripes on its back — players see its back in battle (Game Boy back sprite) =================
{
  const k = 8, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const gb = el('div', 'card', '<svg width="220" height="200" viewBox="0 0 220 200"><rect x="2" y="2" width="216" height="196" rx="14" fill="#9BBC0F" stroke="#0F380F" stroke-width="4"/></svg>', 'left:70px;top:210px;width:220px;height:200px', g);
  enter(gb, T0(k) + 0.05, { y: 40, opacity: 0, rotationX: -40 }, 0.6); cue(T0(k) + 0.1, 'whoosh-soft', 0.3);
  const b = pix(pic('back', 110, 222, 176, g, { h: 176, fit: 'contain', css: 'background:transparent;box-shadow:none;mix-blend-mode:multiply' }));
  enter(b, T0(k) + 0.3, { scale: 0.6, opacity: 0 }, 0.5, 'back.out(1.6)');
  bracket(sv, 150, 240, 110, 120, W(k, 1).s - 0.05, { width: 3, color: RED });
  tag('Pokémon Red & Green · 1996', 0, 420, W(k, 5).s, g, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  say(k, 0, 3, { y: 128, size: 28, hero: { 1: 34 } });
  say(k, 4, 8, { y: 456, size: 22, hero: { 7: 27 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 9 · The name: PIKA (flash of light) + CHU (a small sound) =================
{
  const k = 9, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const a = el('div', 'card tw', '<div style="position:absolute;left:0;right:0;top:12px;text-align:center;font-size:40px;font-weight:800;color:#FFD84A">ピカ</div><div dir="ltr" style="position:absolute;left:0;right:0;top:64px;text-align:center;font-size:16px;font-weight:700;color:#9BFFC2">pika ⚡</div>', 'left:190px;top:236px;width:130px;height:100px', g);
  enter(a, W(k, 1).s - 0.15, { x: 50, opacity: 0, scale: 0.7 }, 0.5, 'back.out(1.7)'); cue(W(k, 1).s, 'pop', 0.35);
  const plus = word('+', 166, 262, 34, W(k, 5).s - 0.2, { ltr: true, kash: false });
  const c = el('div', 'card tw', '<div style="position:absolute;left:0;right:0;top:12px;text-align:center;font-size:40px;font-weight:800;color:#FFFFFF">チュウ</div><div dir="ltr" style="position:absolute;left:0;right:0;top:64px;text-align:center;font-size:16px;font-weight:700;color:#9BFFC2">chu</div>', 'left:30px;top:236px;width:130px;height:100px', g);
  enter(c, W(k, 5).s - 0.15, { x: -50, opacity: 0, scale: 0.7 }, 0.5, 'back.out(1.7)'); cue(W(k, 5).s, 'pop', 0.35);
  tl.to(c, { scale: 0.86, duration: 0.4, ease: 'back.out(2)' }, W(k, 7).s);
  const nm = word('Pikachu', 0, 352, 34, W(k, 8).s, { ltr: true, kash: false, css: 'left:0;right:0;text-align:center' });
  say(k, 0, 4, { y: 128, size: 25, hero: { 1: 32 } });
  say(k, 5, 9, { y: 440, size: 24, hero: { 7: 30 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 10 · THE TWIST — Satoshi Tajiri, the game's creator, turned it into a MOUSE =================
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const ch = pic('chip', 180, 230, 140, g);   // 93 high
  enter(ch, T0(k) + 0.05, { x: 50, opacity: 0 }, 0.5);
  const pk = pic('pika', 40, 214, 124, g, { h: 124 });
  enter(pk, T0(k) + 0.2, { x: -50, opacity: 0 }, 0.5);
  tag('Satoshi Tajiri', 0, 356, W(k, 2).s, g, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  tl.to(ch, { opacity: 0, x: 40, rotation: 8, filter: 'blur(6px)', duration: 0.45, ease: 'power2.in' }, W(k, 6).s - 0.1); cue(W(k, 6).s, 'whoosh-soft', 0.35);
  tl.to(pk, { x: 70, scale: 1.25, duration: 0.6, ease: 'expo.inOut' }, W(k, 6).s);
  const lab = el('div', 'card tw', '<div dir="ltr" style="position:absolute;left:0;right:0;top:9px;text-align:center;font-size:15px;font-weight:800;color:#2EE86B">Mouse Pokémon</div>', 'left:220px;top:236px;width:120px;height:38px', g);
  enter(lab, W(k, 7).s - 0.05, { scale: 0.4, opacity: 0, rotation: -8 }, 0.45, 'back.out(2)'); cue(W(k, 7).s, 'impact', 0.35);
  say(k, 0, 5, { y: 128, size: 23, hero: { 3: 28 } });
  say(k, 6, 7, { y: 432, size: 32, hero: { 7: 42 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, YEL);
}

// ================= 11 · The anime slimmed it — the chubby one was hard to animate (old manga look vs today) =================
{
  const k = 11, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const o = pic('old', 190, 216, 130, g);   // 130 high
  enter(o, T0(k) + 0.05, { x: 50, opacity: 0 }, 0.5); sweep(o, W(k, 3).s);
  tag('1997', 0, 354, T0(k) + 0.4, g, { ltr: true, css: 'left:255px;transform:translateX(-50%)' });
  const n = pic('anime', 40, 216, 128, g);   // 563x579 -> 132 high
  enter(n, W(k, 1).s - 0.1, { x: -50, opacity: 0, scaleX: 1.3 }, 0.6, 'expo.out'); cue(W(k, 1).s, 'whoosh-soft', 0.3);
  tag('الأنمي', 0, 356, W(k, 1).s + 0.2, g, { css: 'left:104px;transform:translateX(-50%)' });
  tl.to(o, { scaleX: 1.08, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, W(k, 3).s);
  say(k, 0, 1, { y: 128, size: 28, hero: { 1: 36 } });
  say(k, 2, 6, { y: 432, size: 25, hero: { 3: 31 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 12 · Clefairy competed to be the face of Pokémon — yellow won =================
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const c = pic('clef', 190, 218, 130, g, { h: 130 });
  enter(c, T0(k) + 0.05, { x: 50, opacity: 0 }, 0.5); cue(T0(k) + 0.1, 'whoosh-soft', 0.3);
  tag('Clefairy', 0, 356, T0(k) + 0.4, g, { ltr: true, css: 'left:255px;transform:translateX(-50%)' });
  const vs = word('VS', 162, 266, 22, W(k, 2).s, { ltr: true, kash: false, hero: false });
  const p = pic('pika', 40, 218, 130, g, { h: 130 });
  enter(p, W(k, 2).s, { x: -50, opacity: 0 }, 0.5);
  tl.to([c], { opacity: 0.3, filter: 'grayscale(1)', scale: 0.9, duration: 0.4 }, W(k, 8).s - 0.1);
  tl.to(p, { scale: 1.15, duration: 0.5, ease: 'back.out(2)' }, W(k, 8).s - 0.1); cue(W(k, 8).s, 'shimmer', 0.4);
  say(k, 0, 5, { y: 124, size: 23, hero: { 0: 28, 4: 28 } });
  say(k, 6, 8, { y: 436, size: 30, hero: { 7: 38, 8: 38 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, YEL);
}

// ================= 13 · Yellow reads from far away; its only yellow rival was Winnie-the-Pooh =================
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const dot = el('div', 'card', '<svg width="160" height="160" viewBox="0 0 160 160"><circle cx="80" cy="80" r="76" fill="#FFD84A"/></svg>', 'left:100px;top:222px;width:160px;height:160px', g);
  enter(dot, T0(k) + 0.05, { scale: 0.05, opacity: 0 }, 0.7, 'expo.out'); cue(T0(k) + 0.1, 'pop', 0.35);
  tl.to(dot, { scale: 0.35, x: 0, y: -20, duration: 0.8, ease: 'expo.inOut' }, W(k, 2).s);   // seen "from far away"
  tl.to(dot, { x: 90, scale: 0.4, duration: 0.6, ease: 'expo.inOut' }, W(k, 5).s - 0.2);
  const ph = pic('pooh', 66, 216, 140, g, { h: 170, fit: 'cover', pos: '50% 70%', css: 'background:#fff' });
  enter(ph, W(k, 6).s - 0.2, { x: -50, opacity: 0 }, 0.55); cue(W(k, 6).s - 0.1, 'whoosh-soft', 0.3);
  tag('E. H. Shepard · 1926', 0, 398, W(k, 8).s, g, { ltr: true, css: 'left:136px;transform:translateX(-50%)' });
  say(k, 0, 4, { y: 128, size: 25, hero: { 1: 31 } });
  say(k, 5, 9, { y: 446, size: 23, hero: { 8: 28, 9: 28 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 14 · PAYOFF — the most famous mouse in games… is a squirrel with full cheeks =================
{
  const k = 14, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const p = pic('pika', 110, 206, 140, g, { h: 140 });
  enter(p, T0(k) + 0.05, { scale: 0.7, opacity: 0 }, 0.6, 'back.out(1.5)'); sweep(p, W(k, 2).s);
  tl.to(p, { x: 70, scale: 0.9, duration: 0.6, ease: 'expo.inOut' }, W(k, 4).s - 0.2);
  const n = pic('nut', 40, 230, 130, g);   // 98 high
  enter(n, W(k, 5).s - 0.15, { x: -50, opacity: 0 }, 0.55); cue(W(k, 5).s - 0.1, 'riser', 0.3);
  say(k, 0, 3, { y: 128, size: 26, hero: { 2: 33 } });
  say(k, 4, 7, { y: 432, size: 26, hero: { 5: 34 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 15 · YOUR CALL — the old chubby Pikachu or the new one? =================
{
  const k = 15, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const o = pic('old', 196, 236, 124, g);
  enter(o, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const nw = pic('pika', 40, 236, 124, g, { h: 124 });
  enter(nw, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  tag('القديم', 0, 374, T0(k) + 0.4, g, { css: 'left:258px;transform:translateX(-50%)' });
  tag('الجديد', 0, 374, T0(k) + 0.5, g, { css: 'left:102px;transform:translateX(-50%)' });
  scribble(sv, 258, 298, 74, 72, W(k, 3).s, { width: 3 });
  scribble(sv, 102, 298, 74, 72, W(k, 6).s, { width: 3 });
  say(k, 0, 6, { y: 128, size: 25, hero: { 3: 30, 6: 30 } });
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
