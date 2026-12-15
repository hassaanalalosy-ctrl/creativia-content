// Why Doctor Doom hides his face: Kirby's tiny scar, the 1964 clue (the mask had not cooled), Byrne 1985. Engine 6, 15 Dec 2026.
// Safe zones: nothing above y 124 but the brand row; text right edge <= 300 below y 320; text tops <= 486.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = 15;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const RED = '#FF6B6B', GOLD = '#FFC93C', YEL = '#FFE14D';
const flat = p => { const s = p.querySelector('.sweep'); if (s) s.remove(); return p; };
const sprite = (name, x, y, w, parent, o) => flat(pic(name, x, y, w, parent, Object.assign({ flat: true, fit: 'contain' }, o || {})));
const year = (text, y, t, size, o) => word(text, 0, y, size || 58, t, Object.assign({ ltr: true, kash: false, css: 'left:0;right:0;text-align:center' }, o || {}));
const quote = (html, x, y, w, h, parent, size, color) => el('div', 'card tw', '<div dir="ltr" style="position:absolute;left:10px;right:10px;top:50%;transform:translateY(-50%);text-align:center;line-height:1.3;font-size:' + (size || 20) + 'px;font-weight:800;color:' + (color || '#EFF7F1') + '">' + html + '</div>', 'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent);
const svgBox = (inner, x, y, w, h, parent, vb) => el('div', '', '<svg width="' + w + '" height="' + h + '" viewBox="' + (vb || ('0 0 ' + w + ' ' + h)) + '">' + inner + '</svg>', 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent);
const end = (k, g, how, color) => { tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); if (how === 'flash') flash(T1(k) - 0.1, color); else whip(T1(k) - 0.1); };


const cut = (f, t) => { fadeOut(f.L, t, 0.3); whip(t); };
const CENTER = 'left:50%;transform:translateX(-50%);font-size:14px';

