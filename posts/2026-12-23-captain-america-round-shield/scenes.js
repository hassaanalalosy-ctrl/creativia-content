// Why Captain America's shield is round: the first shield (Captain America Comics #1, Dec 1940) was a triangle;
// MLJ's earlier hero The Shield (Pep Comics #1, Jan 1940) wore the same shape, MLJ objected, Timely made it round in #2.
// Then Archie took The Shield's cover (1943) and MLJ became Archie Comics. Engine 6, 20 Dec 2026.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = 13;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const RED = '#E8423F', BLUE = '#2F5FB8';
const year = (text, y, t, size, o) => word(text, 0, y, size || 58, t, Object.assign({ ltr: true, kash: false, css: 'left:0;right:0;text-align:center' }, o || {}));
const svgBox = (inner, x, y, w, h, parent, vb) => el('div', '', '<svg width="' + w + '" height="' + h + '" viewBox="' + (vb || ('0 0 ' + w + ' ' + h)) + '" style="overflow:visible">' + inner + '</svg>', 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent);
const end = (k, g, how, color) => { tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); if (how === 'flash') flash(T1(k) - 0.1, color); else whip(T1(k) - 0.1); };
const cut = (f, t) => { fadeOut(f.L, t, 0.3); whip(t); };
const plate = (k, a, b, o, br) => { const d = say(k, a, b, Object.assign({ bg: true }, o)); d.style.whiteSpace = 'nowrap'; const w = [...d.children]; (br || []).forEach(i => w[i].after(document.createElement('br'))); return d; };
const marks = g => { const v = svgLayer(g); v.parentElement.style.zIndex = 5; v.parentElement.style.transform = 'translateZ(1px)'; return v; };

// the FIRST shield (1940): a heater shield — blue chief with stars, red and white stripes (viewBox 100x120)
let _hid = 0;
const HEATER = () => { const id = 'hs' + (_hid++); const st = (x, y, r) => { let p = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; p += (i ? 'L' : 'M') + (x + rr * Math.cos(a)).toFixed(1) + ' ' + (y + rr * Math.sin(a)).toFixed(1); } return '<path d="' + p + 'Z" fill="#F4F7FA"/>'; };
  let s = '<defs><clipPath id="' + id + '"><path d="M6 6 H94 V52 C94 86 72 106 50 116 C28 106 6 86 6 52 Z"/></clipPath></defs><g clip-path="url(#' + id + ')"><rect x="0" y="0" width="100" height="120" fill="#F4F7FA"/>';
  for (let i = 0; i < 7; i++) if (i % 2 === 0) s += '<rect x="' + (6 + i * 12.6) + '" y="36" width="12.6" height="90" fill="' + RED + '"/>';
  s += '<rect x="0" y="0" width="100" height="36" fill="' + BLUE + '"/>' + st(26, 19, 9) + st(50, 19, 9) + st(74, 19, 9) + '</g>';
  return s + '<path d="M6 6 H94 V52 C94 86 72 106 50 116 C28 106 6 86 6 52 Z" fill="none" stroke="#0B1410" stroke-width="3"/>'; };
const heater = (x, y, w, parent) => svgBox(HEATER(), x, y, w, w * 1.2, parent, '0 0 100 120');
const OUTLINE = 'M6 6 H94 V52 C94 86 72 106 50 116 C28 106 6 86 6 52 Z';
const nosweep = p => { const s = p.querySelector('.sweep'); if (s) s.remove(); return p; };
const round = (x, y, w, parent) => nosweep(pic('capshield', x, y, w, parent, { flat: true, fit: 'contain', h: w, css: 'border-radius:50%' }));

