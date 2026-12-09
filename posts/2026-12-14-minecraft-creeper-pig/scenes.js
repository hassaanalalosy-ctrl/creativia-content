// Why the Minecraft Creeper looks like that: Notch tried to make a pig (20 Aug 2009), mixed height and width, the pig stood
// tall and creepy → kept as a monster, green, explodes (friend's idea); Notch called it "a mistake" (2012); its face is in the
// Minecraft logo; Oct 2025 Mojang (Jens Bergensten) "probably would not add it today", Notch agrees ("anti-fun"). Engine 6, 9 Dec 2026.
// Safe zones: nothing above y 124 but the brand row; text right edge <= 300 below y 320; text tops <= 486.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = 14;
const sayN = (k, a, b, o) => { const d = say(k, a, b, o); d.style.whiteSpace = 'nowrap'; return d; };
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const RED = '#FF6B6B', GOLD = '#FFC93C';
const flat = p => { const s = p.querySelector('.sweep'); if (s) s.remove(); return p; };
const sprite = (name, x, y, w, parent, o) => flat(pic(name, x, y, w, parent, Object.assign({ flat: true, fit: 'contain' }, o || {})));
const year = (text, y, t, size, o) => word(text, 0, y, size || 58, t, Object.assign({ ltr: true, kash: false, css: 'left:0;right:0;text-align:center' }, o || {}));

