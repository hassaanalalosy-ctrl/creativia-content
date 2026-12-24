// Why Brazil wears yellow: the white shirt died at the Maracanazo (1950); a 1953 newspaper contest asked for the four
// flag colours; a 19-year-old Uruguay fan, Aldyr Schlee, drew the canarinho. Engine 6, 24 Dec 2026.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = 15;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const RED = '#FF5A5A', YEL = '#FFD43B', BGR = '#1FA34A', BBL = '#2A5DB0', UYB = '#7EC8F5';
const year = (text, y, t, size, o) => word(text, 0, y, size || 58, t, Object.assign({ ltr: true, kash: false, css: 'left:0;right:0;text-align:center' }, o || {}));
const svgBox = (inner, x, y, w, h, parent, vb) => el('div', '', '<svg width="' + w + '" height="' + h + '" viewBox="' + (vb || ('0 0 ' + w + ' ' + h)) + '" style="overflow:visible">' + inner + '</svg>', 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent);
const end = (k, g, how, color) => { tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); if (how === 'flash') flash(T1(k) - 0.1, color); else whip(T1(k) - 0.1); };
const cut = (f, t) => { fadeOut(f.L, t, 0.3); whip(t); };
const plate = (k, a, b, o, br) => { const d = say(k, a, b, Object.assign({ bg: true }, o)); d.style.whiteSpace = 'nowrap'; const w = [...d.children]; (br || []).forEach(i => w[i] && w[i].after(document.createElement('br'))); return d; };
const lines = (d, br) => { d.style.whiteSpace = 'nowrap'; const w = [...d.children]; (br || []).forEach(i => w[i] && w[i].after(document.createElement('br'))); return d; };
const marks = g => { const v = svgLayer(g); v.parentElement.style.zIndex = 5; v.parentElement.style.transform = 'translateZ(1px)'; return v; };
const big = (text, y, t, size, parent, color, o) => { const n = el('div', 'solo hero', '<span class="wi" dir="ltr"' + (color ? ' style="color:' + color + ';text-shadow:0 2px 16px rgba(0,0,0,0.6)"' : '') + '>' + esc(text) + '</span>', 'left:0;right:0;text-align:center;top:' + y + 'px;font-size:' + size + 'px;' + ((o && o.css) || ''), parent); enter(n, t, { scale: 1.6, opacity: 0, filter: 'blur(10px)' }, 0.45, 'back.out(1.5)'); return n; };
// a t-shirt (viewBox 40x40)
const SHIRT = (body, collar) => '<path d="M13 4 L3 10 L7 17 L11 15 L11 37 L29 37 L29 15 L33 17 L37 10 L27 4 Q20 10 13 4Z" fill="' + body + '" stroke="rgba(0,0,0,0.25)" stroke-width="1"/><path d="M13 4 Q20 10 27 4" stroke="' + collar + '" stroke-width="3" fill="none"/>';
// a newspaper (viewBox 150x110)
const NEWS = '<rect x="1" y="1" width="148" height="108" rx="4" fill="#ECE6D6"/><rect x="10" y="10" width="130" height="16" fill="#23282B"/><rect x="10" y="34" width="62" height="66" fill="#C9C0AA"/>' + [36, 48, 60, 72, 84, 96].map(y => '<rect x="80" y="' + y + '" width="60" height="5" rx="2" fill="#9C9480"/>').join('');
// Argentina flag (viewBox 150x96)
const ARG = '<rect width="150" height="96" rx="4" fill="#FFFFFF"/><rect width="150" height="32" rx="4" fill="#74ACDF"/><rect y="64" width="150" height="32" rx="4" fill="#74ACDF"/><rect y="28" width="150" height="8" fill="#74ACDF"/><rect y="60" width="150" height="8" fill="#74ACDF"/><rect y="32" width="150" height="32" fill="#FFFFFF"/><circle cx="75" cy="48" r="9" fill="#F6B40E" stroke="#85340A" stroke-width="1"/>';