// ===== 0 · HOOK — the round shield we all know… it started as a TRIANGLE =====
{
  const k = 0, g = group(0, T1(k) + 0.1); tg(k, 0.0);
  const r = round(85, 226, 190, g);
  tl.fromTo(r, { rotation: -25, scale: 0.92 }, { rotation: 0, scale: 1, duration: W(k, 4).s, ease: 'power2.out', immediateRender: true }, 0);
  const sv = marks(g); path(sv, 'M180 223 A98 98 0 1 0 180.1 223', W(k, 4).s - 0.1, 0.5, { width: 3, out: W(k, 5).s }); cue(W(k, 4).s, 'pop', 0.35);
  // the circle squeezes away and the 1940 triangle takes its place
  tl.to(r, { scaleX: 0, rotation: 15, opacity: 0, duration: 0.35, ease: 'power3.in' }, W(k, 5).s);
  const h = heater(105, 224, 150, g);
  tl.fromTo(h, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.6)', immediateRender: true }, W(k, 5).s + 0.33);
  tl.to(h, { rotation: -4, y: -4, duration: 0.7, yoyo: true, repeat: 1, ease: 'sine.inOut' }, W(k, 7).s);
  cue(W(k, 7).s, 'impact', 0.5);
  plate(k, 0, 4, { y: 120, size: 27, hero: { 4: 34 } }, [1]);
  plate(k, 5, 7, { y: 432, size: 30, hero: { 7: 40 } });
  end(k, g, 'flash');
}
// ===== 1 · End of 1940: Joe Simon & Jack Kirby draw a new hero =====
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const n = year('1940', 112, T0(k) + 0.1, 64, { out: W(k, 5).s - 0.3 }); count(n, 1930, 1940, T0(k) + 0.2, 1.2);
  const s = pic('simon', 190, 210, 140, g, { h: 164, pos: '50% 30%' }); enter(s, W(k, 5).s - 0.12, { x: 60, opacity: 0, rotation: 4 }, 0.55);
  const kb = pic('kirby', 30, 210, 140, g, { h: 164, pos: '50% 25%' }); enter(kb, W(k, 7).s - 0.12, { x: -60, opacity: 0, rotation: -4 }, 0.55);
  tag('Joe Simon', 0, 394, W(k, 6).s, g, { ltr: true, css: 'left:260px;transform:translateX(-50%)' });
  tag('Jack Kirby', 0, 394, W(k, 8).s, g, { ltr: true, css: 'left:100px;transform:translateX(-50%)' });
  cue(W(k, 5).s, 'pop', 0.3); cue(W(k, 7).s, 'pop', 0.3);
  tl.to([s, kb], { y: -6, duration: 0.8, yoyo: true, repeat: 1, ease: 'sine.inOut' }, W(k, 9).s);
  say(k, 5, 11, { y: 112, size: 24, hero: { 10: 30, 11: 30 }, out: null });
  say(k, 0, 4, { y: 440, size: 22 });
  end(k, g, 'whip');
}
// ===== 2 · Captain America #1: wears the flag, carries a TRIANGLE shield (zoom into it) =====
{
  const k = 2; tg(k);
  const f = full('cap1', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 0.62, cx: 180, cy: 300, shade: 0.35 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, W(k, 4).s - 0.2, { x: 0.79, y: 0.6, z: 1.5, shade: 0.25 }, 1.1, 'power2.inOut');
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX); const sv = svgLayer(H);
  scribble(sv, 180, 300, 66, 80, W(k, 7).s - 0.1, {}); cue(W(k, 7).s, 'impact', 0.4);
  plate(k, 0, 3, { y: 112, size: 26, hero: { 0: 30, 1: 30 } });
  plate(k, 4, 7, { y: 440, size: 26, hero: { 7: 34 } });
  cut(f, T1(k) - 0.1);
}
// ===== 3 · But a year earlier, MLJ had a hero called THE SHIELD (Pep Comics #1) =====
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const p = pic('pep1', 115, 190, 130, g); enter(p, T0(k) + 0.05, { x: -80, opacity: 0, rotation: -6 }, 0.6); sweep(p, W(k, 8).s);
  tag('Jan 1940', 0, 398, W(k, 2).s, g, { ltr: true, css: 'left:180px;transform:translateX(-50%)' });
  tl.to(p, { scale: 1.05, duration: T1(k) - T0(k) - 0.6, ease: 'none' }, T0(k) + 0.6);
  say(k, 0, 2, { y: 112, size: 24 });
  plate(k, 3, 10, { y: 436, size: 22, hero: { 10: 30 } }, [3]);
  end(k, g, 'whip');
}
// ===== 4 · …and his costume is the SAME shape as Cap's shield =====
{
  const k = 4, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const a = pic('pep1', 210, 200, 118, g, { h: 190, pos: '29% 44%' }); a.querySelector('img').style.transform = 'scale(2.2)'; a.querySelector('img').style.transformOrigin = '29% 44%';
  const b = pic('cap1', 32, 200, 118, g, { h: 190, pos: '79% 60%' }); b.querySelector('img').style.transform = 'scale(2.4)'; b.querySelector('img').style.transformOrigin = '79% 60%';
  enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, W(k, 4).s - 0.12, { x: -60, opacity: 0 }, 0.5); cue(W(k, 4).s, 'pop', 0.35);
  path(sv, 'M168 286 L192 286 M168 300 L192 300', W(k, 6).s - 0.1, 0.3, { width: 5, color: GREEN }); cue(W(k, 6).s, 'impact', 0.45);
  tag('MLJ · 1940', 0, 402, T0(k) + 0.3, g, { ltr: true, css: 'left:266px;transform:translateX(-50%)' });
  tag('Timely · 1941', 0, 402, W(k, 4).s, g, { ltr: true, css: 'left:94px;transform:translateX(-50%)' });
  say(k, 0, 6, { y: 112, size: 24, hero: { 2: 30, 3: 30 } });
  end(k, g, 'flash');
}
// ===== 5 · MLJ objected: "This is a copy!" (red stamp) =====
{
  const k = 5, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const p = pic('pep1', 108, 196, 144, g, { h: 205 }); enter(p, T0(k) + 0.05, { y: 40, opacity: 0 }, 0.5);
  tl.to(p, { x: -4, duration: 0.05, yoyo: true, repeat: 7 }, W(k, 5).s);
  const st = svgBox('<rect x="4" y="4" width="192" height="64" rx="10" fill="rgba(8,12,10,0.92)" stroke="' + RED + '" stroke-width="5"/><text x="100" y="47" text-anchor="middle" font-family="Rubik" font-weight="800" font-size="34" fill="' + RED + '">تقليد!</text>', 80, 262, 200, 72, g, '0 0 200 72');
  tl.fromTo(st, { scale: 2.6, opacity: 0, rotation: -24 }, { scale: 1, opacity: 1, rotation: -12, duration: 0.3, ease: 'power4.in', immediateRender: true }, W(k, 5).s - 0.28); cue(W(k, 5).s, 'impact', 0.55);
  say(k, 0, 3, { y: 112, size: 30, hero: { 3: 36 } });
  say(k, 4, 5, { y: 440, size: 30 });
  end(k, g, 'whip');
}
// ===== 6 · Timely — the company that became Marvel — didn't want trouble =====
{
  const k = 6, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const t1 = el('div', 'solo', '<span class="wi" dir="ltr">Timely</span>', 'left:0;right:0;text-align:center;top:222px;font-size:46px', g);
  enter(t1, T0(k) + 0.1, { x: 60, opacity: 0, filter: 'blur(10px)' }, 0.5); cue(T0(k) + 0.4, 'pop', 0.35);
  path(sv, 'M180 284 L180 318 M168 306 L180 320 L192 306', W(k, 3).s - 0.1, 0.35, { width: 4 });
  const mv = svgBox('<rect x="0" y="0" width="150" height="52" rx="4" fill="' + RED + '"/><text x="75" y="38" text-anchor="middle" font-family="Rubik" font-weight="800" font-size="34" fill="#F4F7FA" letter-spacing="1">Marvel</text>', 105, 330, 150, 52, g, '0 0 150 52');
  enter(mv, W(k, 4).s - 0.1, { scale: 1.6, opacity: 0, filter: 'blur(10px)' }, 0.45, 'back.out(1.6)'); cue(W(k, 4).s, 'impact', 0.4);
  say(k, 0, 4, { y: 112, size: 26, hero: { 4: 32 } });
  plate(k, 5, 7, { y: 440, size: 26 });
  end(k, g, 'whip');
}
// ===== 7 · So in issue #2, the triangle shield disappeared =====
{
  const k = 7, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const n = word('#2', 0, 196, 64, T0(k) + 0.1, { ltr: true, kash: false, css: 'left:0;right:0;text-align:center' });
  const h = heater(115, 272, 130, g); enter(h, T0(k) + 0.1, { y: 30, opacity: 0 }, 0.5);
  tl.to(h, { x: -3, duration: 0.05, yoyo: true, repeat: 5 }, W(k, 3).s);
  tl.to(h, { scale: 0.2, rotation: 160, opacity: 0, filter: 'blur(8px)', duration: 0.55, ease: 'power3.in' }, W(k, 4).s - 0.05); cue(W(k, 4).s, 'whoosh', 0.45);
  say(k, 0, 1, { y: 112, size: 28 });
  say(k, 2, 4, { y: 440, size: 28, hero: { 4: 36 } });
  end(k, g, 'flash');
}
// ===== 8 · …and the ROUND shield arrives: white star in the middle, red and white rings =====
{
  const k = 8, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const r = round(85, 210, 190, g);
  tl.fromTo(r, { x: 260, rotation: 540, opacity: 0 }, { x: 0, rotation: 0, opacity: 1, duration: 0.9, ease: 'expo.out', immediateRender: true }, W(k, 1).s - 0.25); cue(W(k, 2).s, 'impact', 0.45);
  tl.to(r, { rotation: 8, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, W(k, 3).s);
  path(sv, 'M180 263 A42 42 0 1 0 180.1 263', W(k, 3).s, 0.45, { width: 3.5 });
  path(sv, 'M180 216 A89 89 0 1 0 180.1 216', W(k, 6).s, 0.6, { width: 3.5, color: '#F4F7FA' });
  say(k, 0, 2, { y: 112, size: 30, hero: { 2: 38 } });
  plate(k, 3, 8, { y: 440, size: 23 });
  end(k, g, 'whip');
}
// ===== 9 · And The Shield? Two years later a kid named ARCHIE took his cover (Pep Comics #36, 1943) =====
{
  const k = 9; tg(k);
  const f = full('pep36', T0(k) - 0.25, T1(k) + 0.3, { x: 0.32, y: 0.6, z: 1.6, cx: 180, cy: 300, shade: 0.4 });
  clipIn(f, T0(k) - 0.25, [110, 200, 140, 200, 14], 0.7);
  camTo(f, W(k, 4).s - 0.3, { x: 0.53, y: 0.3, z: 1.9, shade: 0.35 }, 1.0, 'power3.inOut'); cue(W(k, 6).s, 'pop', 0.4);
  camTo(f, W(k, 8).s, { x: 0.5, y: 0.45, z: 0.62, shade: 0.45 }, 1.2, 'power2.inOut');
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX); const sv = svgLayer(H);
  path(sv, 'M180 236 A64 64 0 1 0 180.1 236', W(k, 6).s - 0.05, 0.5, { width: 3.5, out: W(k, 8).s });
  plate(k, 0, 3, { y: 112, size: 25, hero: { 1: 30 } });
  plate(k, 4, 10, { y: 440, size: 23, hero: { 6: 30 } }, [6]);
  cut(f, T1(k) - 0.1);
}
// ===== 10 · Even the company changed its name: Archie Comics =====
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const m = el('div', 'solo', '<span class="wi" dir="ltr">MLJ</span>', 'left:196px;width:144px;text-align:center;top:270px;font-size:44px', g);
  enter(m, T0(k) + 0.1, { y: 30, opacity: 0 }, 0.45);
  tl.to(m, { opacity: 0, scale: 0.6, filter: 'blur(8px)', duration: 0.35, ease: 'power2.in' }, W(k, 4).s - 0.4);
  const ac = el('div', 'solo hero', '<span class="wi" dir="ltr">Archie<br>Comics</span>', 'left:196px;width:144px;text-align:center;top:256px;font-size:34px;line-height:1.1', g);
  enter(ac, W(k, 4).s - 0.08, { scale: 1.6, opacity: 0, filter: 'blur(12px)' }, 0.5, 'back.out(1.6)'); cue(W(k, 4).s, 'impact', 0.45);
  const a = nosweep(pic('archie', 50, 214, 120, g, { flat: true, fit: 'contain' })); enter(a, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.55);
  tl.to(a, { rotation: -3, duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, W(k, 4).s);
  say(k, 0, 3, { y: 112, size: 28, hero: { 2: 34 } });
  end(k, g, 'flash');
}
// ===== 11 · Today nobody remembers The Shield; the round shield is the most famous shield in the world =====
{
  const k = 11; tg(k);
  const f = full('replica', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.0, cx: 180, cy: 300, shade: 0.5 });
  iris(f, T0(k) - 0.25, 180, 300, 0.75);
  camTo(f, T0(k) + 0.3, { z: 1.25, shade: 0.4 }, T1(k) - T0(k), 'power1.inOut'); cue(W(k, 8).s, 'impact', 0.45);
  plate(k, 0, 4, { y: 112, size: 24 });
  plate(k, 5, 10, { y: 440, size: 24, hero: { 8: 30 } }, [2]);
  cut(f, T1(k) - 0.1);
}
// ===== 12 · PAYOFF — a small objection made the most famous shape among heroes =====
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const h = heater(36, 236, 100, g); enter(h, T0(k) + 0.05, { x: 50, opacity: 0 }, 0.5); cue(T0(k), 'riser', 0.3);
  tl.to(h, { opacity: 0.35, scale: 0.9, duration: 0.4 }, W(k, 3).s);
  path(sv, 'M146 296 L196 296 M184 284 L198 296 L184 308', W(k, 3).s - 0.1, 0.4, { width: 4 });
  const r = round(206, 222, 130, g); enter(r, W(k, 3).s, { scale: 0.3, opacity: 0, rotation: -180 }, 0.7, 'back.out(1.4)');
  tl.to(r, { scale: 1.12, duration: 0.3, yoyo: true, repeat: 1 }, W(k, 4).s); cue(W(k, 4).s, 'impact', 0.5);
  say(k, 0, 3, { y: 112, size: 26, hero: { 1: 32 } });
  plate(k, 4, 7, { y: 440, size: 27, hero: { 4: 34 } });
  end(k, g, 'whip');
}
// ===== 13 · YOUR CALL — triangle or round? =====
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const h = heater(214, 224, 108, g); enter(h, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const r = round(36, 234, 118, g); enter(r, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  word('المثلث', 0, 380, 26, W(k, 2).s, { kash: false, css: 'left:198px;width:140px;text-align:center', from: 1.3 });
  word('المدوّر', 0, 380, 26, W(k, 4).s, { kash: false, hero: false, css: 'left:25px;width:140px;text-align:center', from: 1.3 });
  tl.to(h, { scale: 1.08, duration: 0.3, ease: 'back.out(2)' }, W(k, 2).s); tl.to(h, { scale: 1, duration: 0.3 }, W(k, 4).s - 0.1); tl.to(r, { scale: 1.08, duration: 0.3, ease: 'back.out(2)' }, W(k, 4).s);
  cue(W(k, 2).s, 'pop', 0.3); cue(W(k, 4).s, 'pop', 0.3);
  say(k, 0, 4, { y: 112, size: 24, hero: { 2: 28, 4: 28 } });
  tl.to(TX, { opacity: 0, filter: 'blur(6px)', duration: 0.35, ease: 'power2.in' }, T1(k) - 0.4);
  tl.to(g, { opacity: 0, duration: 0.35 }, T1(k) - 0.35);
}
// ================= 14 · END CARD =================
{
  const k = 14, g = group(T0(k) - 0.05, null);
  const b = el('div', 'endb', '<div class="ks">' + D.kreti.wave.replace(/width="\d+" height="\d+"/, 'width="170" height="170"') + '</div><div class="p">تابع كريتيفيا</div><div class="h2" dir="ltr">@creativia.mag</div><div class="n">كل يوم شي مبدع، الساعة 9 بالليل</div>', '', g);
  enter(b.querySelector('.ks'), T0(k), { scale: 0.2, opacity: 0, rotation: -12 }, 0.9, 'elastic.out(1,0.55)');
  tl.fromTo(b.querySelector('.ks'), { y: 0 }, { y: -5, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, T0(k) + 0.9);
  enter(b.querySelector('.p'), T0(k) + 0.4, { scaleX: 0.2, opacity: 0 }, 0.6); cue(T0(k) + 0.45, 'shimmer', 0.4);
  enter(b.querySelector('.h2'), T0(k) + 0.7, { y: 10, opacity: 0 }, 0.5);
  enter(b.querySelector('.n'), T0(k) + 1.0, { y: 10, opacity: 0 }, 0.5);
}