// ===== 0 · HOOK — the mask fills the screen (film poster art), slow push into the eyes =====
{
  const k = 0; tg(k, 0.0);
  const f = full('mask', 0, T1(k) + 0.3, { x: 0.5, y: 0.45, z: 1.5, cx: 180, cy: 318, shade: 0.45 });
  camTo(f, 0, { x: 0.5, y: 0.42, z: 2.05, shade: 0.5 }, T1(k), 'power1.inOut');
  cue(W(k, 9).s, 'impact', 0.4);
  say(k, 0, 4, { y: 126, size: 27, hero: { 3: 34, 4: 34 }, bg: true });
  say(k, 5, 9, { y: 440, size: 26, hero: { 9: 35 }, bg: true });
  cut(f, T1(k) - 0.1);
}
// ===== 1 · 1962, Fantastic Four #5 =====
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g); tg(k);
  const c = pic('ff5', 186, 214, 144, g);   // ~204 high
  enter(c, T0(k) + 0.05, { x: 60, opacity: 0, rotationY: 30 }, 0.6); sweep(c, W(k, 5).s);
  const n = word('1962', 26, 284, 58, W(k, 1).s, { ltr: true, kash: false, w: 142, css: 'text-align:center' });
  count(n, 1900, 1962, W(k, 1).s, 1.1);
  const [cx, cy] = at(c, 0.73, 0.28); scribble(sv, cx, cy, 42, 30, W(k, 6).s, { width: 3, color: GOLD });
  say(k, 5, 7, { y: 128, size: 30, hero: { 6: 37, 7: 37 } });
  say(k, 8, 10, { y: 440, size: 27, hero: { 9: 33, 10: 33 } });
  end(k, g, 'flash');
}
// ===== 2 · Jack Kirby: like Death — armour, no mercy (full-bleed portrait) =====
{
  const k = 2; tg(k);
  const f = full('kirby', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.4, z: 1.0, cx: 180, cy: 290, shade: 0.5 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.3, { x: 0.5, y: 0.22, z: 1.4, cy: 300, shade: 0.55 }, T1(k) - T0(k), 'power1.inOut');
  tag('Jack Kirby', 0, 404, W(k, 1).s, TX, { ltr: true, css: CENTER });
  say(k, 0, 4, { y: 126, size: 26, hero: { 4: 34 }, bg: true });
  say(k, 5, 8, { y: 442, size: 27, hero: { 5: 33, 6: 33 }, bg: true });
  cut(f, T1(k) - 0.1);
}
// ===== 3 · 1964: the machine explodes (two original panels) =====
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const a = pic('lab', 206, 208, 126, g);   // ~204 high
  enter(a, W(k, 3).s - 0.3, { x: 60, opacity: 0, rotation: 5 }, 0.55, 'back.out(1.4)'); cue(W(k, 3).s, 'pop', 0.3);
  const b = pic('boom', 30, 220, 156, g);   // ~198 high
  enter(b, W(k, 6).s - 0.1, { scale: 1.6, opacity: 0, rotation: -6 }, 0.45, 'back.out(1.6)'); cue(W(k, 6).s, 'impact', 0.45);
  tl.to(g, { x: 6, duration: 0.05, yoyo: true, repeat: 7, ease: 'sine.inOut' }, W(k, 6).s);
  say(k, 0, 3, { y: 128, size: 28, hero: { 3: 35 } });
  say(k, 4, 8, { y: 442, size: 25, hero: { 6: 33 } });
  end(k, g, 'flash', '#FF8A3C');
}
// ===== 4 · "I'm ugly!" — he smashes the mirror =====
{
  const k = 4, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g); tg(k);
  const m = pic('mirror', 106, 206, 148, g);   // ~214 high
  enter(m, T0(k) + 0.05, { scale: 0.6, opacity: 0 }, 0.55, 'back.out(1.4)');
  tl.to(m, { scale: 1.05, duration: 1.6, ease: 'none' }, T0(k) + 0.7);
  path(sv, 'M98 300 L70 284 L78 312 L40 306', W(k, 5).s, 0.3, { width: 3, color: '#EFF7F1' });
  path(sv, 'M264 290 L292 270 L286 300 L324 296', W(k, 5).s + 0.05, 0.3, { width: 3, color: '#EFF7F1' });
  path(sv, 'M98 350 L66 356 L84 376 L52 392', W(k, 5).s + 0.1, 0.3, { width: 3, color: '#EFF7F1' });
  path(sv, 'M264 346 L296 348 L282 372 L316 384', W(k, 5).s + 0.15, 0.3, { width: 3, color: '#EFF7F1' });
  cue(W(k, 5).s, 'impact', 0.45);
  say(k, 0, 4, { y: 126, size: 26, hero: { 4: 35 } });
  say(k, 5, 6, { y: 446, size: 32, hero: { 6: 38 } });
  end(k, g, 'whip');
}
// ===== 5 · The mountains, the monks, the armour =====
{
  const k = 5, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const t = pic('tibet', 24, 204, 140, g);   // ~168 high
  enter(t, T0(k) + 0.05, { x: -50, opacity: 0, rotationY: -25 }, 0.55);
  const a = pic('armor', 150, 250, 166, g);   // ~177 high
  enter(a, W(k, 3).s - 0.15, { y: 60, opacity: 0, rotation: 5 }, 0.6, 'back.out(1.4)'); cue(W(k, 3).s, 'pop', 0.35); sweep(a, W(k, 6).s);
  say(k, 0, 1, { y: 130, size: 32, hero: { 1: 40 } });
  say(k, 2, 7, { y: 444, size: 25, hero: { 6: 32, 7: 32 } });
  end(k, g, 'flash');
}
// ===== 6 · Everybody imagined a ruined face (full-bleed comic) =====
{
  const k = 6; tg(k);
  const f = full('comic', T0(k) - 0.25, T1(k) + 0.3, { x: 0.36, y: 0.42, z: 1.05, cx: 180, cy: 310, shade: 0.4 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.3, { x: 0.25, y: 0.34, z: 1.7, shade: 0.5 }, T1(k) - T0(k), 'power1.inOut');
  say(k, 0, 1, { y: 128, size: 30, hero: { 1: 36 }, bg: true });
  say(k, 2, 4, { y: 442, size: 28, hero: { 3: 37 }, bg: true });
  cut(f, T1(k) - 0.1);
}
// ===== 7 · Kirby: just a small scar on the cheek (drawn diagram) =====
{
  const k = 7, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g); tg(k);
  const face = svgBox('<path d="M90 2 C30 4 6 60 4 200 H176 C174 60 150 4 90 2 Z" fill="#1F7A45"/><path d="M90 24 C50 26 36 62 36 108 C36 160 62 190 90 192 C118 190 144 160 144 108 C144 62 130 26 90 24 Z" fill="#0A2016"/><path d="M90 34 C58 36 46 66 46 108 C46 152 68 180 90 182 C112 180 134 152 134 108 C134 66 122 36 90 34 Z" fill="#F0C9A4"/><path d="M47 84 C50 44 72 34 90 34 C112 34 132 48 133 84 C122 62 106 56 88 58 C70 58 56 64 47 84 Z" fill="#4A2E1E"/><path d="M58 92 L82 98 M122 92 L98 98" stroke="#4A2E1E" stroke-width="5" stroke-linecap="round"/><circle cx="72" cy="107" r="5" fill="#0B1410"/><circle cx="108" cy="107" r="5" fill="#0B1410"/><path d="M90 110 L84 134 L93 135" stroke="#C08E66" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M76 156 Q90 150 104 156" stroke="#8A4A3A" stroke-width="4" fill="none" stroke-linecap="round"/>', 90, 212, 180, 200, g);
  enter(face, T0(k) + 0.05, { y: 40, opacity: 0, scale: 0.8 }, 0.6, 'back.out(1.4)');
  path(sv, 'M204 340 L214 356', W(k, 4).s, 0.3, { width: 4.5, color: '#C8202A', glow: false }); cue(W(k, 4).s, 'tick', 0.4);
  scribble(sv, 209, 348, 22, 20, W(k, 5).s + 0.1, { width: 3, color: '#2EE86B' });
  say(k, 0, 2, { y: 130, size: 30, hero: { 1: 37 } });
  say(k, 3, 8, { y: 442, size: 26, hero: { 4: 33, 5: 33 } });
  end(k, g, 'flash');
}
// ===== 8 · Kirby's own drawing without the mask: hiding it from himself (full-bleed) =====
{
  const k = 8; tg(k);
  const f = full('sketch', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.45, z: 1.0, cx: 180, cy: 320, shade: 0.35 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.3, { x: 0.46, y: 0.28, z: 1.45, cy: 300, shade: 0.4 }, T1(k) - T0(k), 'power1.inOut');
  tag('رسمة جاك كيربي', 0, 404, T0(k) + 0.5, TX, { css: CENTER });
  cue(W(k, 8).s, 'impact', 0.35);
  say(k, 0, 5, { y: 126, size: 25, hero: { 5: 32 }, bg: true });
  say(k, 6, 8, { y: 442, size: 29, hero: { 8: 38 }, bg: true });
  cut(f, T1(k) - 0.1);
}
// ===== 9 · Because Doom is vain (throne panel) =====
{
  const k = 9, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g); tg(k);
  const p = pic('throne', 24, 228, 312, g);   // ~164 high
  enter(p, T0(k) + 0.05, { y: 50, opacity: 0, rotationX: -30 }, 0.6); sweep(p, W(k, 2).s);
  path(sv, 'M130 222 L136 196 L156 212 L180 188 L204 212 L224 196 L230 222 Z', W(k, 2).s, 0.6, { width: 3, color: GOLD }); cue(W(k, 2).s, 'shimmer', 0.35);
  say(k, 0, 2, { y: 128, size: 30, hero: { 2: 38 } });
  say(k, 3, 8, { y: 436, size: 26, hero: { 7: 32, 8: 34 } });
  end(k, g, 'whip');
}
// ===== 10 · So who ruined his face? Back to the 1964 comic =====
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const c = pic('ffa2', 30, 210, 138, g);   // ~210 high
  enter(c, W(k, 4).s - 0.25, { x: -70, opacity: 0, rotation: -8 }, 0.6, 'back.out(1.3)'); cue(W(k, 4).s, 'whoosh-soft', 0.35);
  const q = word('؟', 230, 216, 110, W(k, 1).s, { kash: false, w: 70, css: 'text-align:center;color:#9BFFC2', out: W(k, 4).s - 0.25 });
  word('1964', 184, 288, 56, W(k, 5).s, { ltr: true, kash: false, w: 146, css: 'text-align:center' });
  say(k, 0, 3, { y: 128, size: 28, hero: { 2: 35 } });
  say(k, 4, 6, { y: 444, size: 27, hero: { 6: 33 } });
  end(k, g, 'flash');
}
// ===== 11 · The clue was printed there: "it has not completely cooled yet" =====
{
  const k = 11, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g); tg(k);
  const p = pic('forge', 80, 202, 200, g);   // ~218 high
  enter(p, T0(k) + 0.05, { scale: 0.7, opacity: 0 }, 0.6, 'back.out(1.3)');
  const [cx, cy] = at(p, 0.42, 0.115); scribble(sv, cx, cy, 40, 25, W(k, 4).s, { width: 3, color: RED });
  ['M64 400 q-12 -24 0 -48 t0 -48', 'M48 392 q-10 -20 0 -40 t0 -40', 'M298 400 q12 -24 0 -48 t0 -48', 'M314 392 q10 -20 0 -40 t0 -40'].forEach((d, i) => path(sv, d, W(k, 2).s + i * 0.08, 0.8, { width: 3, color: '#FF8A3C' }));
  say(k, 0, 5, { y: 126, size: 26, hero: { 5: 33 } });
  say(k, 6, 9, { y: 444, size: 29, hero: { 9: 37 } });
  end(k, g, 'whip');
}
// ===== 12 · 1985: John Byrne closes the loop — the hot mask burned him =====
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const b = pic('byrne', 206, 232, 126, g);   // ~129 high
  enter(b, W(k, 3).s - 0.2, { x: 50, opacity: 0, rotationY: 25 }, 0.55);
  tag('John Byrne', 0, 376, W(k, 4).s, TX, { ltr: true, css: 'left:269px;transform:translateX(-50%);font-size:13px' });
  const c = pic('ff278', 34, 214, 132, g);   // ~204 high
  enter(c, W(k, 5).s - 0.15, { x: -60, opacity: 0, rotation: -6 }, 0.6, 'back.out(1.4)'); cue(W(k, 5).s, 'pop', 0.3); sweep(c, W(k, 7).s);
  say(k, 0, 6, { y: 126, size: 23, hero: { 1: 28, 2: 28 } });
  say(k, 7, 10, { y: 442, size: 28, hero: { 9: 37 } });
  end(k, g, 'flash', '#FF6B3C');
}
// ===== 13 · PAYOFF — the mask that hides the wound made the wound =====
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g); tg(k);
  const a = pic('put', 196, 210, 138, g);   // ~194 high
  enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const b = pic('doom', 26, 210, 136, g);   // ~197 high
  enter(b, W(k, 5).s - 0.1, { scale: 1.5, opacity: 0 }, 0.5, 'back.out(1.5)'); cue(W(k, 5).s, 'impact', 0.45);
  path(sv, 'M190 306 H168 M175 299 L168 306 L175 313', W(k, 5).s - 0.2, 0.35, { width: 3.5, color: GOLD });
  say(k, 0, 4, { y: 126, size: 26, hero: { 1: 32, 4: 32 } });
  say(k, 5, 9, { y: 440, size: 26, hero: { 8: 33, 9: 33 } });
  end(k, g, 'flash', RED);
}
// ===== 14 · Now Downey wears it (full-bleed RDJ → iris → film poster) =====
{
  const k = 14; tg(k);
  const r = full('rdj', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.3, z: 1.0, cx: 180, cy: 300, shade: 0.35 });
  iris(r, T0(k) - 0.25, 180, 300, 0.7);
  camTo(r, T0(k) + 0.3, { x: 0.5, y: 0.28, z: 1.15 }, W(k, 4).s - T0(k), 'none');
  const f = full('film', W(k, 4).s - 0.3, T1(k) + 0.3, { x: 0.46, y: 0.2, z: 1.7, cx: 180, cy: 280, shade: 0.35 });
  iris(f, W(k, 4).s - 0.3, 180, 280, 0.6); cue(W(k, 4).s - 0.2, 'whoosh', 0.45);
  camTo(f, W(k, 4).s, { x: 0.48, y: 0.4, z: 1.05, cy: 300, shade: 0.45 }, T1(k) - W(k, 4).s, 'power1.out');
  say(k, 0, 3, { y: 126, size: 27, hero: { 1: 33, 2: 33 }, bg: true });
  say(k, 4, 7, { y: 442, size: 27, hero: { 6: 34 }, bg: true });
  fadeOut(r.L, T1(k) - 0.1, 0.3); cut(f, T1(k) - 0.1);
}
// ===== 15 · YOUR CALL — comic mask or film mask? =====
{
  const k = 15, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g); tg(k);
  const a = pic('mcomic', 188, 214, 146, g);   // ~165 high
  enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const b = pic('mfilm', 26, 214, 146, g);   // ~165 high
  enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  tag('الكومكس', 0, 396, W(k, 3).s - 0.1, g, { css: 'left:261px;transform:translateX(-50%);font-size:16px' });
  tag('الفيلم', 0, 396, W(k, 5).s - 0.1, g, { css: 'left:99px;transform:translateX(-50%);font-size:16px' });
  cue(W(k, 3).s, 'pop', 0.3); cue(W(k, 5).s, 'pop', 0.3);
  say(k, 0, 5, { y: 126, size: 27, hero: { 3: 32, 5: 32 } });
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
