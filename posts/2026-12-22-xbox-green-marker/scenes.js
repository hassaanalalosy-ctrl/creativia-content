// Why Xbox is green: Horace Luke's markers got taken, only green (and some blue) were left; blue = PlayStation, so green.
// Name = DirectX Box placeholder; the paid agency logo looked like the Heathrow Express X in green. Engine 6, 19 Dec 2026.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = 15;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const RED = '#FF5A5A', BLUE = '#2F7BEA', XG = '#5DC21E';
const year = (text, y, t, size, o) => word(text, 0, y, size || 58, t, Object.assign({ ltr: true, kash: false, css: 'left:0;right:0;text-align:center' }, o || {}));
const svgBox = (inner, x, y, w, h, parent, vb) => el('div', '', '<svg width="' + w + '" height="' + h + '" viewBox="' + (vb || ('0 0 ' + w + ' ' + h)) + '" style="overflow:visible">' + inner + '</svg>', 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent);
const end = (k, g, how, color) => { tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); if (how === 'flash') flash(T1(k) - 0.1, color); else whip(T1(k) - 0.1); };
const cut = (f, t) => { fadeOut(f.L, t, 0.3); whip(t); };
const plate = (k, a, b, o, br) => { const d = say(k, a, b, Object.assign({ bg: true }, o)); d.style.whiteSpace = 'nowrap'; const w = [...d.children]; (br || []).forEach(i => w[i].after(document.createElement('br'))); return d; };
const marks = g => { const v = svgLayer(g); v.parentElement.style.zIndex = 5; v.parentElement.style.transform = 'translateZ(1px)'; return v; };
const white = (p) => { p.style.background = '#F4F7FA'; p.querySelector('img').style.padding = '10px 14px'; p.querySelector('img').style.boxSizing = 'border-box'; return p; };

// a brush marker (viewBox 200x40, tip on the left)
const MARK = c => '<rect x="40" y="6" width="150" height="28" rx="7" fill="' + c + '"/><rect x="44" y="8" width="142" height="7" rx="3" fill="rgba(255,255,255,0.28)"/><rect x="150" y="6" width="40" height="28" rx="7" fill="rgba(0,0,0,0.32)"/><rect x="72" y="13" width="58" height="14" rx="3" fill="#F4F7FA"/><rect x="80" y="18" width="40" height="4" rx="2" fill="' + c + '"/><path d="M40 11 L22 15 L4 20 L22 25 L40 29 Z" fill="#23282B"/><path d="M22 16 L4 20 L22 24 Z" fill="' + c + '"/>';
const marker = (c, x, y, w, parent) => svgBox(MARK(c), x, y, w, w / 5, parent, '0 0 200 40');
// dollar bill (viewBox 120x56)
const BILL = '<rect x="1" y="1" width="118" height="54" rx="5" fill="#CFE8C9" stroke="#6E9A66" stroke-width="2"/><rect x="8" y="8" width="104" height="40" rx="3" fill="none" stroke="#8DB386" stroke-width="1.5"/><circle cx="60" cy="28" r="14" fill="#A9CFA2"/><text x="60" y="34" text-anchor="middle" font-family="Rubik" font-weight="800" font-size="20" fill="#2E5A2A">$</text>';