// ================= 0 · HOOK — the Creeper… was supposed to be a pig =================
{
  const k = 0, g = group(0, T1(k) + 0.1), sv = svgLayer(g);
  tg(k, 0.0);
  const c = sprite('creeper', 125, 190, 110, g);   // 212 high (190..402)
  tl.fromTo(c, { scale: 1.06 }, { scale: 1, duration: 2.2, ease: 'power2.out', immediateRender: true }, 0);
  scribble(sv, 180, 240, 40, 34, W(k, 2).s - 0.05, { width: 3.5, color: GOLD });
  const p = sprite('pig', 14, 300, 92, g);   // 85 high (x 14..106, creeper starts at 125)
  tl.set(p, { opacity: 0 }, 0);
  enter(p, W(k, 4).s - 0.05, { scale: 0.5, opacity: 0, rotation: -10 }, 0.5, 'back.out(1.6)'); cue(W(k, 4).s, 'pop', 0.35);
  say(k, 0, 2, { y: 126, size: 26, hero: { 2: 34 } });
  say(k, 3, 6, { y: 440, size: 25, hero: { 4: 33, 6: 33 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 1 · 2009 — Notch makes a game =================
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const y = year('2009', 214, T0(k) + 0.05, 74);
  tl.to(y, { scale: 1.1, duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.out' }, W(k, 2).s);
  const n = pic('notch', 130, 322, 100, g, { fit: 'cover' });   // 134 high (322..456)
  enter(n, W(k, 3).s - 0.1, { y: 30, opacity: 0, scale: 0.8 }, 0.5, 'back.out(1.5)'); cue(W(k, 3).s, 'pop', 0.3);
  say(k, 0, 2, { y: 128, size: 30, hero: { 2: 38 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 2 · The plan: a simple pig =================
{
  const k = 2, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const p = sprite('pig', 80, 224, 200, g);   // 186 high (224..410)
  enter(p, T0(k) + 0.05, { scale: 0.6, opacity: 0, rotationY: -25 }, 0.7); sweep(p, T0(k) + 0.5);
  bracket(sv, 78, 222, 204, 190, W(k, 4).s - 0.1, { color: '#9BFFC2' }); cue(W(k, 4).s, 'click', 0.3);
  say(k, 0, 3, { y: 130, size: 27, hero: { 3: 35 } });
  say(k, 4, 7, { y: 440, size: 25, hero: { 7: 31 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 3 · The bug: length and height swapped =================
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const p = sprite('pig', 100, 262, 160, g);   // 148 high (262..410)
  enter(p, T0(k) + 0.05, { opacity: 0, scale: 0.8 }, 0.5);
  const a = el('div', 'card tw', '<div style="position:absolute;left:0;right:0;top:9px;text-align:center;font-size:20px;font-weight:800;color:#9BFFC2">الطول</div>', 'left:34px;top:196px;width:110px;height:42px', g);
  const b = el('div', 'card tw', '<div style="position:absolute;left:0;right:0;top:9px;text-align:center;font-size:20px;font-weight:800;color:#FFC93C">العرض</div>', 'left:216px;top:196px;width:110px;height:42px', g);
  enter(a, W(k, 6).s - 0.1, { y: 14, opacity: 0, scale: 0.8 }, 0.4, 'back.out(1.6)'); cue(W(k, 6).s, 'pop', 0.3);
  enter(b, W(k, 7).s - 0.1, { y: 14, opacity: 0, scale: 0.8 }, 0.4, 'back.out(1.6)');
  path(sv, 'M150 217 L210 217 M200 207 L212 217 L200 227 M160 207 L148 217 L160 227', W(k, 7).s + 0.2, 0.5, { width: 3 });
  say(k, 0, 3, { y: 130, size: 26, hero: { 1: 32 } });
  say(k, 4, 7, { y: 440, size: 26, hero: { 6: 32, 7: 32 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, RED);
}

// ================= 4 · The pig stood up (rotates 90° and morphs into the creeper) =================
{
  const k = 4, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const p = sprite('pig', 80, 250, 200, g);   // 186 high
  enter(p, T0(k) + 0.05, { opacity: 0, scale: 0.9 }, 0.4);
  const c = sprite('creeper', 125, 200, 110, g);   // 212 high (200..412)
  tl.set(c, { opacity: 0 }, 0);
  tl.to(p, { rotation: -90, scale: 0.8, opacity: 0, duration: 0.6, ease: 'power2.inOut' }, W(k, 1).s - 0.1); cue(W(k, 1).s - 0.1, 'whoosh', 0.4);
  enter(c, W(k, 1).s + 0.2, { opacity: 0, scale: 0.7, rotation: 8 }, 0.6, 'back.out(1.6)');
  say(k, 0, 2, { y: 130, size: 29, hero: { 1: 37 } });
  say(k, 3, 6, { y: 440, size: 26, hero: { 6: 32 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 5 · It looked creepy — and watched the player (full-bleed zoom on the face) =================
{
  const k = 5;
  tg(k);
  const f = full('creeper', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.3, z: 1.0, cx: 180, cy: 320, shade: 0.5 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.3, { x: 0.5, y: 0.17, z: 1.9, cy: 300, shade: 0.4 }, T1(k) - T0(k), 'power1.inOut');
  say(k, 0, 2, { y: 130, size: 29, hero: { 2: 37 }, bg: true });
  say(k, 3, 6, { y: 440, size: 26, hero: { 6: 32 }, bg: true });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 6 · Notch kept it — as a monster =================
{
  const k = 6, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const h = sprite('head', 105, 214, 150, g);   // 150 high (214..364)
  enter(h, T0(k) + 0.05, { scale: 0.5, opacity: 0, rotation: -8 }, 0.6, 'back.out(1.6)'); sweep(h, T0(k) + 0.5);
  scribble(sv, 180, 290, 92, 92, W(k, 3).s - 0.05, { color: RED });
  tl.to(h, { scale: 1.08, duration: 0.4, ease: 'back.out(2)' }, W(k, 4).s - 0.1); cue(W(k, 4).s, 'impact', 0.35);
  say(k, 0, 2, { y: 130, size: 30, hero: { 1: 36 } });
  say(k, 3, 4, { y: 440, size: 34, hero: { 4: 44 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, RED);
}

// ================= 7 · A friend: "it would be cool if it exploded" =================
{
  const k = 7, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const c = sprite('charged', 125, 214, 110, g);   // 186 high (214..400)
  enter(c, T0(k) + 0.05, { opacity: 0, scale: 0.8 }, 0.5);
  tl.to(c, { x: -3, duration: 0.06, yoyo: true, repeat: 9, ease: 'none' }, W(k, 4).s); cue(W(k, 4).s, 'riser', 0.3);
  tl.to(c, { scale: 1.5, opacity: 0, filter: 'blur(8px)', duration: 0.35, ease: 'power3.in' }, W(k, 5).s + 0.1);
  flash(W(k, 5).s + 0.1, GOLD); cue(W(k, 5).s + 0.1, 'impact', 0.5);
  say(k, 0, 2, { y: 130, size: 28, hero: { 1: 34 } });
  say(k, 3, 5, { y: 440, size: 31, hero: { 5: 40 } });
  tl.to(g, { opacity: 0, duration: 0.25 }, T1(k) - 0.1);
}

// ================= 8 · The creeper is born: green · scary face · explodes =================
{
  const k = 8, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const c = sprite('creeper', 50, 214, 100, g);   // 193 high (214..407)
  enter(c, T0(k) + 0.05, { scale: 0.6, opacity: 0, rotationY: -30 }, 0.7); sweep(c, T0(k) + 0.5);
  [['أخضر', 3, 232, '#9BFFC2'], ['وجه مخيف', 5, 292, '#EFF7F1'], ['ينفجر', 6, 352, '#FFC93C']].forEach((L, j) => {
    const t = W(k, L[1]).s - 0.05;
    const n = el('div', 'tagx', L[0], 'right:30px;top:' + L[2] + 'px;font-size:19px;color:' + L[3], g);
    enter(n, t, { x: 24, opacity: 0, scale: 0.6 }, 0.4, 'back.out(2)'); cue(t, 'tick', 0.3);
  });
  say(k, 0, 2, { y: 130, size: 28, hero: { 2: 36 } });
  say(k, 7, 8, { y: 440, size: 30, hero: { 8: 36 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 9 · 2012: Notch himself called it "a mistake" =================
{
  const k = 9, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const y = year('2012', 190, W(k, 3).s - 0.1, 62);
  const n = pic('notch', 44, 280, 90, g, { fit: 'cover' });   // 120 high (280..400)
  enter(n, T0(k) + 0.05, { x: 40, opacity: 0 }, 0.5);
  const q = el('div', 'card tw', '<div dir="ltr" style="position:absolute;left:0;right:0;top:14px;text-align:center;font-size:24px;font-weight:800;color:#FF6B6B">“a mistake”</div>', 'left:150px;top:316px;width:170px;height:56px', g);
  enter(q, W(k, 7).s - 0.1, { scale: 0.5, opacity: 0, rotation: -4 }, 0.5, 'back.out(1.8)'); cue(W(k, 7).s, 'pop', 0.35);
  say(k, 0, 2, { y: 130, size: 29, hero: { 2: 35 } });
  say(k, 4, 7, { y: 440, size: 25, hero: { 7: 34 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 10 · But players loved it — its face is inside the Minecraft logo =================
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const l = sprite('logo', 40, 244, 280, g);   // 1000x171 -> 48 high
  enter(l, W(k, 3).s - 0.2, { scale: 0.6, opacity: 0 }, 0.6, 'back.out(1.5)'); cue(W(k, 3).s, 'pop', 0.35);
  scribble(sv, 213, 268, 22, 24, W(k, 5).s - 0.05, { width: 3.5, color: '#2EE86B' }); cue(W(k, 5).s, 'click', 0.3);
  const h = sprite('head', 130, 316, 100, g);
  enter(h, W(k, 5).s + 0.15, { y: 20, opacity: 0, scale: 0.6 }, 0.5, 'back.out(1.8)');
  say(k, 0, 2, { y: 130, size: 29, hero: { 2: 36 } });
  say(k, 3, 6, { y: 440, size: 24, hero: { 5: 30, 6: 30 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 11 · 2025: Mojang — "we probably would not add it today" =================
{
  const k = 11;
  tg(k);
  const f = full('jeb', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.35, z: 1.0, cx: 180, cy: 320, shade: 0.55 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.3, { x: 0.5, y: 0.3, z: 1.25 }, T1(k) - T0(k), 'none');
  const y = year('2025', 140, W(k, 0).s - 0.1, 48, { out: W(k, 5).s - 0.2 });
  tag('Jens Bergensten · Mojang', 0, 372, W(k, 4).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  say(k, 6, 10, { y: 424, size: 25, hero: { 8: 31, 10: 31 }, bg: true });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 12 · Notch agrees: random destruction is anti-fun =================
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const n = pic('notch', 118, 214, 124, g, { fit: 'cover' });   // 166 high
  enter(n, T0(k) + 0.05, { scale: 0.7, opacity: 0 }, 0.5, 'back.out(1.5)');
  const q = el('div', 'card tw', '<div dir="ltr" style="position:absolute;left:0;right:0;top:12px;text-align:center;font-size:24px;font-weight:800;color:#FFC93C">anti-fun</div>', 'left:100px;top:392px;width:160px;height:50px', g);
  enter(q, W(k, 3).s - 0.1, { scale: 0.5, opacity: 0, rotation: 4 }, 0.5, 'back.out(1.8)'); cue(W(k, 3).s, 'pop', 0.35);
  say(k, 0, 1, { y: 130, size: 32, hero: { 1: 40 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 13 · PAYOFF — the most iconic monster… began as a pig mistake =================
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const c = sprite('creeper', 190, 220, 96, g);   // 185 high (220..405)
  enter(c, T0(k) + 0.05, { x: 50, opacity: 0, scale: 0.8 }, 0.5);
  const p = sprite('pig', 40, 290, 120, g);   // 111 high (290..401)
  enter(p, W(k, 5).s - 0.1, { x: -50, opacity: 0, scale: 0.8 }, 0.55, 'back.out(1.5)'); cue(W(k, 5).s, 'pop', 0.35);
  path(sv, 'M167 344 L183 344 M167 356 L183 356', W(k, 6).s - 0.1, 0.3, { width: 4, color: GOLD });
  tl.to(p, { scale: 1.08, duration: 0.4, ease: 'back.out(2)' }, W(k, 7).s - 0.1);
  sayN(k, 0, 4, { y: 130, size: 22, hero: { 2: 28, 3: 28 } });
  say(k, 5, 7, { y: 440, size: 28, hero: { 6: 35, 7: 35 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, '#2EE86B');
}

// ================= 14 · YOUR CALL — love it or hate it? =================
{
  const k = 14, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const a = sprite('head', 200, 262, 110, g);
  enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const b = sprite('charged', 52, 250, 70, g);   // 118 high
  enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  tag('أحبه', 0, 386, T0(k) + 0.4, g, { css: 'left:255px;transform:translateX(-50%)' });
  tag('أكرهه', 0, 386, T0(k) + 0.5, g, { css: 'left:87px;transform:translateX(-50%)' });
  scribble(sv, 255, 317, 62, 66, W(k, 2).s, { width: 3, color: '#2EE86B' });
  scribble(sv, 87, 309, 48, 66, W(k, 4).s, { width: 3, color: RED });
  sayN(k, 0, 4, { y: 132, size: 22, hero: { 2: 28 } });
  tl.to(TX, { opacity: 0, filter: 'blur(6px)', duration: 0.35, ease: 'power2.in' }, T1(k) - 0.4);
  tl.to(g, { opacity: 0, duration: 0.35 }, T1(k) - 0.35);
}

// ================= 15 · END CARD =================
{
  const k = 15, g = group(T0(k) - 0.05, null);
  const b = el('div', 'endb', '<div class="ks">' + D.kreti.wave.replace(/width="\d+" height="\d+"/, 'width="170" height="170"') + '</div><div class="p">تابع كريتيفيا</div><div class="h2" dir="ltr">@creativia.mag</div><div class="n">كل يوم شي مبدع، الساعة 9 بالليل</div>', '', g);
  enter(b.querySelector('.ks'), T0(k), { scale: 0.2, opacity: 0, rotation: -12 }, 0.9, 'elastic.out(1,0.55)');
  tl.fromTo(b.querySelector('.ks'), { y: 0 }, { y: -5, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, T0(k) + 0.9);
  enter(b.querySelector('.p'), T0(k) + 0.4, { scaleX: 0.2, opacity: 0 }, 0.6); cue(T0(k) + 0.45, 'shimmer', 0.4);
  enter(b.querySelector('.h2'), T0(k) + 0.7, { y: 10, opacity: 0 }, 0.5);
  enter(b.querySelector('.n'), T0(k) + 1.0, { y: 10, opacity: 0 }, 0.5);
}
