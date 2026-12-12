// Why the Champions League starball has EIGHT stars: 1992 rebrand of the European Cup, brief "eight star teams come
// together", Phil Clements (Design Bridge) mixed the EU flag stars with a football, "bodged them in", the prototype
// ball flew out of the window at the Gothenburg pitch ("we lost the ball but we won the pitch"), first match
// 25 Nov 1992 Rangers v Marseille at Ibrox, stars on the match ball since 2001. Engine 6, 12 Dec 2026.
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
const quote = (html, x, y, w, h, parent, size, color) => el('div', 'card tw', '<div dir="ltr" style="position:absolute;left:10px;right:10px;top:50%;transform:translateY(-50%);text-align:center;line-height:1.3;font-size:' + (size || 20) + 'px;font-weight:800;color:' + (color || '#EFF7F1') + '">' + html + '</div>', 'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent);
const STAR = (cx, cy, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1); } return d + 'Z'; };
const fillStar = (svg, cx, cy, r, color, t) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', STAR(cx, cy, r)); p.setAttribute('fill', color); svg.appendChild(p); tl.fromTo(p, { opacity: 0, scale: 0.2, transformOrigin: cx + 'px ' + cy + 'px' }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', immediateRender: true }, t); return p; };

// ================= 0 · HOOK — count the stars: eight =================
{
  const k = 0, g = group(0, T1(k) + 0.1), sv = svgLayer(g);
  tg(k, 0.0);
  const s = sprite('star', 40, 232, 150, g);   // ~149 high (232..381)
  tl.fromTo(s, { rotation: -8, scale: 1.05 }, { rotation: 4, scale: 1, duration: T1(k), ease: 'power1.out', immediateRender: true }, 0);
  const n = word('1', 234, 246, 104, W(k, 5).s - 0.1, { ltr: true, kash: false, w: 110, css: 'text-align:center;color:#2EE86B' });
  count(n, 1, 8, W(k, 5).s, Math.max(0.6, W(k, 6).s - W(k, 5).s + 0.2));
  tl.to(n, { scale: 1.15, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, W(k, 6).s + 0.1); cue(W(k, 6).s, 'impact', 0.4);
  scribble(sv, 115, 306, 82, 84, W(k, 1).s, { width: 3, color: GOLD });
  say(k, 0, 4, { y: 126, size: 25, hero: { 1: 32 } });
  say(k, 5, 7, { y: 440, size: 27, hero: { 6: 36 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 1 · 1992 — UEFA changes the European Cup =================
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const y = year('1992', 160, T0(k) + 0.05, 72);
  tl.to(y, { scale: 1.1, duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.out' }, W(k, 4).s);
  const c = pic('cup', 128, 262, 104, g, { fit: 'cover' });   // 138 high (262..400)
  enter(c, W(k, 5).s - 0.15, { y: 30, opacity: 0, scale: 0.8 }, 0.5, 'back.out(1.5)'); cue(W(k, 5).s, 'pop', 0.3); sweep(c, W(k, 6).s);
  bracket(sv, 120, 254, 120, 154, W(k, 7).s, { color: '#9BFFC2' });
  say(k, 5, 8, { y: 440, size: 26, hero: { 8: 33 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 2 · A new name — Champions League — needs a new logo =================
{
  const k = 2, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const l = sprite('logo', 120, 244, 120, g);   // 114 high (244..358)
  enter(l, W(k, 5).s - 0.15, { scale: 0.5, opacity: 0, rotationY: -40 }, 0.7, 'back.out(1.4)'); cue(W(k, 5).s, 'pop', 0.35);
  tag('UEFA Champions League', 0, 372, W(k, 2).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%);font-size:14px' });
  say(k, 0, 3, { y: 128, size: 28, hero: { 3: 35 } });
  say(k, 4, 6, { y: 440, size: 28, hero: { 6: 35 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 3 · The brief: eight star teams come together =================
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const q = quote('“eight star teams<br>come together”', 50, 196, 260, 78, g, 21, '#9BFFC2');
  enter(q, T0(k) + 0.1, { scale: 0.6, opacity: 0, rotation: -3 }, 0.5, 'back.out(1.7)'); cue(T0(k) + 0.15, 'pop', 0.3);
  for (let i = 0; i < 8; i++) { const t = W(k, 3).s - 0.05 + i * 0.09; fillStar(sv, 304 - i * 35, 330, 14, i === 7 ? '#2EE86B' : GOLD, t); if (i % 2 === 0) cue(t, 'tick', 0.25); }
  say(k, 0, 2, { y: 128, size: 30, hero: { 2: 36 } });
  say(k, 3, 6, { y: 440, size: 27, hero: { 5: 34 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, GOLD);
}

// ================= 4 · Phil Clements: the European flag + a football =================
{
  const k = 4, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  tag('Phil Clements · Design Bridge', 0, 222, W(k, 2).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%);font-size:14px' });
  const f = pic('flag', 212, 290, 116, g, { fit: 'cover' });   // 77 high (290..367)
  enter(f, W(k, 5).s - 0.15, { x: 40, opacity: 0, rotationY: 30 }, 0.55); cue(W(k, 5).s, 'pop', 0.3);
  const plus = word('+', 158, 296, 40, W(k, 7).s - 0.2, { ltr: true, kash: false, w: 40, css: 'text-align:center;color:#9BFFC2' });
  const b = pic('ball', 36, 276, 104, g, { fit: 'cover', css: 'border-radius:50%' });   // 104 (276..380)
  enter(b, W(k, 7).s - 0.1, { x: -40, opacity: 0, rotation: -90 }, 0.6, 'back.out(1.4)'); cue(W(k, 7).s, 'pop', 0.3);
  say(k, 0, 3, { y: 126, size: 25, hero: { 3: 31 } });
  say(k, 4, 8, { y: 440, size: 25, hero: { 6: 31 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15);
}

// ================= 5 · A star on every panel — the starball (full-bleed zoom) =================
{
  const k = 5;
  tg(k);
  const f = full('ball3', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.0, cx: 180, cy: 320, shade: 0.5 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.3, { x: 0.42, y: 0.42, z: 1.6, cy: 300, shade: 0.4 }, T1(k) - T0(k), 'power1.inOut');
  say(k, 0, 4, { y: 130, size: 27, hero: { 0: 34 }, bg: true });
  say(k, 5, 6, { y: 440, size: 30, hero: { 6: 38 }, bg: true });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 6 · The problem: you can't see eight stars at once =================
{
  const k = 6, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const s = sprite('star', 110, 222, 140, g);   // ~139 high (222..361)
  enter(s, T0(k) + 0.05, { scale: 0.6, opacity: 0 }, 0.5);
  tl.to(s, { rotation: 25, duration: T1(k) - T0(k), ease: 'none' }, T0(k));
  scribble(sv, 180, 292, 84, 84, W(k, 5).s - 0.05, { color: RED });
  tl.to(s, { x: -4, duration: 0.06, yoyo: true, repeat: 7, ease: 'none' }, W(k, 7).s);
  say(k, 0, 1, { y: 130, size: 32, hero: { 1: 38 } });
  say(k, 2, 8, { y: 440, size: 24, hero: { 5: 30 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, RED);
}

// ================= 7 · "I bodged them in" =================
{
  const k = 7, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const s = sprite('star', 140, 214, 80, g);   // ~79 high (214..293)
  enter(s, T0(k) + 0.05, { opacity: 0, scale: 0.6 }, 0.4);
  tl.to(s, { rotation: -20, duration: T1(k) - T0(k), ease: 'none' }, T0(k));
  const q = quote('“I bodged them in”', 50, 318, 260, 58, g, 24, GOLD);
  enter(q, W(k, 2).s - 0.1, { scale: 0.5, opacity: 0, rotation: -4 }, 0.5, 'back.out(1.8)'); cue(W(k, 2).s, 'pop', 0.35);
  say(k, 0, 1, { y: 130, size: 32, hero: { 1: 38 } });
  say(k, 2, 6, { y: 440, size: 26, hero: { 2: 33 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 8 · The prototype: a sprayed adidas ball with stars stuck on =================
{
  const k = 8, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const ball = el('div', '', '<svg width="150" height="150" viewBox="0 0 150 150"><circle cx="75" cy="75" r="73" fill="#F4F6F2"/></svg>', 'position:absolute;left:105px;top:212px;width:150px;height:150px;border-radius:50%;box-shadow:0 20px 40px rgba(0,0,0,0.5)', g);
  enter(ball, T0(k) + 0.05, { scale: 0.5, opacity: 0, rotation: -60 }, 0.6, 'back.out(1.5)');
  const sv = ball.querySelector('svg');
  [[75, 75, 26], [32, 40, 15], [118, 40, 15], [28, 112, 15], [122, 110, 15], [75, 135, 11], [75, 14, 10]].forEach((p, i) => { const t = W(k, 5).s - 0.1 + i * 0.1; fillStar(sv, p[0], p[1], p[2], '#0B2219', t); if (i % 2 === 0) cue(t, 'pop', 0.25); });
  tl.to(ball, { rotation: 30, duration: T1(k) - W(k, 5).s, ease: 'none' }, W(k, 5).s);
  tag('adidas', 0, 376, W(k, 4).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%);font-size:14px' });
  say(k, 0, 1, { y: 130, size: 32, hero: { 1: 38 } });
  say(k, 2, 7, { y: 440, size: 25, hero: { 7: 31 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 9 · At the pitch: a UEFA man played with it — out of the window! =================
{
  const k = 9, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  path(sv, 'M222 214 H328 V340 H222 Z M275 214 V340 M222 277 H328', T0(k) + 0.1, 0.7, { width: 3, color: '#9BFFC2' }); cue(T0(k) + 0.1, 'tick', 0.3);
  const s = sprite('star', 46, 300, 64, g);   // 64 high (300..364)
  enter(s, T0(k) + 0.2, { y: -40, opacity: 0 }, 0.5, 'bounce.out');
  tl.to(s, { y: -26, duration: 0.18, yoyo: true, repeat: 3, ease: 'power2.out' }, W(k, 4).s);
  tl.to(s, { x: 230, y: -60, rotation: 540, scale: 0.35, duration: 0.6, ease: 'power2.in' }, W(k, 6).s - 0.05); cue(W(k, 6).s - 0.05, 'whoosh', 0.5);
  tl.to(s, { opacity: 0, duration: 0.15 }, W(k, 6).s + 0.5);
  say(k, 0, 5, { y: 128, size: 25, hero: { 3: 31 } });
  say(k, 6, 8, { y: 440, size: 30, hero: { 8: 38 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 10 · "We lost the ball, but we won the pitch" =================
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const q = quote('“We lost the ball,<br>but we <span style="color:#2EE86B">won the pitch</span>”', 36, 214, 288, 92, g, 22);
  enter(q, W(k, 2).s - 0.15, { scale: 0.6, opacity: 0, rotation: 3 }, 0.5, 'back.out(1.7)'); cue(W(k, 2).s, 'pop', 0.35);
  tag('Phil Clements', 0, 322, W(k, 2).s + 0.3, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%);font-size:14px' });
  say(k, 0, 1, { y: 130, size: 30, hero: { 0: 36 } });
  say(k, 2, 6, { y: 440, size: 26, hero: { 5: 33 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, '#2EE86B');
}

// ================= 11 · First appearance: 25 Nov 1992, Rangers v Marseille at Ibrox (full-bleed) =================
{
  const k = 11;
  tg(k);
  const f = full('ibrox', T0(k) - 0.25, T1(k) + 0.3, { x: 0.45, y: 0.5, z: 1.0, cx: 180, cy: 320, shade: 0.55 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.3, { x: 0.55, y: 0.5, z: 1.15 }, T1(k) - T0(k), 'none');
  word('25 · 11 · 1992', 0, 272, 38, W(k, 2).s - 0.1, { ltr: true, kash: false, css: 'left:0;right:0;text-align:center' });
  tag('Rangers × Marseille · Ibrox', 0, 380, W(k, 5).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%);font-size:14px' });
  say(k, 0, 1, { y: 130, size: 30, hero: { 1: 36 }, bg: true });
  say(k, 5, 7, { y: 440, size: 28, hero: { 7: 34 }, bg: true });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 12 · Since 2001 the stars are on the match ball itself =================
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  year('2001', 186, W(k, 1).s - 0.1, 60);
  const b = pic('ball', 116, 270, 128, g, { fit: 'cover', css: 'border-radius:50%' });   // 128 (270..398)
  enter(b, W(k, 3).s - 0.1, { scale: 0.5, opacity: 0, rotation: 120 }, 0.7, 'back.out(1.4)'); cue(W(k, 3).s, 'pop', 0.35); sweep(b, W(k, 6).s);
  tl.to(b, { rotation: -20, duration: T1(k) - W(k, 3).s, ease: 'none' }, W(k, 3).s + 0.6);
  say(k, 3, 8, { y: 440, size: 25, hero: { 6: 31 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 13 · PAYOFF — eight squeezed stars, one of football's most famous logos =================
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const n = word('8', 24, 222, 112, W(k, 1).s - 0.1, { ltr: true, kash: false, w: 100, css: 'text-align:center;color:#2EE86B' });
  const s = sprite('star', 166, 214, 150, g);   // ~149 high (214..363)
  enter(s, T0(k) + 0.05, { x: 50, opacity: 0, scale: 0.8 }, 0.5);
  tl.to(s, { scale: 1.08, duration: 0.4, ease: 'back.out(2)' }, W(k, 6).s - 0.1); cue(W(k, 6).s, 'impact', 0.4);
  sayN(k, 0, 3, { y: 128, size: 27, hero: { 1: 34 } });
  say(k, 4, 8, { y: 440, size: 25, hero: { 6: 31 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, '#2EE86B');
}

// ================= 14 · YOUR CALL — the logo or the anthem? =================
{
  const k = 14, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const l = sprite('logo', 205, 250, 100, g);   // ~95 high (250..345)
  enter(l, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const note = el('div', '', '<svg width="90" height="96" viewBox="0 0 90 96"><path d="M30 76 V16 L78 6 V64" fill="none" stroke="#9BFFC2" stroke-width="6" stroke-linejoin="round"/><ellipse cx="20" cy="78" rx="14" ry="11" fill="#9BFFC2"/><ellipse cx="68" cy="66" rx="14" ry="11" fill="#9BFFC2"/></svg>', 'position:absolute;left:42px;top:252px;width:90px;height:96px', g);
  enter(note, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  tl.to(note, { y: -6, duration: 0.5, yoyo: true, repeat: 5, ease: 'sine.inOut' }, T0(k) + 0.7);
  tag('الشعار', 0, 386, W(k, 2).s - 0.1, g, { css: 'left:255px;transform:translateX(-50%);font-size:15px' });
  tag('النشيد', 0, 386, W(k, 4).s - 0.1, g, { css: 'left:87px;transform:translateX(-50%);font-size:15px' });
  scribble(sv, 255, 298, 70, 70, W(k, 2).s, { width: 3, color: '#2EE86B' });
  scribble(sv, 87, 300, 64, 68, W(k, 4).s, { width: 3, color: GOLD });
  say(k, 0, 4, { y: 128, size: 27, hero: { 2: 32, 4: 32 } });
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
