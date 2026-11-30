// Why the Coca-Cola bottle has ribs: 1915 brief, imitators, Root Glass, the library, the cocoa pod, Earl Dean's sketch,
// the too-wide prototype, the patent (16 Nov 1915) and the 1961 trademark. Directed beats (engine 6), Nov 30 2026.
// Safe zones: nothing above y 124 but the brand row; text right edge <= 300 below y 320; text tops <= 486.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const ringMark = (x, y, w, h) => ({ x, y, html: '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" style="overflow:visible"></svg>' });
const ringIn = (f, i, rx, ry, t, o) => { const s = f.marks[i].n.querySelector('svg'), w = +s.getAttribute('width'), h = +s.getAttribute('height'); return scribble(s, w / 2, h / 2, rx, ry, t, Object.assign({ width: 3 }, o || {})); };
const sayN = (k, a, b, o) => { const d = say(k, a, b, o); d.style.whiteSpace = 'nowrap'; return d; };
const ns = p => { p.querySelectorAll('.sweep').forEach(x => x.remove()); return p; };
const RED = '#FF5A5F', CREAM = '#FFF3D6';
// a plain straight-sided soda bottle (1900s) centred on cx, from top y0, height h
const plainBottle = (cx, y0, h) => { const nw = h * 0.07, bw = h * 0.16, sh = y0 + h * 0.36, nk = y0 + h * 0.22; return 'M' + (cx - nw) + ' ' + y0 + ' H' + (cx + nw) + ' V' + nk + ' C' + (cx + nw) + ' ' + (nk + 18) + ' ' + (cx + bw) + ' ' + (sh - 14) + ' ' + (cx + bw) + ' ' + sh + ' V' + (y0 + h) + ' H' + (cx - bw) + ' V' + sh + ' C' + (cx - bw) + ' ' + (sh - 14) + ' ' + (cx - nw) + ' ' + (nk + 18) + ' ' + (cx - nw) + ' ' + nk + ' Z'; };
const LOGO_H = r => Math.round(r * 192.94 / 615.08);

