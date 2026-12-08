// Why the Real Madrid crest has a crown AND a purple band: 1902 Madrid FC (MCF monogram), 1908 letters in a circle,
// 1920 King Alfonso XIII grants "Real" + the crown, 1931 Spain becomes a republic → crown and title removed, a mulberry
// band (colour of Castile) put in its place, 1941 crown + title back and full colour with gold, but the band stays (today
// closer to blue). Engine 6, Dec 8 2026.
// Safe zones: nothing above y 124 but the brand row; text right edge <= 300 below y 320; text tops <= 486.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = 14;
const sayN = (k, a, b, o) => { const d = say(k, a, b, o); d.style.whiteSpace = 'nowrap'; return d; };
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const PURP = '#B79CFF', GOLD = '#FFC93C';
const flat = p => { const s = p.querySelector('.sweep'); if (s) s.remove(); return p; };
const crest = (name, x, y, w, parent, o) => pic(name, x, y, w, parent, Object.assign({ css: 'background:#fff' }, o || {}));
const year = (text, y, t, size, o) => word(text, 0, y, size || 58, t, Object.assign({ ltr: true, kash: false, css: 'left:0;right:0;text-align:center' }, o || {}));

// ================= 0 · HOOK — the crown on the Real Madrid crest… it was gone for ten years =================
{
  const k = 0, g = group(0, T1(k) + 0.1), sv = svgLayer(g);
  tg(k, 0.0);
  const c = flat(pic('now', 106, 216, 148, g, { flat: true, fit: 'contain' }));   // 199 high (216..415)
  tl.fromTo(c, { scale: 1.06 }, { scale: 1, duration: 2.2, ease: 'power2.out', immediateRender: true }, 0);
  scribble(sv, 180, 250, 62, 32, W(k, 1).s - 0.05, { width: 3.5, color: GOLD });
  // the crown disappears: the 1931 crest (no crown) takes its place
  const o = crest('m1931', 115, 250, 130, g);   // 543x550 -> 132 high
  tl.set(o, { opacity: 0 }, 0);
  tl.to(c, { opacity: 0, scale: 0.85, filter: 'blur(6px)', duration: 0.45, ease: 'power2.in' }, W(k, 6).s - 0.15);
  tl.to(sv, { opacity: 0, duration: 0.2 }, W(k, 6).s - 0.15);
  enter(o, W(k, 6).s + 0.1, { scale: 0.7, opacity: 0, rotation: -6 }, 0.55, 'back.out(1.6)'); cue(W(k, 6).s + 0.1, 'whoosh', 0.4);
  say(k, 0, 5, { y: 126, size: 20, hero: { 1: 25, 5: 25 } });
  say(k, 6, 9, { y: 440, size: 25, hero: { 8: 33 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 1 · Founded in 1902, called just "Madrid" (a year counter rewinds 2026 → 1902) =================
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const y = year('2026', 222, T0(k) + 0.05, 72);
  count(y, 2026, 1902, W(k, 2).s - 0.2, 1.1); cue(W(k, 2).s - 0.2, 'riser', 0.25);
  tl.to(y, { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }, W(k, 2).s + 0.9);
  const card = el('div', 'card tw', '<div dir="ltr" style="position:absolute;left:0;right:0;top:12px;text-align:center;font-size:19px;font-weight:800;color:#EFF7F1">Madrid Foot-Ball Club</div>', 'left:60px;top:322px;width:240px;height:48px', g);
  enter(card, W(k, 6).s - 0.1, { y: 20, opacity: 0, scale: 0.8 }, 0.5, 'back.out(1.6)'); cue(W(k, 6).s, 'pop', 0.3);
  say(k, 0, 1, { y: 132, size: 28, hero: { 1: 34 } });
  say(k, 6, 8, { y: 440, size: 28, hero: { 7: 36 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 2 · Its crest: three interlaced letters, no crown (the 1902 monogram) =================
{
  const k = 2, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const m = crest('m1902', 116, 196, 128, g);   // 399x550 -> 176 high (196..372)
  enter(m, T0(k) + 0.05, { scale: 0.6, opacity: 0, rotationY: -30 }, 0.7); sweep(m, T0(k) + 0.5);
  [['M', 270, 214], ['C', 270, 268], ['F', 270, 322]].forEach((L, j) => {
    const t = W(k, 2).s + j * 0.18;
    const n = el('div', 'tagx', L[0], 'left:' + L[1] + 'px;top:' + L[2] + 'px;font-size:18px;color:#9BFFC2', g); n.setAttribute('dir', 'ltr');
    enter(n, t, { x: 20, opacity: 0, scale: 0.5 }, 0.4, 'back.out(2)'); cue(t, 'tick', 0.3);
  });
  tag('1902', 0, 384, T0(k) + 0.4, g, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  // a drawn crown beside it, crossed out ("no crown")
  path(sv, 'M40 300 L34 258 L54 276 L70 248 L86 276 L106 258 L100 300 Z', W(k, 5).s - 0.15, 0.45, { width: 3, color: GOLD });
  path(sv, 'M30 244 L110 308 M110 244 L30 308', W(k, 6).s - 0.05, 0.3, { width: 4, color: '#FF6B6B' }); cue(W(k, 6).s, 'click', 0.3);
  say(k, 0, 1, { y: 130, size: 28, hero: { 0: 34 } });
  say(k, 2, 6, { y: 440, size: 25, hero: { 3: 31, 6: 31 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 3 · Then the letters went into a circle — like the one you see today (1902 → 1908) =================
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const a = crest('m1902', 214, 236, 96, g);   // 132 high (236..368)
  enter(a, T0(k) + 0.05, { x: 40, opacity: 0 }, 0.5);
  tag('1902', 0, 384, T0(k) + 0.3, g, { ltr: true, css: 'left:262px;transform:translateX(-50%)' });
  path(sv, 'M204 302 L172 302 M182 292 L170 302 L182 312', W(k, 2).s - 0.1, 0.4, { width: 3 }); cue(W(k, 2).s, 'whoosh-soft', 0.3);
  const b = crest('m1908', 30, 236, 130, g);   // 550x550 -> 130 (236..366)
  enter(b, W(k, 2).s, { x: -50, opacity: 0, scale: 0.8 }, 0.55, 'back.out(1.5)'); cue(W(k, 3).s, 'pop', 0.3);
  tag('1908', 0, 384, W(k, 2).s + 0.3, g, { ltr: true, css: 'left:95px;transform:translateX(-50%)' });
  scribble(sv, 95, 301, 74, 72, W(k, 3).s);
  tl.to(b, { scale: 1.08, duration: 0.5, ease: 'back.out(2)' }, W(k, 7).s - 0.1);
  say(k, 0, 3, { y: 130, size: 26, hero: { 3: 32 } });
  say(k, 4, 7, { y: 440, size: 25, hero: { 7: 31 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, GOLD);
}

// ================= 4 · 1920: King Alfonso XIII gave them a gift (full-bleed portrait) =================
{
  const k = 4;
  tg(k);
  const f = full('king', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.4, z: 1.0, cx: 180, cy: 320, shade: 0.55 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.3, { x: 0.47, y: 0.22, z: 1.6, cy: 290, shade: 0.4 }, T1(k) - T0(k), 'power1.inOut');
  const y = year('1920', 140, W(k, 0).s - 0.1, 50, { out: W(k, 4).s - 0.25 });
  tag('Alfonso XIII · ملك إسبانيا', 0, 380, W(k, 5).s, TX, { ltr: false, css: 'left:50%;transform:translateX(-50%)' });
  say(k, 4, 9, { y: 424, size: 24, hero: { 9: 31 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 5 · The title "Real" = royal, and the royal crown on top of the crest (1920 crest) =================
{
  const k = 5, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const r = el('div', 'card tw', '<div dir="ltr" style="position:absolute;right:16px;top:8px;font-size:26px;font-weight:800;color:#FFC93C">Real</div><div style="position:absolute;left:16px;top:12px;font-size:19px;font-weight:700;color:#9BFFC2">= ملكي</div>', 'left:100px;top:192px;width:160px;height:48px', g);
  enter(r, W(k, 1).s - 0.15, { scale: 0.5, opacity: 0, rotation: -4 }, 0.5, 'back.out(1.8)'); cue(W(k, 1).s, 'pop', 0.35);
  const c = crest('m1920', 130, 256, 100, g);   // 365x550 -> 151 high (256..407)
  enter(c, W(k, 4).s - 0.2, { y: 40, opacity: 0, scale: 0.8 }, 0.55, 'back.out(1.5)'); cue(W(k, 4).s - 0.1, 'whoosh-soft', 0.3);
  bracket(sv, 132, 254, 96, 62, W(k, 6).s - 0.05, { color: GOLD });
  say(k, 0, 3, { y: 128, size: 27, hero: { 1: 34 } });
  say(k, 4, 7, { y: 440, size: 25, hero: { 5: 31 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 6 · But 1931: Spain became a republic (counter 1920 → 1931 over the crowned crest) =================
{
  const k = 6, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const y = year('1920', 150, T0(k) + 0.05, 58);
  count(y, 1920, 1931, W(k, 1).s - 0.1, 0.9); cue(W(k, 1).s, 'tick', 0.35);
  const c = crest('m1920', 130, 256, 100, g);
  enter(c, T0(k) + 0.05, { opacity: 0, scale: 0.9 }, 0.4);
  tl.to(c, { x: -3, duration: 0.06, yoyo: true, repeat: 7, ease: 'none' }, W(k, 7).s); cue(W(k, 7).s, 'impact', 0.35);
  say(k, 6, 8, { y: 440, size: 30, hero: { 8: 38 } });
  tl.to(g, { opacity: 0, duration: 0.2 }, T1(k) - 0.05);
}

// ================= 7 · So the club took the crown off — and went back to just "Madrid" (the crown is lifted away) =================
{
  const k = 7, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const base = crest('m1920', 130, 256, 100, g, { css: 'background:#fff;clip-path:inset(0 0 0 0)' });
  const top = crest('m1920', 130, 256, 100, g, { css: 'background:#fff;clip-path:inset(0 0 60% 0);box-shadow:none;outline:none' });
  tl.set(top, { opacity: 0 }, 0); tl.set(top, { opacity: 1 }, W(k, 1).s - 0.1);
  tl.to(base, { clipPath: 'inset(40% 0 0 0)', duration: 0.01 }, W(k, 1).s - 0.1);
  tl.to(top, { y: -70, x: 30, rotation: 14, opacity: 0, filter: 'blur(4px)', duration: 0.8, ease: 'power2.in' }, W(k, 1).s); cue(W(k, 1).s, 'whoosh', 0.45);
  const card = el('div', 'card tw', '<div dir="ltr" style="position:absolute;left:0;right:0;top:9px;text-align:center;font-size:18px;font-weight:800;color:#EFF7F1">Madrid C.F.</div>', 'left:110px;top:192px;width:140px;height:42px', g);
  enter(card, W(k, 5).s - 0.1, { scale: 0.5, opacity: 0 }, 0.45, 'back.out(1.8)'); cue(W(k, 5).s, 'pop', 0.3);
  say(k, 0, 2, { y: 128, size: 30, hero: { 2: 38 } });
  say(k, 3, 6, { y: 440, size: 27, hero: { 5: 34 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, PURP);
}

// ================= 8 · In the crown's place: a purple band — the colour of Castile (1931 crest → Castile's purple flag) =================
{
  const k = 8, g = group(T0(k) - 0.1, W(k, 5).s + 0.2), sv = svgLayer(g);
  tg(k);
  const c = crest('m1931', 105, 226, 150, g);   // 543x550 -> 152 high (226..378)
  enter(c, T0(k) + 0.05, { scale: 0.7, opacity: 0, rotation: 6 }, 0.6, 'back.out(1.5)');
  scribble(sv, 180, 302, 88, 84, W(k, 4).s - 0.05, { color: PURP });
  tl.to(g, { opacity: 0, duration: 0.3 }, W(k, 5).s - 0.2);
  const f = full('villalar', W(k, 5).s - 0.25, T1(k) + 0.3, { x: 0.55, y: 0.6, z: 1.15, cx: 180, cy: 300, shade: 0.55 });
  clipIn(f, W(k, 5).s - 0.25, [105, 226, 150, 152, 12], 0.7); cue(W(k, 5).s - 0.2, 'whoosh', 0.4);
  camTo(f, W(k, 5).s + 0.4, { z: 1.3 }, 3, 'none');
  tag('Castilla · قشتالة', 0, 386, W(k, 7).s, TX, { css: 'left:50%;transform:translateX(-50%)' });
  say(k, 0, 4, { y: 126, size: 24, hero: { 4: 30 }, out: W(k, 5).s - 0.3 });
  say(k, 5, 7, { y: 432, size: 28, hero: { 7: 35 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 9 · 1941: the crown came back, and the title too (the full-colour crest lands) =================
{
  const k = 9, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const y = year('1941', 138, W(k, 0).s - 0.1, 56);
  const c = crest('m1941', 125, 230, 110, g);   // 369x550 -> 164 high (230..394)
  enter(c, W(k, 6).s - 0.25, { opacity: 0, scale: 0.4, rotation: -8 }, 0.6, 'back.out(1.8)'); cue(W(k, 6).s - 0.1, 'impact', 0.4);
  flash(W(k, 6).s + 0.2, GOLD);
  say(k, 5, 8, { y: 440, size: 28, hero: { 6: 35, 8: 35 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 10 · The crest became colour — gold for the first time (grey → colour, then a gold shine) =================
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const c = crest('m1941', 120, 214, 120, g);   // 179 high (214..393)
  tl.fromTo(c, { filter: 'grayscale(1)', opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'expo.out', immediateRender: true }, T0(k) + 0.05);
  tl.to(c, { filter: 'grayscale(0)', duration: 0.7, ease: 'power2.out' }, W(k, 2).s - 0.1); cue(W(k, 2).s, 'shimmer', 0.35);
  sweep(c, W(k, 4).s - 0.1);
  tl.to(c, { scale: 1.06, duration: 0.4, ease: 'back.out(2)' }, W(k, 4).s);
  say(k, 0, 2, { y: 130, size: 29, hero: { 2: 36 } });
  say(k, 3, 6, { y: 440, size: 27, hero: { 3: 34 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, PURP);
}

// ================= 11 · But the purple band? They kept it! (today's crest, the band circled) =================
{
  const k = 11, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const c = flat(pic('now', 110, 210, 140, g, { flat: true, fit: 'contain' }));   // 188 high (210..398)
  enter(c, T0(k) + 0.05, { scale: 0.6, opacity: 0 }, 0.6, 'back.out(1.5)');
  scribble(sv, 184, 336, 64, 40, W(k, 1).s, { color: PURP });
  tl.to(c, { scale: 1.08, duration: 0.5, ease: 'back.out(2)' }, W(k, 4).s - 0.1); cue(W(k, 4).s, 'impact', 0.35);
  sayN(k, 0, 2, { y: 132, size: 26, hero: { 2: 32 } });
  say(k, 3, 4, { y: 440, size: 34, hero: { 4: 42 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 12 · It stayed on the crest to this day — only its colour moved closer to blue (1931 · 1941 · today) =================
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const a = crest('m1931', 232, 226, 108, g);    // 110 high
  const b = crest('m1941', 140, 226, 74, g);    // 110 high
  const c = flat(pic('now', 36, 226, 82, g, { flat: true, fit: 'contain' }));   // 110 high
  enter(a, T0(k) + 0.05, { x: 40, opacity: 0 }, 0.5);
  enter(b, T0(k) + 0.35, { x: 40, opacity: 0 }, 0.5);
  enter(c, T0(k) + 0.65, { x: 40, opacity: 0 }, 0.5); cue(T0(k) + 0.1, 'whoosh-soft', 0.3);
  tag('1931', 0, 352, T0(k) + 0.3, g, { ltr: true, css: 'left:286px;transform:translateX(-50%)' });
  tag('1941', 0, 352, T0(k) + 0.6, g, { ltr: true, css: 'left:177px;transform:translateX(-50%)' });
  tag('اليوم', 0, 352, T0(k) + 0.9, g, { css: 'left:77px;transform:translateX(-50%)' });
  scribble(sv, 77, 281, 54, 62, W(k, 6).s - 0.1, { color: '#6FA8FF' });
  say(k, 0, 2, { y: 130, size: 28, hero: { 2: 34 } });
  say(k, 3, 7, { y: 440, size: 26, hero: { 7: 33 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 13 · PAYOFF — the band you see… is the trace of the years without a crown (stadium + crest) =================
{
  const k = 13, sv = svgLayer(group(T0(k), T1(k) + 0.1, fx));
  tg(k);
  const f = full('bern', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.45, z: 1.0, cx: 180, cy: 320, shade: 0.8 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.3, { z: 1.2 }, T1(k) - T0(k), 'none');
  const c = flat(pic('now', 130, 236, 100, fx, { flat: true, fit: 'contain', css: 'filter:drop-shadow(0 10px 30px rgba(0,0,0,0.7))' }));   // 134 high (236..370)
  tl.set(c, { visibility: 'hidden' }, 0); tl.set(c, { visibility: 'visible' }, T0(k)); tl.set(c, { visibility: 'hidden' }, T1(k) + 0.05);
  enter(c, T0(k) + 0.2, { scale: 0.5, opacity: 0 }, 0.6, 'back.out(1.6)'); cue(T0(k) + 0.25, 'riser', 0.3);
  scribble(sv, 183, 320, 46, 28, W(k, 2).s, { color: PURP });
  tl.to(c, { opacity: 0, duration: 0.3 }, T1(k) - 0.3);
  sayN(k, 0, 3, { y: 130, size: 23, bg: true, hero: { 1: 29 } });
  say(k, 4, 10, { y: 418, size: 24, hero: { 9: 31, 10: 31 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); flash(T1(k) - 0.1, GOLD);
}

// ================= 14 · YOUR CALL — the old crest or today's? =================
{
  const k = 14, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const o = crest('m1920', 204, 226, 92, g);   // 139 high (226..365)
  enter(o, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const n = flat(pic('now', 50, 226, 104, g, { flat: true, fit: 'contain' }));   // 140 high (226..366)
  enter(n, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  tag('القديم 1920', 0, 382, T0(k) + 0.4, g, { css: 'left:258px;transform:translateX(-50%)' });
  tag('الحالي', 0, 382, T0(k) + 0.5, g, { css: 'left:102px;transform:translateX(-50%)' });
  scribble(sv, 250, 296, 66, 82, W(k, 3).s, { width: 3 });
  scribble(sv, 102, 296, 70, 82, W(k, 5).s, { width: 3 });
  sayN(k, 0, 5, { y: 132, size: 22, hero: { 3: 27, 5: 27 } });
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