// ===== 0 · HOOK — the green jewel, huge; then the answer: a pen =====
{
  const k = 0; tg(k, 0.0);
  const f = full('console', 0, T1(k) + 0.3, { x: 0.65, y: 0.21, z: 2.6, cx: 180, cy: 300, shade: 0.35 });
  camTo(f, 0, { z: 2.9 }, W(k, 4).s, 'power1.out');
  camTo(f, W(k, 4).s, { z: 1.05, x: 0.6, y: 0.5, shade: 0.8 }, 0.9, 'power3.inOut');
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX);
  const m = marker(XG, 70, 282, 220, H);
  tl.fromTo(m, { x: 260, opacity: 0, rotation: -18 }, { x: 0, opacity: 1, rotation: -8, duration: 0.55, ease: 'back.out(1.5)', immediateRender: true }, W(k, 8).s - 0.12); cue(W(k, 8).s, 'impact', 0.5);
  tl.to(m, { rotation: -4, y: -6, duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, W(k, 8).s + 0.5);
  plate(k, 0, 3, { y: 124, size: 30, hero: { 3: 40 } }, [2]);
  plate(k, 4, 6, { y: 432, size: 23, out: W(k, 7).s - 0.34 });
  plate(k, 7, 8, { y: 432, size: 28, hero: { 8: 38 } });
  cut(f, T1(k) - 0.1);
}
// ===== 1 · 2000: Microsoft wants in, against Sony =====
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const n = year('2000', 128, T0(k) + 0.1, 64); count(n, 1990, 2000, T0(k) + 0.2, 1.1);
  const ms = el('div', 'solo', '<span class="wi" dir="ltr">Microsoft</span>', 'left:188px;width:148px;text-align:center;top:262px;font-size:28px', g);
  enter(ms, W(k, 2).s - 0.07, { x: 60, opacity: 0, filter: 'blur(8px)' }, 0.5); cue(W(k, 2).s, 'pop', 0.35);
  const vs = el('div', 'solo hero', '<span class="wi" dir="ltr">VS</span>', 'left:0;right:0;text-align:center;top:318px;font-size:30px', g);
  enter(vs, W(k, 7).s - 0.1, { scale: 2, opacity: 0 }, 0.4, 'back.out(1.8)');
  const ps = white(pic('pslogo', 30, 252, 148, g, { fit: 'contain', h: 52 })); enter(ps, W(k, 8).s - 0.1, { x: -70, opacity: 0 }, 0.5); cue(W(k, 8).s, 'pop', 0.35);
  tl.to(ms, { y: -4, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, W(k, 3).s);
  say(k, 0, 8, { y: 432, size: 22, hero: { 2: 26 } });
  end(k, g, 'whip');
}
// ===== 2 · The name was a placeholder: the DirectX box =====
{
  const k = 2, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const p = white(pic('directx', 40, 222, 280, g, { fit: 'contain', h: 116 })); enter(p, T0(k) + 0.05, { y: 50, opacity: 0, rotation: -3 }, 0.55, 'back.out(1.3)'); sweep(p, W(k, 3).s);
  tl.to(p, { scale: 0.8, y: -12, opacity: 0.55, duration: 0.45, ease: 'power3.inOut' }, W(k, 5).s - 0.3);
  const nm = el('div', 'solo', '<span class="wi" dir="ltr"><b style="color:#2EE86B;font-weight:800">DirectX</b> Box</span>', 'left:0;right:0;text-align:center;top:364px;font-size:40px', g);
  enter(nm, W(k, 5).s - 0.08, { x: 60, opacity: 0, filter: 'blur(10px)' }, 0.5); cue(W(k, 5).s, 'pop', 0.4);
  say(k, 0, 4, { y: 124, size: 27, hero: { 4: 33 } });
  end(k, g, 'flash');
}
// ===== 3 · Marketing hunted for a better name… every idea flopped =====
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const names = [['MAX', 244, 214], ['MIND', 132, 214], ['MARZ', 20, 214], ['VIC', 244, 300], ['MEGA', 132, 300], ['TSO', 20, 300]];
  names.forEach(([s, x, y], i) => {
    const d = el('div', 'solo', '<span class="wi" dir="ltr">' + s + '</span>', 'left:' + x + 'px;top:' + y + 'px;width:96px;text-align:center;font-size:30px', g);
    const t = W(k, 2).s + i * 0.16; enter(d, t, { y: 24, opacity: 0, filter: 'blur(8px)' }, 0.4); cue(t, 'tick', 0.3);
    tl.to(d.querySelector('.wi'), { color: RED, duration: 0.2 }, W(k, 9).s - 0.1 + i * 0.05);
    tl.to(d, { opacity: 0.4, rotation: i % 2 ? 6 : -6, y: 10, duration: 0.35, ease: 'power2.in' }, W(k, 9).s + i * 0.05);
  });
  cue(W(k, 9).s, 'impact', 0.4);
  say(k, 0, 5, { y: 124, size: 25, hero: { 5: 30 } });
  say(k, 6, 9, { y: 432, size: 27, hero: { 9: 34 } });
  end(k, g, 'whip');
}
// ===== 4 · So the placeholder stayed: Xbox =====
{
  const k = 4, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const big = el('div', 'solo hero', '<span class="wi" dir="ltr">Xbox</span>', 'left:0;right:0;text-align:center;top:228px;font-size:88px', g);
  tl.fromTo(big, { scale: 0.3, opacity: 0, filter: 'blur(12px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.55, ease: 'back.out(1.6)', immediateRender: true }, W(k, 3).s - 0.08); cue(W(k, 3).s, 'impact', 0.45);
  const d = pic('duke', 105, 344, 150, g); enter(d, T0(k) + 0.1, { y: 60, opacity: 0, rotation: 6 }, 0.55, 'back.out(1.4)');
  tl.to(d, { scale: 1.06, duration: T1(k) - T0(k) - 0.7, ease: 'none' }, T0(k) + 0.7);
  say(k, 0, 4, { y: 124, size: 28, hero: { 3: 34, 4: 34 } });
  end(k, g, 'flash');
}
// ===== 5–7 · The logo meeting: new markers… everyone takes one… green and some blue are left… blue = PlayStation =====
const COLS = [['#E8423F', 0], ['#F39A2B', 1], ['#F2D23C', 2], [XG, 3], ['#8E5BD8', 4], [BLUE, 5], ['#E85BA8', 6]];
{
  const g = group(T0(5) - 0.1, T1(7) + 0.1), sv = marks(g);
  // 5 · logo time: an empty logo, drawn as a sketch, waits for a colour
  const q = svgLayer(g); path(q, 'M180 214 A86 86 0 1 0 180.1 214', T0(5) + 0.1, 0.7, { width: 4, dash: '8 8', out: W(5, 7).s - 0.2 });
  const qm = svgBox('<text x="60" y="62" text-anchor="middle" dominant-baseline="central" font-family="Rubik" font-weight="800" font-size="84" fill="#9BFFC2">؟</text>', 120, 238, 120, 124, g); enter(qm, W(5, 1).s - 0.1, { scale: 1.8, opacity: 0, filter: 'blur(10px)' }, 0.5, 'back.out(1.6)'); fadeOut(qm, W(5, 7).s - 0.25, 0.25); cue(W(5, 1).s, 'pop', 0.35);
  const ms = COLS.map(([c, i]) => { const m = marker(c, 70, 196 + i * 26, 220, g); const t = W(5, 8).s - 0.1 + i * 0.09; tl.fromTo(m, { x: 240, opacity: 0, rotation: -10 }, { x: 0, opacity: 1, rotation: 0, duration: 0.5, ease: 'back.out(1.4)', immediateRender: true }, t); if (i % 2 === 0) cue(t, 'tick', 0.3); return m; });
  // 6 · everybody grabs one: they fly off, left to right of the stack, except green and blue
  const go = [0, 1, 2, 4, 6];
  go.forEach((i, j) => { const t = W(6, 0).s + j * 0.17; tl.to(ms[i], { x: -260 + (j % 2) * 40, y: -120 + j * 40, rotation: -40 + j * 18, opacity: 0, duration: 0.5, ease: 'power3.in' }, t); cue(t + 0.1, 'whoosh-soft', 0.3); });
  tl.to(ms[3], { y: 236 - (196 + 3 * 26), scale: 1.15, duration: 0.5, ease: 'back.out(1.4)' }, W(6, 6).s - 0.15); cue(W(6, 6).s, 'pop', 0.4);
  tl.to(ms[5], { y: 300 - (196 + 5 * 26), scale: 0.9, duration: 0.5, ease: 'back.out(1.4)' }, W(6, 8).s - 0.15); cue(W(6, 8).s, 'pop', 0.3);
  // 7 · blue is PlayStation's: shake, cross out, logo
  tl.to(ms[5], { x: 6, duration: 0.06, yoyo: true, repeat: 5 }, W(7, 0).s);
  path(sv, 'M86 292 L276 344 M276 292 L86 344', W(7, 1).s - 0.05, 0.3, { width: 7, color: RED }); cue(W(7, 1).s, 'impact', 0.45);
  tl.to(ms[5], { opacity: 0.35, duration: 0.3 }, W(7, 1).s + 0.2);
  const ps = white(pic('pslogo', 105, 354, 150, g, { fit: 'contain', h: 44 })); enter(ps, W(7, 4).s - 0.12, { y: 30, opacity: 0 }, 0.45); cue(W(7, 4).s, 'pop', 0.35);
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(7) - 0.15); whip(T1(7) - 0.1);
}
{ const k = 5; tg(k); say(k, 0, 3, { y: 124, size: 27, hero: { 3: 32 } }); say(k, 4, 9, { y: 432, size: 23, hero: { 8: 27 } }); }
{ const k = 6; tg(k); say(k, 0, 2, { y: 124, size: 28 }); say(k, 3, 8, { y: 432, size: 25, hero: { 6: 31 } }); }
{ const k = 7; tg(k); say(k, 0, 1, { y: 124, size: 32, hero: { 1: 38 } }); say(k, 2, 4, { y: 432, size: 27, hero: { 4: 32 } }); }
// ===== 8 · He drew in green — on paper, an X in green marker =====
{
  const k = 8, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  setBG(T0(k) - 0.2, 1, 0.45); setBG(T1(k) - 0.2, 0, 0.3);
  const X = 'M120 214 C150 250 200 312 244 372 M244 214 C206 262 164 318 116 372';
  path(sv, X, W(k, 0).s, 0.9, { width: 16, color: XG, glow: false, ease: 'power1.inOut' }); cue(W(k, 0).s, 'whoosh-soft', 0.4);
  const m = marker(XG, 120, 196, 150, g);
  tl.fromTo(m, { x: 120, y: 0, opacity: 0, rotation: -30 }, { x: 0, opacity: 1, duration: 0.3, immediateRender: true }, W(k, 0).s - 0.3);
  tl.to(m, { x: 128, y: 160, duration: 0.45, ease: 'none' }, W(k, 0).s);
  tl.to(m, { x: 0, y: 160, duration: 0.45, ease: 'none' }, W(k, 0).s + 0.45);
  tl.to(m, { x: 150, y: -40, opacity: 0, rotation: -50, duration: 0.45, ease: 'power2.in' }, W(k, 0).s + 1.0);
  say(k, 0, 1, { y: 124, size: 32, dark: true, hero: { 1: 40 } });
  say(k, 2, 5, { y: 432, size: 27, dark: true, hero: { 4: 33 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, XG);
}
// ===== 9 · Everyone loved it — the green stuck (the Duke's jewel) =====
{
  const k = 9; tg(k);
  const f = full('duke', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.0, cx: 180, cy: 300, shade: 0.45 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, W(k, 3).s - 0.2, { x: 0.5, y: 0.36, z: 2.6, shade: 0.3 }, T1(k) - W(k, 3).s + 0.2, 'power2.inOut'); cue(W(k, 4).s, 'impact', 0.45);
  plate(k, 0, 2, { y: 124, size: 27 });
  plate(k, 3, 4, { y: 432, size: 30, hero: { 3: 36, 4: 36 } });
  cut(f, T1(k) - 0.1);
}
// ===== 10 · Microsoft paid hundreds of thousands to an agency =====
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  [[212, 0], [124, 1], [36, 2]].forEach(([x, s]) => { for (let j = 0; j < 5; j++) { const b = svgBox(BILL, x, 352 - j * 22 - s * 10, 108, 50, g, '0 0 120 56'); const t = W(k, 3).s - 0.1 + s * 0.25 + j * 0.07; tl.fromTo(b, { y: -160, opacity: 0, rotation: (j % 2 ? 8 : -8) }, { y: 0, opacity: 1, rotation: (j % 2 ? 2 : -2), duration: 0.4, ease: 'back.out(1.3)', immediateRender: true }, t); if (j === 0) cue(t + 0.3, 'pop', 0.35); } });
  say(k, 0, 2, { y: 124, size: 27, hero: { 2: 32 } });
  say(k, 3, 8, { y: 432, size: 23, hero: { 3: 28, 4: 28 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.6); whip(T1(k) - 0.45);
}
// ===== 11 · The result? It looked like the Heathrow Express logo (zoom into the train) =====
{
  const k = 11; tg(k);
  const f = full('hextrain', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.0, cx: 180, cy: 300, shade: 0.5 });
  iris(f, T0(k) - 0.25, 180, 300, 0.75);
  camTo(f, W(k, 3).s, { x: 0.58, y: 0.43, z: 3.4, shade: 0.35 }, W(k, 6).s - W(k, 3).s + 0.2, 'power2.inOut');
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX); const sv = svgLayer(H);
  scribble(sv, 180, 300, 62, 62, W(k, 6).s + 0.1, {});
  plate(k, 0, 2, { y: 124, size: 27 });
  plate(k, 3, 7, { y: 432, size: 25, hero: { 6: 31 } }, [1]);
  cut(f, T1(k) - 0.1);
}
// ===== 12 · "This is just the Heathrow logo in green" — approved anyway =====
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const a = pic('hexlogo', 206, 214, 124, g, { fit: 'contain' }); a.style.background = '#0B1410'; enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const b = pic('hexlogo', 30, 214, 124, g, { fit: 'contain' }); b.style.background = '#0B1410'; b.querySelector('img').style.filter = 'hue-rotate(255deg) saturate(1.4) brightness(1.15)';
  enter(b, W(k, 6).s - 0.12, { x: -60, opacity: 0, scale: 0.8 }, 0.5, 'back.out(1.5)'); cue(W(k, 6).s, 'pop', 0.4);
  tag('Heathrow Express', 0, 350, T0(k) + 0.4, g, { ltr: true, css: 'left:268px;transform:translateX(-50%);font-size:12px' });
  tag('بس أخضر', 0, 350, W(k, 6).s + 0.1, g, { css: 'left:92px;transform:translateX(-50%);font-size:13px' });
  path(sv, 'M58 280 L82 304 L128 248', W(k, 7).s - 0.05, 0.35, { width: 7, color: MINT }); cue(W(k, 7).s, 'impact', 0.4);
  say(k, 0, 6, { y: 124, size: 23, hero: { 6: 28 } });
  say(k, 7, 8, { y: 432, size: 30, hero: { 7: 36 } });
  end(k, g, 'flash');
}
// ===== 13 · 2001 launch → green is Xbox's identity to this day =====
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const n = year('2001', 202, W(k, 2).s - 0.05, 50, { out: W(k, 5).s - 0.2 });
  const c = pic('box', 50, 276, 260, g); enter(c, T0(k) + 0.05, { x: 70, opacity: 0 }, 0.55);
  tl.to(c, { x: 244 - 50, y: 0, scale: 0.36, transformOrigin: '0% 0%', duration: 0.6, ease: 'power3.inOut' }, W(k, 5).s - 0.3);
  const x3 = pic('x360', 145, 236, 70, g, { flat: true }); enter(x3, W(k, 6).s - 0.1, { y: 40, opacity: 0 }, 0.5); cue(W(k, 6).s, 'pop', 0.3);
  const x1 = pic('xone', 22, 256, 112, g, { flat: true }); enter(x1, W(k, 7).s - 0.1, { x: -50, opacity: 0 }, 0.5); cue(W(k, 7).s, 'pop', 0.3);
  tag('2001', 0, 372, W(k, 6).s, g, { ltr: true, css: 'left:292px;transform:translateX(-50%)' });
  tag('2005', 0, 372, W(k, 6).s + 0.1, g, { ltr: true, css: 'left:180px;transform:translateX(-50%)' });
  tag('2013', 0, 372, W(k, 7).s, g, { ltr: true, css: 'left:78px;transform:translateX(-50%)' });
  say(k, 0, 4, { y: 124, size: 26 });
  say(k, 5, 10, { y: 432, size: 23, hero: { 6: 28 } });
  end(k, g, 'whip');
}
// ===== 14 · PAYOFF — the most famous colour in games came from the pen nobody wanted =====
{
  const k = 14; tg(k);
  const f = full('console', T0(k) - 0.25, T1(k) + 0.3, { x: 0.62, y: 0.45, z: 1.0, cx: 180, cy: 300, shade: 0.55 });
  iris(f, T0(k) - 0.25, 180, 300, 0.8); camTo(f, T0(k), { x: 0.65, y: 0.30, z: 3.0, shade: 0.3 }, T1(k) - T0(k), 'power1.inOut'); cue(T0(k), 'riser', 0.3);
  plate(k, 0, 3, { y: 124, size: 25, hero: { 1: 30, 2: 30 } });
  plate(k, 4, 8, { y: 432, size: 27, hero: { 6: 35 } });
  cue(W(k, 6).s, 'impact', 0.5);
  cut(f, T1(k) - 0.1);
}
// ===== 15 · YOUR CALL — green or blue? =====
{
  const k = 15, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const a = pic('box', 196, 250, 140, g); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const b = white(pic('pslogo', 24, 264, 140, g, { fit: 'contain', h: 56 })); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  word('أخضر', 0, 352, 30, W(k, 4).s, { kash: false, css: 'left:196px;width:140px;text-align:center', from: 1.3 });
  word('أزرق', 0, 352, 30, W(k, 7).s, { hero: false, css: 'left:24px;width:140px;text-align:center;color:#5B9BFF', from: 1.3 });
  tl.to(a, { scale: 1.08, duration: 0.3, ease: 'back.out(2)' }, W(k, 4).s); tl.to(a, { scale: 1, duration: 0.3 }, W(k, 6).s); tl.to(b, { scale: 1.08, duration: 0.3, ease: 'back.out(2)' }, W(k, 7).s);
  cue(W(k, 4).s, 'pop', 0.3); cue(W(k, 7).s, 'pop', 0.3);
  say(k, 0, 7, { y: 124, size: 25, hero: { 4: 30 } });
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