// ================= 0 · HOOK — the ribs you have seen a thousand times =================
{
  const k = 0;
  textGroup(k, 0.0);
  const f = full('coke', 0, T1(k) + 0.25, { x: 0.5, y: 0.82, z: 1.9, cx: 180, cy: 330, shade: 0.55 }, [ringMark(0.5, 0.86, 260, 160)]);
  camTo(f, 0, { z: 2.0 }, W(k, 5).s - 0.3, 'none');
  ringIn(f, 0, 92, 52, W(k, 1).s + 0.05, { width: 3.5, out: W(k, 5).s - 0.3 });
  camTo(f, W(k, 5).s - 0.3, { x: 0.5, y: 0.5, z: 1.0, cy: 320 }, 1.0, 'expo.inOut'); cue(W(k, 5).s - 0.25, 'whoosh', 0.4);
  sayN(k, 0, 1, { y: 136, size: 30, bg: true, hero: { 1: 40 }, out: W(k, 5).s - 0.3 });
  sayN(k, 2, 4, { y: 208, size: 24, bg: true, out: W(k, 5).s - 0.3 });
  say(k, 5, 9, { y: 420, size: 24, bg: true, hero: { 8: 32, 9: 32 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 1 · 1915 — everyone copies Coca-Cola =================
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1);
  textGroup(k);
  ghost('1915', -10, 150, 150, T0(k), T1(k) - 0.3, g);
  word('1915', 0, 150, 64, W(k, 1).s - 0.05, { ltr: true, css: 'left:0;right:0;text-align:center' });
  const lw = 250, lg = ns(pic('logo', 55, 262, lw, g, { flat: true, h: LOGO_H(lw), fit: 'contain' }));
  enter(lg, T0(k) + 0.15, { x: 80, opacity: 0, filter: 'blur(8px)' }, 0.6); cue(T0(k) + 0.2, 'pop', 0.3);
  // copies peel off the real logo
  [[-22, 0.45], [-44, 0.28], [-66, 0.16]].forEach(([dx, op], j) => {
    const c = ns(pic('logo', 55, 262, lw, g, { flat: true, h: LOGO_H(lw), fit: 'contain', css: 'filter:grayscale(0.6)' }));
    tl.fromTo(c, { x: 0, y: 0, opacity: 0 }, { x: dx * 0.6, y: 18 + j * 16, opacity: op, duration: 0.5, ease: 'expo.out', immediateRender: true }, W(k, 6).s + j * 0.12);
  });
  say(k, 4, 7, { y: 400, size: 24, hero: { 6: 32 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 2 · KOKE, TOKA-COLA, KOKA-NOLA — and every bottle looked the same =================
{
  const k = 2, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  textGroup(k);
  const xs = [266, 170, 74], wi = [0, 1, 3], names = ['Koke', 'Toka-Cola', 'Koka-Nola'];
  xs.forEach((cx, j) => {
    path(sv, plainBottle(cx, 150, 190), W(k, wi[j]).s - 0.15, 0.55, { width: 2.6 });
    tag(names[j], cx - (j === 0 ? 24 : 40), 368, W(k, wi[j]).s - 0.05, TX, { ltr: true, css: 'width:' + (j === 0 ? 30 : 62) + 'px;text-align:center' });
    cue(W(k, wi[j]).s, 'pop', 0.3);
  });
  // "every bottle the same": brackets snap around all three
  bracket(sv, 30, 136, 280, 214, W(k, 7).s - 0.1, { len: 16, width: 2.4 });
  say(k, 5, 8, { y: 410, size: 24, hero: { 7: 30, 8: 30 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 3 · THE BRIEF — know it by touch in the dark, even broken =================
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  textGroup(k);
  const dark = el('div', '', '', 'position:absolute;inset:0;background:radial-gradient(circle at 50% 52%,rgba(0,0,0,0) 0,rgba(0,0,0,0.85) 150px)', g);
  tl.fromTo(dark, { opacity: 0 }, { opacity: 1, duration: 0.6, immediateRender: true }, W(k, 4).s - 0.2);
  path(sv, 'M170 222 H190 V244 C190 254 214 266 214 292 C214 312 204 322 204 338 C204 354 214 364 214 386 H146 C146 364 156 354 156 338 C156 322 146 312 146 292 C146 266 170 254 170 244 Z', T0(k) + 0.1, 0.9, { width: 2.4, dash: '6 6' });
  { const q = el('div', '', '?', 'position:absolute;left:0;right:0;top:270px;text-align:center;font-size:40px;font-weight:800;color:#9BFFC2', g); fade(q, T0(k) + 0.5, 0.4); }
  // broken: cracks run through the outline
  path(sv, 'M120 340 L156 334 L172 356 L212 346 L244 366', W(k, 7).s - 0.05, 0.25, { color: '#FFFFFF', width: 2.2 });
  path(sv, 'M172 356 L166 374 L184 384', W(k, 7).s + 0.1, 0.2, { color: '#FFFFFF', width: 2 }); cue(W(k, 7).s, 'impact', 0.4);
  say(k, 0, 4, { y: 128, size: 23, hero: { 3: 30, 4: 32 } });
  say(k, 5, 9, { y: 410, size: 24, hero: { 7: 32 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 4 · A SMALL GLASS COMPANY IN INDIANA sends two people to the library =================
{
  const k = 4, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  textGroup(k);
  ghost('ROOT', -30, 170, 120, T0(k), T1(k) - 0.3, g);
  path(sv, 'M180 268 C160 240 158 220 180 208 C202 220 200 240 180 268 Z M180 220 a7 7 0 1 0 0.1 0', T0(k) + 0.15, 0.6, { width: 3 });
  tag('The Root Glass Company · Terre Haute, Indiana', 0, 282, W(k, 2).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  // two people walk off (right → left) towards the library
  const ppl = el('div', '', '', 'position:absolute;left:0;top:0;width:360px;height:640px', g); const sp = svgLayer(ppl);
  [170, 200].forEach((x, j) => path(sp, 'M' + x + ' 330 a8 8 0 1 0 0.1 0 M' + x + ' 346 V372 M' + (x - 11) + ' 356 H' + (x + 11) + ' M' + x + ' 372 L' + (x - 9) + ' 392 M' + x + ' 372 L' + (x + 9) + ' 392', W(k, 5).s - 0.1 + j * 0.12, 0.45, { width: 2.6 }));
  tl.to(ppl, { x: -110, duration: SC[k].dur - (W(k, 7).s - T0(k)), ease: 'power1.inOut' }, W(k, 7).s);
  path(sv, 'M40 352 h40 v38 h-40 z M60 352 v38', W(k, 8).s - 0.15, 0.4, { width: 2.4 });   // a book at the end of the road
  say(k, 0, 3, { y: 128, size: 24, hero: { 1: 32 } });
  say(k, 4, 8, { y: 416, size: 23, hero: { 8: 30 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15);
}

// ================= 5-7 · THE ENCYCLOPEDIA (paper break) → the cocoa pod → nothing to do with Coca-Cola =================
{
  setBG(T0(5) - 0.35, 1, 0.45); flash(T0(5) - 0.35, CREAM);
  const g = group(T0(5) - 0.1, T1(7) + 0.1);
  // 5: the Britannica (1913 advert) — the book they opened
  const b = pic('brit', 40, 216, 280, g, { h: 177 });
  enter(b, T0(5) + 0.05, { x: 90, rotation: 6, opacity: 0 }, 0.6, 'back.out(1.3)');
  tl.to(b, { x: -60, rotation: -8, scale: 0.6, opacity: 0, duration: 0.5, ease: 'power2.in' }, T0(6) - 0.2);
  // 6: the cocoa pod plate takes its place
  const p = pic('pod', 95, 172, 170, g, { h: 245 });
  enter(p, T0(6) + 0.05, { x: 100, rotationY: -25, opacity: 0, scale: 0.9 }, 0.7); sweep(p, W(6, 4).s);
  cue(W(6, 5).s, 'shimmer', 0.35);
  // 7: pod moves aside, the Coca-Cola logo arrives: ≠
  tl.to(p, { x: 82, scale: 0.75, duration: 0.6, ease: 'expo.inOut' }, T0(7) - 0.1);
  const lw = 130, lg = ns(pic('logo', 12, 272, lw, g, { flat: true, h: LOGO_H(lw), fit: 'contain' }));
  enter(lg, W(7, 5).s - 0.1, { x: -50, opacity: 0 }, 0.5);
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(7) - 0.2);
  setBG(T1(7) - 0.3, 0, 0.4);
}
{ const k = 5; textGroup(k); say(k, 0, 4, { y: 124, size: 23, dark: true, hero: { 4: 30 } }); say(k, 5, 7, { y: 410, size: 24, dark: true, hero: { 7: 30 } }); }
{ const k = 6; textGroup(k); say(k, 0, 3, { y: 120, size: 22, dark: true }); say(k, 4, 5, { y: 432, size: 30, dark: true, hero: { 5: 40 } }); }
{
  const k = 7; textGroup(k);
  word('≠', 164, 262, 34, W(k, 4).s - 0.05, { hero: false, css: 'color:' + RED + ';text-shadow:none' });
  say(k, 0, 5, { y: 430, size: 24, dark: true, hero: { 4: 30 } });
  cue(W(k, 4).s, 'impact', 0.3);
}

// ================= 8 · THE SHAPE — curved, with long ribs (full-bleed plate) =================
{
  const k = 8;
  textGroup(k);
  const f = full('pod', T0(k) - 0.3, T1(k) + 0.3, { x: 0.21, y: 0.42, z: 1.45, cx: 140, cy: 300, shade: 0.35 }, [ringMark(0.21, 0.42, 300, 460)]);
  iris(f, T0(k) - 0.3, 180, 300, 0.7); whip(T0(k) - 0.3);
  camTo(f, T0(k) + 0.4, { z: 1.55 }, SC[k].dur - 0.4, 'none');
  ringIn(f, 0, 82, 150, W(k, 3).s - 0.1, { width: 3, out: W(k, 5).s - 0.2 });
  sayN(k, 0, 2, { y: 136, size: 26, bg: true, hero: { 2: 32 } });
  say(k, 3, 6, { y: 420, size: 24, bg: true, hero: { 3: 30, 5: 30 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3);
}

// ================= 9 · EARL R. DEAN draws it, stays up all night making the mould =================
{
  const k = 9, g = group(T0(k) - 0.15, T1(k) + 0.1), sv = svgLayer(g);
  textGroup(k);
  const s = pic('sketch', 186, 140, 140, g, { h: 292 });
  enter(s, T0(k) - 0.1, { x: 0, opacity: 0, filter: 'blur(10px)', scale: 1.08 }, 0.6);
  tl.to(s, { scale: 1.04, duration: SC[k].dur, ease: 'none' }, T0(k) + 0.5);
  say(k, 0, 3, { x: 20, w: 144, y: 150, size: 22, hero: { 2: 30 } });
  path(sv, 'M118 246 a20 20 0 1 0 22 26 a16 16 0 1 1 -22 -26 Z', W(k, 5).s - 0.1, 0.5, { width: 2.6 });   // a moon
  say(k, 4, 8, { x: 20, w: 144, y: 300, size: 20, hero: { 5: 26, 8: 26 } });
  tag('Earl R. Dean · 1915', 20, 452, W(k, 2).s + 0.2, TX, { ltr: true });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 10 · THE FIRST ONE: too wide in the middle, wobbles on the line =================
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  textGroup(k);
  const pw = 140, ph = 323, p = pic('proto', 20, 136, pw, g, { h: ph });
  enter(p, T0(k) + 0.05, { x: -60, opacity: 0, rotationY: 20 }, 0.6);
  const ym = 136 + 0.46 * ph, yb = 136 + 0.9 * ph;
  path(sv, 'M28 ' + ym + ' H152 M38 ' + (ym - 8) + ' L28 ' + ym + ' L38 ' + (ym + 8) + ' M142 ' + (ym - 8) + ' L152 ' + ym + ' L142 ' + (ym + 8), W(k, 4).s - 0.1, 0.4, { color: RED, width: 3 });
  path(sv, 'M54 ' + yb + ' H126', W(k, 5).s, 0.35, { width: 3 });
  // the wobble on the conveyor
  path(sv, 'M14 472 H200', W(k, 9).s - 0.2, 0.4, { width: 3, dash: '10 7' });
  tl.fromTo(p, { rotation: 0 }, { rotation: 5, duration: 0.18, yoyo: true, repeat: 5, ease: 'sine.inOut', immediateRender: false, transformOrigin: '50% 100%' }, W(k, 7).s);
  cue(W(k, 7).s, 'tick', 0.3);
  say(k, 0, 5, { x: 190, w: 112, y: 150, size: 21, hero: { 4: 26, 5: 28 } });
  say(k, 6, 10, { x: 190, w: 110, y: 340, size: 19, hero: { 9: 23, 10: 23 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 11 · SLIMMED — the patent, 16 November 1915 =================
{
  const k = 11;
  textGroup(k);
  const f = full('patent', T0(k) - 0.2, T1(k) + 0.3, { x: 0.5, y: 0.34, z: 1.35, cx: 180, cy: 300, shade: 0.6 }, [ringMark(0.83, 0.12, 200, 80)]);
  clipIn(f, T0(k) - 0.2, [110, 160, 140, 300, 18], 0.7);
  camTo(f, T0(k) + 0.5, { z: 1.45 }, W(k, 2).s - T0(k) - 0.6, 'none');
  camTo(f, W(k, 2).s - 0.2, { x: 0.83, y: 0.12, z: 2.6, cy: 280 }, 0.9, 'expo.inOut'); cue(W(k, 2).s - 0.15, 'whoosh', 0.4);
  ringIn(f, 0, 88, 26, W(k, 5).s, { width: 3, color: '#0F7A3A' });
  sayN(k, 0, 1, { y: 420, size: 28, bg: true, hero: { 0: 34 }, out: W(k, 2).s - 0.3 });
  say(k, 2, 5, { y: 420, size: 22, bg: true, out: W(k, 6).s - 0.3 });
  say(k, 6, 8, { y: 420, size: 24, bg: true, hero: { 7: 30, 8: 30 }, out: T1(k) - 0.45 });
  fadeOut(f.L, T1(k) - 0.1, 0.3); flash(T1(k) - 0.1);
}

// ================= 12 · 1961 — the shape itself becomes a trademark =================
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1);
  textGroup(k);
  const p = pic('prod', 172, 160, 160, g, { h: 240 });
  enter(p, T0(k) + 0.05, { x: 80, opacity: 0, rotationY: -20 }, 0.6); sweep(p, T0(k) + 0.6);
  tl.to(p, { scale: 1.05, duration: SC[k].dur, ease: 'none' }, T0(k) + 0.6);
  word('1961', 18, 210, 48, W(k, 3).s - 0.05, { ltr: true });
  word('®', 50, 292, 60, W(k, 8).s - 0.05, { ltr: true }); cue(W(k, 8).s, 'shimmer', 0.4);
  say(k, 5, 9, { y: 440, size: 22, hero: { 8: 28, 9: 28 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 13 · THE LESSON — the world's most famous bottle came from a cocoa picture =================
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  textGroup(k);
  const c = pic('coke', 40, 190, 120, g, { h: 180 });
  enter(c, T0(k) + 0.05, { x: -50, opacity: 0, rotationY: 20 }, 0.6);
  const p = pic('pod', 205, 190, 120, g, { h: 173 });
  enter(p, W(k, 4).s - 0.1, { x: 50, opacity: 0, rotationY: -20 }, 0.6); sweep(p, W(k, 5).s);
  path(sv, 'M196 280 H168 M176 272 L168 280 L176 288', W(k, 6).s - 0.1, 0.35, { width: 2.8 });
  say(k, 0, 3, { y: 128, size: 24, hero: { 1: 30 } });
  say(k, 4, 7, { y: 404, size: 24, hero: { 6: 32 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15);
}

// ================= 14 · YOUR CALL =================
{
  const k = 14;
  textGroup(k);
  const f = full('coke', T0(k) - 0.2, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.0, cx: 180, cy: 320, shade: 0.5 });
  fade(f.L, T0(k) - 0.2, 0.35);
  camTo(f, T0(k), { z: 1.15 }, SC[k].dur, 'none');
  sayN(k, 0, 2, { y: 136, size: 28, bg: true, hero: { 2: 36 } });
  const yes = word('إي', 0, 404, 40, W(k, 3).s - 0.05, { css: 'left:auto;right:70px' }); yes.classList.add('dk');
  word('لو', 150, 412, 26, W(k, 4).s - 0.05, { hero: false });
  const no = word('لا', 60, 404, 40, W(k, 5).s - 0.05, { hero: false, css: 'color:' + RED }); no.classList.add('dk');
  tl.to(TX, { opacity: 0, filter: 'blur(6px)', duration: 0.35, ease: 'power2.in' }, T1(k) - 0.4);
  fadeOut(f.L, T1(k) - 0.35, 0.45);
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