// ===== 0 · HOOK — today's yellow shirt, then the forgotten white one =====
{
  const k = 0; tg(k, 0.0);
  const f = full('match', 0, T1(k) + 0.3, { x: 0.52, y: 0.5, z: 1.8, cx: 180, cy: 300, shade: 0.3 });
  camTo(f, 0, { z: 2.1 }, W(k, 4).s, 'power1.out');
  camTo(f, W(k, 4).s - 0.1, { z: 1.4, shade: 0.72 }, 0.8, 'power3.inOut');
  plate(k, 0, 3, { y: 124, size: 29, hero: { 3: 38 } }, [1]);
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX);
  const s = pic('shirt50', 100, 240, 160, H); enter(s, W(k, 4).s - 0.1, { x: 120, opacity: 0, rotation: 8 }, 0.6); cue(W(k, 4).s, 'whoosh-soft', 0.35);
  tl.to(s, { rotation: -2, duration: 1.4, ease: 'sine.inOut' }, W(k, 5).s);
  plate(k, 4, 7, { y: 432, size: 27, hero: { 7: 38 } }, [1]);
  cue(W(k, 7).s, 'impact', 0.45);
  cut(f, T1(k) - 0.1);
}
// ===== 1 · 1950: Brazil hosts the World Cup =====
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const n = year('1950', 140, T0(k) + 0.1, 64); count(n, 1930, 1950, T0(k) + 0.2, 1.1);
  const fl = pic('flagbr', 90, 244, 180, g); enter(fl, W(k, 4).s - 0.1, { x: 70, opacity: 0, rotationY: -40 }, 0.6); cue(W(k, 4).s, 'pop', 0.35);
  tl.to(fl, { rotationY: 8, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 1 }, W(k, 5).s);
  sweep(fl, W(k, 6).s);
  say(k, 4, 7, { y: 432, size: 27, hero: { 6: 32, 7: 32 } });
  end(k, g, 'whip');
}
// ===== 2 · The last match: ~200,000 people in the Maracanã =====
{
  const k = 2; tg(k);
  const f = full('maraca', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.45, z: 1.0, cx: 180, cy: 300, shade: 0.55 });
  iris(f, T0(k) - 0.25, 180, 300, 0.75);
  camTo(f, T0(k), { x: 0.45, y: 0.5, z: 1.35 }, T1(k) - T0(k), 'power1.inOut');
  plate(k, 0, 1, { y: 124, size: 28 });
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX);
  const c = big('0', 236, W(k, 2).s - 0.1, 60, H); count(c, 0, 200000, W(k, 2).s, 1.4, v => '~' + Math.round(v).toLocaleString('en-US'));
  cue(W(k, 5).s, 'applause', 0.3);
  plate(k, 2, 7, { y: 432, size: 25, hero: { 7: 32 } }, [3]);
  cut(f, T1(k) - 0.1);
}
// ===== 3 · Brazil only needs a draw — and scores first =====
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const board = el('div', 'card holder', '', 'position:absolute;left:30px;top:224px;width:300px;height:116px;border-radius:18px;background:rgba(255,255,255,0.07);outline:1px solid rgba(255,255,255,0.18)', g);
  enter(board, T0(k) + 0.05, { y: 40, opacity: 0, scale: 0.9 }, 0.5);
  const br = pic('flagbr', 202, 30, 80, board, { h: 56 }); const uy = pic('flaguy', 18, 30, 80, board, { h: 56 });
  enter(br, T0(k) + 0.2, { x: 40, opacity: 0 }, 0.45); enter(uy, T0(k) + 0.3, { x: -40, opacity: 0 }, 0.45);
  const sb = el('div', 'solo hero', '<span class="wi" dir="ltr">0</span>', 'left:156px;width:30px;text-align:center;top:28px;font-size:46px', board);
  const su = el('div', 'solo', '<span class="wi" dir="ltr">0</span>', 'left:114px;width:30px;text-align:center;top:28px;font-size:46px;color:#EFF7F1', board);
  fade(sb, T0(k) + 0.35); fade(su, T0(k) + 0.35);
  tl.to(sb, { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1 }, W(k, 3).s);
  count(sb, 0, 1, W(k, 6).s - 0.05, 0.2); tl.fromTo(sb, { scale: 1.8 }, { scale: 1, duration: 0.5, ease: 'back.out(2)', immediateRender: false }, W(k, 6).s - 0.05); cue(W(k, 6).s, 'impact', 0.5);
  say(k, 0, 3, { y: 124, size: 28, hero: { 3: 36 } });
  say(k, 4, 6, { y: 432, size: 28, hero: { 6: 36 } });
  end(k, g, 'flash', YEL);
}
// ===== 4 · Uruguay turns it around: 2-1 (Ghiggia's goal, full screen) =====
{
  const k = 4; tg(k);
  const f = full('goal', T0(k) - 0.2, T1(k) + 0.3, { x: 0.78, y: 0.5, z: 1.3, cx: 180, cy: 300, shade: 0.58 });
  clipIn(f, T0(k) - 0.2, [60, 220, 240, 180, 14], 0.6);
  camTo(f, T0(k) + 0.4, { x: 0.84, y: 0.55, z: 1.6 }, T1(k) - T0(k), 'power1.inOut');
  plate(k, 0, 2, { y: 124, size: 29, hero: { 1: 36 } });
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX);
  big('2 – 1', 250, W(k, 4).s - 0.1, 64, H, UYB); cue(W(k, 4).s, 'impact', 0.55);
  plate(k, 3, 5, { y: 432, size: 28, hero: { 4: 36, 5: 36 } });
  tl.to(f.L, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, UYB);
}
// ===== 5 · Silence: the Maracanazo (paper break, the Uruguay team of 1950) =====
{
  const k = 5, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  setBG(T0(k) - 0.2, 1, 0.45); setBG(T1(k) - 0.25, 0, 0.3);
  const p = pic('uru', 30, 228, 300, g); enter(p, T0(k) + 0.05, { y: 60, opacity: 0, rotation: -5 }, 0.6, 'back.out(1.2)');
  tl.to(p, { rotation: -1.5, scale: 1.04, duration: T1(k) - T0(k), ease: 'none' }, T0(k) + 0.6);
  bracket(sv, 22, 220, 316, 185, W(k, 4).s - 0.05, { color: BBL, width: 3 });
  say(k, 0, 2, { y: 124, size: 30, dark: true, hero: { 2: 38 } });
  say(k, 3, 4, { y: 432, size: 28, dark: true, hero: { 4: 32 }, out: W(k, 5).s - 0.3 });
  say(k, 5, 7, { y: 432, size: 28, dark: true, hero: { 6: 36 } });
  cue(W(k, 6).s, 'impact', 0.45);
  end(k, g, 'whip');
}
// ===== 6 · The white shirt is blamed: no flag colours =====
{
  const k = 6, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const s = pic('shirt50', 162, 232, 160, g); enter(s, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const fl = pic('flagbr', 16, 270, 92, g); enter(fl, W(k, 5).s - 0.1, { x: -50, opacity: 0 }, 0.45); cue(W(k, 5).s, 'pop', 0.35);
  const ne = el('div', 'solo', '<span class="wi" dir="ltr" style="color:#FF5A5A">≠</span>', 'left:122px;width:28px;text-align:center;top:280px;font-size:40px', g);
  enter(ne, W(k, 6).s - 0.08, { scale: 2, opacity: 0 }, 0.4, 'back.out(1.8)'); cue(W(k, 6).s, 'impact', 0.45);
  tl.to(s, { x: -3, duration: 0.05, yoyo: true, repeat: 5 }, W(k, 0).s + 0.1);
  say(k, 0, 2, { y: 124, size: 29, hero: { 2: 36 } });
  say(k, 3, 6, { y: 432, size: 28, hero: { 6: 34 } });
  end(k, g, 'flash');
}
// ===== 7 · 1953: a newspaper launches a contest =====
{
  const k = 7, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const n = year('1953', 140, T0(k) + 0.1, 64, { out: W(k, 5).s - 0.3 }); count(n, 1950, 1953, T0(k) + 0.2, 0.9);
  tl.to(n, { scale: 1.12, y: 40, duration: W(k, 5).s - T0(k) - 1.2, ease: 'sine.inOut' }, T0(k) + 0.9);
  const sh0 = svgBox(SHIRT('#FFFFFF', '#2A5DB0'), 145, 250, 70, 70, g, '0 0 40 40'); enter(sh0, T0(k) + 1.0, { scale: 0.3, opacity: 0 }, 0.5, 'back.out(1.6)'); tl.to(sh0, { rotation: 8, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, T0(k) + 1.5); tl.to(sh0, { opacity: 0, scale: 0.4, duration: 0.3 }, W(k, 5).s - 0.35);
  [[34, 214, -7], [190, 222, 6], [112, 262, -1]].forEach(([x, y, r], i) => { const p = svgBox(NEWS, x, y, 136, 100, g, '0 0 150 110'); const t = W(k, 5).s - 0.1 + i * 0.16; tl.fromTo(p, { y: -140, opacity: 0, rotation: r * 3 }, { y: 0, opacity: 1, rotation: r, duration: 0.5, ease: 'back.out(1.3)', immediateRender: true }, t); cue(t + 0.3, 'tick', 0.3); });
  const sh = svgBox(SHIRT('#FFFFFF', '#9BFFC2'), 150, 150, 60, 60, g, '0 0 40 40'); enter(sh, W(k, 8).s - 0.1, { scale: 0.2, opacity: 0, rotation: -30 }, 0.5, 'back.out(1.8)'); cue(W(k, 8).s, 'pop', 0.35);
  tag('Correio da Manhã', 0, 380, W(k, 5).s + 0.3, g, { ltr: true, css: 'left:0;right:0;margin:auto;width:max-content' });
  say(k, 5, 9, { y: 432, size: 26, hero: { 7: 32 } });
  end(k, g, 'whip');
}
// ===== 8 · The rule: the four colours of the flag =====
{
  const k = 8, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const fl = pic('flagbr', 110, 196, 140, g); enter(fl, T0(k) + 0.1, { y: -30, opacity: 0 }, 0.5);
  [BGR, YEL, BBL, '#FFFFFF'].forEach((c, i) => { const d = el('div', 'tile', '', 'position:absolute;top:318px;left:' + (262 - i * 64) + 'px;width:46px;height:46px;border-radius:50%;background:' + c + ';box-shadow:0 8px 20px rgba(0,0,0,0.45)', g); const t = W(k, 4).s + i * 0.22; enter(d, t, { scale: 0, opacity: 0 }, 0.45, 'back.out(2)'); cue(t, 'pop', 0.3); });
  say(k, 0, 2, { y: 124, size: 28, hero: { 0: 34 } });
  say(k, 3, 5, { y: 432, size: 28, hero: { 5: 36 } });
  end(k, g, 'flash', YEL);
}
// ===== 9 · ~300 entries — one winner, a 19-year-old illustrator =====
{
  const k = 9, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const cols = [[BGR, '#FFFFFF'], ['#FFFFFF', BGR], [BBL, YEL], [YEL, BBL], ['#FFFFFF', BBL], [BGR, YEL]];
  const tiles = []; let i = 0;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
    const win = r === 1 && c === 2; const cc = win ? [YEL, BGR] : cols[(r * 6 + c * 5) % cols.length];
    const x = 290 - c * 50, y = 196 + r * 54; const s = svgBox(SHIRT(cc[0], cc[1]), x, y, 44, 44, g, '0 0 40 40');
    const t = T0(k) + 0.1 + i * 0.06; enter(s, t, { scale: 0.2, opacity: 0, y: 20 }, 0.35, 'back.out(1.8)'); if (i % 3 === 0) cue(t, 'tick', 0.2);
    tiles.push([s, win, x, y]); i++;
  }
  const cnt = big('0', 124, W(k, 1).s - 0.1, 44, g); count(cnt, 0, 300, W(k, 1).s, 1.1, v => '~' + Math.round(v));
  tl.to(cnt, { opacity: 0, duration: 0.25 }, W(k, 4).s - 0.3);
  tiles.forEach(([s, win, x, y]) => { if (win) { tl.to(s, { scale: 1.9, duration: 0.5, ease: 'back.out(1.8)', transformOrigin: '50% 50%' }, W(k, 4).s); } else tl.to(s, { opacity: 0.15, duration: 0.4 }, W(k, 4).s); });
  cue(W(k, 4).s, 'shimmer', 0.4);
  say(k, 0, 3, { y: 432, size: 27, hero: { 2: 33 }, out: W(k, 4).s - 0.3 });
  lines(say(k, 4, 9, { y: 432, size: 25, hero: { 8: 32 } }), [2]);
  end(k, g, 'whip');
}
// ===== 10 · Aldyr Schlee's design: yellow, green trim, blue shorts =====
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const p = pic('shirt58', 176, 200, 150, g, { h: 190, pos: '50% 8%' }); enter(p, W(k, 3).s - 0.1, { x: 60, opacity: 0 }, 0.55); cue(W(k, 3).s, 'pop', 0.35); sweep(p, W(k, 5).s);
  tag('Aldyr Schlee', 16, 206, W(k, 1).s, g, { ltr: true });
  bracket(sv, 206, 194, 90, 54, W(k, 6).s, { color: MINT, width: 3 });
  const sh = svgBox('<path d="M4 2 H44 L46 30 L28 30 L24 14 L20 30 L2 30 Z" fill="' + BBL + '" stroke="rgba(255,255,255,0.4)" stroke-width="1"/>', 50, 300, 56, 40, g, '0 0 48 32');
  enter(sh, W(k, 8).s - 0.1, { x: -40, opacity: 0 }, 0.45); cue(W(k, 8).s, 'pop', 0.3);
  say(k, 0, 2, { y: 124, size: 30, hero: { 1: 36, 2: 36 } });
  lines(say(k, 3, 9, { y: 432, size: 25, hero: { 5: 31 } }), [2]);
  end(k, g, 'flash', YEL);
}
// ===== 11 · TWIST — Aldyr supports Uruguay =====
{
  const k = 11, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const fl = pic('flaguy', 70, 220, 220, g); enter(fl, W(k, 2).s - 0.12, { scale: 1.5, opacity: 0, filter: 'blur(10px)' }, 0.55, 'back.out(1.4)'); cue(W(k, 3).s, 'impact', 0.55); tl.to(fl, { scale: 1.1, duration: 0.25, yoyo: true, repeat: 1 }, W(k, 4).s);
  tl.to(fl, { rotationY: 10, duration: 1, ease: 'sine.inOut', yoyo: true, repeat: 1 }, W(k, 4).s);
  say(k, 0, 1, { y: 124, size: 30, hero: { 1: 38 } });
  say(k, 2, 4, { y: 432, size: 29, hero: { 4: 36 } });
  end(k, g, 'flash', UYB);
}
// ===== 12 · The fan of the team that broke their hearts designed their shirt (Uruguay 1950, full screen) =====
{
  const k = 12; tg(k);
  const f = full('uru', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.0, cx: 180, cy: 300, shade: 0.6 });
  iris(f, T0(k) - 0.25, 180, 300, 0.75);
  camTo(f, T0(k), { x: 0.4, y: 0.4, z: 1.3, shade: 0.5 }, T1(k) - T0(k), 'power1.inOut');
  plate(k, 0, 5, { y: 124, size: 26, hero: { 1: 32 } }, [2]);
  plate(k, 6, 9, { y: 432, size: 27, hero: { 9: 34 } }, [1]);
  cue(W(k, 9).s, 'impact', 0.45);
  cut(f, T1(k) - 0.1);
}
// ===== 13 · Five World Cups in the yellow era — the five stars =====
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const p = pic('cbf', 128, 204, 104, g, { fit: 'contain', css: 'background:#0B1410' }); enter(p, T0(k) + 0.05, { y: 40, opacity: 0 }, 0.55);
  const n = el('div', 'solo hero', '<span class="wi" dir="ltr">0</span>', 'left:254px;width:80px;text-align:center;top:250px;font-size:64px', g);
  enter(n, W(k, 6).s - 0.1, { scale: 1.6, opacity: 0 }, 0.4); count(n, 0, 5, W(k, 6).s, 0.7, v => Math.round(v) + '×'); cue(W(k, 6).s, 'impact', 0.5);
  tl.to(p, { scale: 1.08, duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.out' }, W(k, 6).s + 0.1);
  say(k, 0, 1, { y: 124, size: 30, hero: { 1: 34 } });
  say(k, 2, 7, { y: 432, size: 26, hero: { 6: 34 } });
  end(k, g, 'whip');
}
// ===== 14 · PAYOFF — the most famous shirt was born from the biggest loss =====
{
  const k = 14; tg(k);
  const f = full('match', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.45, z: 1.0, cx: 180, cy: 300, shade: 0.6 });
  iris(f, T0(k) - 0.25, 180, 300, 0.8); camTo(f, T0(k), { x: 0.52, y: 0.5, z: 1.9, shade: 0.45 }, T1(k) - T0(k), 'power1.inOut'); cue(T0(k), 'riser', 0.3);
  plate(k, 0, 4, { y: 124, size: 26, hero: { 2: 32 } }, [2]);
  plate(k, 5, 8, { y: 432, size: 28, hero: { 8: 36 } });
  cue(W(k, 8).s, 'impact', 0.5);
  cut(f, T1(k) - 0.1);
}
// ===== 15 · YOUR CALL — Brazil or Argentina? =====
{
  const k = 15, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const a = pic('flagbr', 196, 236, 140, g); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const b = svgBox(ARG, 24, 240, 140, 90, g, '0 0 150 96'); b.className = 'tile'; enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  word('البرازيل', 0, 362, 26, W(k, 2).s, { kash: false, hero: false, css: 'left:196px;width:140px;text-align:center;color:' + YEL, from: 1.3 });
  word('الأرجنتين', 0, 362, 26, W(k, 4).s, { kash: false, hero: false, css: 'left:24px;width:140px;text-align:center;color:' + UYB, from: 1.3 });
  tl.to(a, { scale: 1.08, duration: 0.3, ease: 'back.out(2)' }, W(k, 2).s); tl.to(a, { scale: 1, duration: 0.3 }, W(k, 4).s - 0.1); tl.to(b, { scale: 1.08, duration: 0.3, ease: 'back.out(2)' }, W(k, 4).s);
  cue(W(k, 2).s, 'pop', 0.3); cue(W(k, 4).s, 'pop', 0.3);
  say(k, 0, 4, { y: 124, size: 28 });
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
