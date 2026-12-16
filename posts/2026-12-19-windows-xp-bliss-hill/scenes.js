// Windows XP Bliss: a real hill, green only because a bug killed the vineyard. Engine 6, 16 Dec 2026.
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
// a plate with controlled line breaks: br = word offsets after which a new line starts
const plate = (k, a, b, o, br) => { const d = say(k, a, b, Object.assign({ bg: true }, o)); d.style.whiteSpace = 'nowrap'; const w = [...d.children]; (br || []).forEach(i => w[i].after(document.createElement('br'))); return d; };
const marks = g => { const v = svgLayer(g); v.parentElement.style.zIndex = 5; v.parentElement.style.transform = 'translateZ(1px)'; return v; };
const CENTER = 'left:50%;transform:translateX(-50%);font-size:14px';

const centered = 'left:0;right:0;text-align:center';
// move a node along an svg path (right to left), o.rot = follow the direction
const along = (node, p, t, d, o) => { o = o || {}; const L = p.getTotalLength(), s = { v: 0 }; const put = () => { const a = p.getPointAtLength(s.v * L), b = p.getPointAtLength(Math.min(L, s.v * L + 1)), c = p.getPointAtLength(Math.max(0, Math.min(L, s.v * L + 1) - 1)); node.style.transform = 'translate(' + a.x + 'px,' + a.y + 'px) translate(-50%,-50%)' + (o.rot ? ' rotate(' + (Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI) + 'deg)' : ''); }; put(); tl.to(s, { v: 1, duration: d, ease: o.ease || 'power1.inOut', onUpdate: put }, t); };
const CAR = '<path d="M4 24 C4 17 8 16 13 15 L22 6 C24 4 26 3 29 3 H44 C47 3 49 4 51 6 L58 14 C64 15 67 17 67 22 V26 H4 Z" fill="#2EE86B"/><path d="M19 15 L26 8 H35 V15 Z M39 8 H45 L52 15 H39 Z" fill="#0B2219"/><circle cx="18" cy="27" r="6.5" fill="#0B1410" stroke="#EFF7F1" stroke-width="2.5"/><circle cx="54" cy="27" r="6.5" fill="#0B1410" stroke="#EFF7F1" stroke-width="2.5"/>';
const HEART = '<path d="M30 52 C6 36 2 22 6 13 C11 3 24 4 30 15 C36 4 49 3 54 13 C58 22 54 36 30 52 Z" fill="#FF6B6B"/>';
const TRUCK = '<path d="M34 6 H100 V54 H34 Z" fill="#EFF7F1"/><path d="M32 20 H16 C13 20 11 22 10 24 L4 38 V54 H32 Z" fill="#A3B8AB"/><path d="M27 25 H18 L12 38 H27 Z" fill="#0B2219"/><circle cx="20" cy="56" r="8" fill="#0B1410" stroke="#EFF7F1" stroke-width="3"/><circle cx="82" cy="56" r="8" fill="#0B1410" stroke="#EFF7F1" stroke-width="3"/>';
const VINE = '<path d="M20 70 V26" stroke="#8A6A45" stroke-width="5" stroke-linecap="round"/><path d="M4 26 H36" stroke="#8A6A45" stroke-width="4" stroke-linecap="round"/><circle cx="8" cy="18" r="8" fill="#3FA35B"/><circle cx="20" cy="13" r="10" fill="#4FBF6C"/><circle cx="32" cy="18" r="8" fill="#3FA35B"/><g fill="#8E5BD0"><circle cx="11" cy="34" r="4"/><circle cx="17" cy="34" r="4"/><circle cx="14" cy="40" r="4"/><circle cx="26" cy="34" r="4"/><circle cx="32" cy="34" r="4"/><circle cx="29" cy="40" r="4"/></g>';
// a mounted slide: white frame, the picture whole inside
const slideCard = (x, y, w, parent) => { const iw = w - 28, ih = Math.round(iw * 1126 / 1400); const n = el('div', 'card holder', '<img src="' + IMG.bliss.src + '" style="position:absolute;left:14px;top:14px;width:' + iw + 'px;height:' + ih + 'px;border-radius:3px">', 'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + (ih + 28) + 'px;background:#F3F1EA;border-radius:8px;box-shadow:0 20px 44px rgba(0,0,0,0.5)', parent); return n; };

// ===== 0 · HOOK — the old computer, dive into the screen, the hill turns into something else =====
{
  const k = 0; tg(k, 0.0);
  const c = full('crt', 0, W(k, 5).s + 0.5, { x: 0.5, y: 0.35, z: 1.0, cx: 180, cy: 320, shade: 0.4 });
  camTo(c, 0, { x: 0.5, y: 0.33, z: 1.14 }, W(k, 4).s, 'power1.out');
  camTo(c, W(k, 4).s, { x: 0.5, y: 0.36, z: 2.6 }, W(k, 5).s + 0.4 - W(k, 4).s, 'power2.in');
  const f = full('bliss', W(k, 5).s - 0.15, T1(k) + 0.3, { x: 0.36, y: 0.5, z: 1.35, cx: 180, cy: 320, shade: 0.35 });
  fade(f.L, W(k, 5).s - 0.15, 0.4); cue(W(k, 5).s - 0.1, 'whoosh', 0.45); camTo(f, W(k, 5).s - 0.1, { z: 1.0, x: 0.3 }, 1.1, 'power2.out');
  const v = full('vines', W(k, 8).s - 0.05, T1(k) + 0.3, { x: 0.3, y: 0.5, z: 1.0, cx: 180, cy: 320, shade: 0.35 });
  fade(v.L, W(k, 8).s - 0.05, 0.5); cue(W(k, 9).s, 'impact', 0.45); camTo(v, W(k, 8).s, { z: 1.1 }, T1(k) - W(k, 8).s, 'none');
  plate(k, 0, 4, { y: 126, size: 28, hero: { 2: 34, 3: 34, 4: 34 } }, [1]);
  plate(k, 5, 6, { y: 420, size: 26, hero: { 6: 32 } });
  plate(k, 7, 10, { y: 484, size: 25, hero: { 9: 33, 10: 33 } });
  cut(v, T1(k) - 0.1); fadeOut(f.L, T1(k) - 0.1, 0.3);
}
// ===== 1 · 1996: on the way to his girlfriend =====
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const n = year('1996', 126, T0(k) + 0.1, 62); count(n, 1950, 1996, T0(k) + 0.2, 1.3);
  const c = pic('chuck', 204, 212, 132, g); enter(c, T0(k) + 0.4, { x: 60, opacity: 0, rotation: 5 }, 0.6, 'back.out(1.4)'); sweep(c, W(k, 6).s);   // ~176 high
  const p = path(sv, 'M184 392 C120 400 170 320 104 322 C50 324 60 290 74 268', T0(k) + 1.0, 1.4, { width: 4, color: '#9BFFC2' });
  const car = svgBox(CAR, 0, 0, 70, 36, g); fade(car, T0(k) + 0.9, 0.2); along(car, p, W(k, 8).s - 0.2, W(k, 11).s + 0.1 - W(k, 8).s);
  const h = svgBox(HEART, 48, 206, 56, 52, g, '0 0 60 56'); enter(h, W(k, 11).s - 0.15, { scale: 0.2, opacity: 0 }, 0.6, 'back.out(2)'); cue(W(k, 11).s, 'pop', 0.4);
  tl.to(h, { scale: 1.14, duration: 0.22, yoyo: true, repeat: 3, ease: 'sine.inOut' }, W(k, 11).s + 0.5);
  say(k, 5, 11, { y: 430, size: 26, hero: { 10: 31, 11: 34 } });
  end(k, g, 'flash');
}
// ===== 2 · The green hill after the rain: four shots through the viewfinder =====
{
  const k = 2; tg(k);
  const f = full('bliss', T0(k) - 0.25, T1(k) + 0.3, { x: 0.75, y: 0.5, z: 1.25, cx: 180, cy: 320, shade: 0.35 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7); camTo(f, T0(k), { x: 0.3, z: 1.06 }, W(k, 7).s - T0(k), 'power1.inOut');
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX); const sv = svgLayer(H); bracket(sv, 40, 226, 280, 184, W(k, 6).s, { len: 26, color: '#EFF7F1', width: 3.5 });
  const t0 = W(k, 7).s, st = (T1(k) - 0.75 - t0) / 4;
  for (let i = 0; i < 4; i++) { const t = t0 + i * st; const b = el('div', 'flash', '', 'background:#fff;mix-blend-mode:normal', fx); tl.fromTo(b, { opacity: 0 }, { opacity: 0.35, duration: 0.07, immediateRender: true }, t); tl.to(b, { opacity: 0, duration: 0.25 }, t + 0.07); cue(t, 'camera', 0.45); camTo(f, t + 0.03, { z: 1.06 + (i + 1) * 0.05 }, 0.3, 'power2.out'); }
  const c = word('1 / 4', 0, 372, 24, t0, { parent: H, ltr: true, hero: false, css: 'left:250px;width:56px;text-align:center', from: 1.1 });
  for (let i = 1; i < 4; i++) tl.set(c.querySelector('.wi'), { textContent: (i + 1) + ' / 4' }, t0 + i * st);
  plate(k, 0, 5, { y: 124, size: 25, hero: { 2: 32, 3: 32 } }, [1]);
  plate(k, 6, 9, { y: 440, size: 27, hero: { 8: 35, 9: 35 } }, [1]);
  cut(f, T1(k) - 0.1);
}
// ===== 3 · Out of his archive, Microsoft picks this one =====
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const A = [['a1', 226, 8], ['a2', 122, -2], ['a3', 18, -8]].map(([n, x, r], i) => { const c = pic(n, x, 216, 116, g); enter(c, T0(k) + 0.05 + i * 0.12, { y: 70, opacity: 0, rotation: 0 }, 0.55, 'back.out(1.3)'); tl.to(c, { rotation: r, duration: 0.4 }, T0(k) + 0.6); tl.fromTo(c, { filter: 'brightness(1) blur(0px)' }, { filter: 'brightness(0.35) blur(1.5px)', duration: 0.5, ease: 'sine.inOut', immediateRender: false }, W(k, 3).s - 0.15); return c; });
  const b = pic('bliss', 60, 212, 240, g); b.style.transform = 'translateZ(20px)';
  tl.fromTo(b, { scale: 0.3, opacity: 0, z: 20 }, { scale: 1, opacity: 1, z: 20, duration: 0.6, ease: 'back.out(1.5)', immediateRender: true }, W(k, 3).s - 0.1); cue(W(k, 3).s, 'impact', 0.4); sweep(b, W(k, 5).s);
  say(k, 0, 2, { y: 128, size: 30, hero: { 1: 37, 2: 37 } });
  say(k, 3, 7, { y: 442, size: 26, hero: { 3: 32 } });
  end(k, g, 'whip');
}
// ===== 4 · The secret price =====
{
  const k = 4, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const c = el('div', 'card holder', '<div style="position:absolute;left:22px;right:22px;top:20px;height:9px;border-radius:5px;background:#CFC8B6"></div><div style="position:absolute;left:70px;right:22px;top:38px;height:9px;border-radius:5px;background:#DDD7C8"></div><div dir="ltr" style="position:absolute;left:22px;top:60px;font-size:46px;font-weight:800;color:#0F7A3A;line-height:1">$</div><div class="bar" style="position:absolute;left:58px;top:64px;width:140px;height:38px;border-radius:5px;background:#0B1410;transform-origin:100% 50%"></div><div dir="ltr" style="position:absolute;left:60px;top:64px;font-size:34px;font-weight:800;color:#0B1410;line-height:38px" class="num">? ? ? ? ?</div><div style="position:absolute;left:22px;right:22px;top:176px;height:2px;background:#8A8472"></div>', 'left:70px;top:208px;width:220px;height:200px;background:#F6F2E6;border-radius:12px;box-shadow:0 24px 50px rgba(0,0,0,0.5)', g);
  enter(c, T0(k) + 0.05, { y: 60, opacity: 0, rotation: 6 }, 0.55, 'back.out(1.3)');
  const bar = c.querySelector('.bar'); c.insertBefore(c.querySelector('.num'), bar);
  tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: 'power3.out', immediateRender: true }, W(k, 5).s - 0.1); cue(W(k, 5).s, 'whoosh-soft', 0.4);
  const ink = svgBox('', 0, 0, 220, 200, c).querySelector('svg');
  path(ink, 'M176 166 C166 130 156 130 152 160 C150 172 140 172 138 156 C134 140 124 146 122 162 C118 176 106 168 104 154 C92 148 88 172 74 164 C62 158 54 168 44 160', W(k, 3).s, 0.8, { color: '#1B4FA0', width: 3.5, glow: false }); cue(W(k, 3).s, 'tick', 0.35);
  const s = el('div', '', 'سري', 'position:absolute;left:14px;top:112px;padding:1px 14px 4px;border:4px solid #C8202A;border-radius:10px;color:#C8202A;font-size:26px;font-weight:800;background:#F6F2E6', c);
  tl.fromTo(s, { scale: 2.2, opacity: 0, rotation: -24 }, { scale: 1, opacity: 1, rotation: -10, duration: 0.3, ease: 'power3.in', immediateRender: true }, W(k, 7).s - 0.2); cue(W(k, 7).s + 0.1, 'impact', 0.45);
  say(k, 0, 2, { y: 128, size: 30, hero: { 1: 37, 2: 37 } });
  say(k, 3, 7, { y: 438, size: 28, hero: { 7: 36 } });
  end(k, g, 'flash');
}
// ===== 5 · No courier would carry it =====
{
  const k = 5, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const s = slideCard(196, 240, 140, g); enter(s, T0(k) + 0.05, { x: 60, opacity: 0, rotation: 6 }, 0.55, 'back.out(1.4)');
  tl.to(s, { scale: 1.12, duration: 0.5, ease: 'back.out(2)' }, W(k, 7).s);
  [[222, 0], [288, 1], [354, 2]].forEach(([y, i]) => {
    const t = svgBox(TRUCK, 60, y, 84, 55, g, '0 0 104 68'); enter(t, T0(k) + 0.25 + i * 0.16, { x: 70, opacity: 0 }, 0.5);
    const a = W(k, 2).s + i * 0.3; path(sv, 'M74 ' + (y + 6) + ' L128 ' + (y + 46) + ' M128 ' + (y + 6) + ' L74 ' + (y + 46), a, 0.3, { width: 5, color: RED }); cue(a, 'tick', 0.4);
    tl.to(t, { opacity: 0.45, duration: 0.3 }, a + 0.2);
  });
  say(k, 0, 5, { y: 124, size: 26, hero: { 1: 31, 2: 31, 5: 31 } });
  say(k, 6, 9, { y: 444, size: 27, hero: { 9: 37 } });
  end(k, g, 'whip');
}
// ===== 6 · So he flew it himself =====
{
  const k = 6, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k); g.classList.add('holder');
  [[292, 384], [72, 262]].forEach(([x, y], i) => { const d = el('div', '', '', 'position:absolute;left:' + (x - 7) + 'px;top:' + (y - 7) + 'px;width:14px;height:14px;border-radius:50%;background:' + (i ? GREEN : MINT) + ';box-shadow:0 0 14px ' + MINT, g); enter(d, T0(k) + 0.05 + i * 0.15, { scale: 0 }, 0.4, 'back.out(2)'); fadeOut(d, W(k, 4).s, 0.25); });
  tag('كاليفورنيا', 0, 400, T0(k) + 0.15, g, { out: W(k, 4).s, css: 'left:270px;transform:translateX(-50%);font-size:14px' });
  tag('سياتل', 0, 278, T0(k) + 0.3, g, { out: W(k, 4).s, css: 'left:72px;transform:translateX(-50%);font-size:14px' });
  const p = path(sv, 'M286 374 C270 250 170 200 82 256', T0(k) + 0.15, 0.5, { dash: '2 9', width: 3 });
  const pl = svgBox('<path d="M44 20 C44 17 40 16 36 16 H28 L16 2 H11 L17 16 H9 L5 10 H1 L4 20 L1 30 H5 L9 24 H17 L11 38 H16 L28 24 H36 C40 24 44 23 44 20 Z" fill="#EFF7F1"/>', 0, 0, 58, 50, g, '0 0 46 40'); fade(pl, T0(k) + 0.2, 0.2);
  along(pl, p, T0(k) + 0.3, W(k, 4).s + 0.25 - T0(k) - 0.3, { rot: true }); cue(T0(k) + 0.3, 'whoosh', 0.4); fadeOut(pl, W(k, 4).s + 0.15, 0.2);
  const s = slideCard(90, 228, 200, g); s.style.zIndex = 6; tl.fromTo(s, { x: -70, y: -40, scale: 0.1, opacity: 0, z: 20 }, { x: -10, y: 0, scale: 1, opacity: 1, z: 20, rotation: -4, duration: 0.6, ease: 'back.out(1.5)', immediateRender: true }, W(k, 4).s + 0.1); cue(W(k, 4).s + 0.3, 'pop', 0.4);
  fadeOut(sv.parentElement, W(k, 4).s + 0.1, 0.25);
  say(k, 0, 3, { y: 130, size: 24, hero: { 2: 31, 3: 31 } });
  say(k, 4, 6, { y: 440, size: 28, hero: { 6: 38 } });
  end(k, g, 'flash');
}
// ===== 7 · Even Microsoft's engineers doubted it (scan of the picture) =====
{
  const k = 7; tg(k);
  const f = full('bliss', T0(k) - 0.25, T1(k) + 0.3, { x: 0.72, y: 0.3, z: 2.3, cx: 180, cy: 300, shade: 0.4 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7); camTo(f, T0(k) + 0.2, { x: 0.3, y: 0.52, z: 2.0 }, T1(k) - T0(k) - 0.6, 'power1.inOut');
  const sv = svgLayer(TX); bracket(sv, 88, 226, 184, 184, T0(k) + 0.3, { len: 24, width: 3.5 });
  const l = el('div', '', '', 'position:absolute;left:96px;width:168px;top:234px;height:3px;border-radius:3px;background:#9BFFC2;box-shadow:0 0 16px 4px rgba(155,255,194,0.6)', TX); tl.fromTo(l, { y: 0 }, { y: 164, duration: 0.9, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: true }, T0(k) + 0.4); fade(l, T0(k) + 0.4, 0.2);
  cue(W(k, 3).s, 'riser', 0.25);
  plate(k, 0, 2, { y: 124, size: 26, hero: { 2: 33 } }, [1]);
  plate(k, 3, 6, { y: 440, size: 26, hero: { 5: 33 } }, [2]);
  cut(f, T1(k) - 0.1);
}
// ===== 8 · He touched nothing: from his face to the print in his hands =====
{
  const k = 8; tg(k);
  const f = full('orear', T0(k) - 0.25, T1(k) + 0.35, { x: 0.36, y: 0.2, z: 1.25, cx: 180, cy: 172, shade: 0.4 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7); camTo(f, T0(k) + 0.3, { z: 1.33 }, W(k, 5).s - T0(k) - 0.4, 'none');
  camTo(f, W(k, 5).s - 0.15, { x: 0.68, y: 0.68, z: 1.5, cy: 310 }, 1.0, 'power2.inOut'); camTo(f, W(k, 5).s + 0.85, { z: 1.62 }, T1(k) + 0.35 - W(k, 5).s - 0.85, 'sine.out'); cue(W(k, 5).s, 'whoosh', 0.4);
  plate(k, 0, 4, { y: 444, size: 27, hero: { 2: 33, 3: 33 }, out: W(k, 5).s - 0.4 });
  plate(k, 5, 8, { y: 436, size: 27, hero: { 7: 35, 8: 35 } }, [1]);
  cut(f, T1(k) - 0.1);
}
// ===== 9 · The same hill, with vines (match dissolve) =====
{
  const k = 9; tg(k);
  const f = full('bliss', T0(k) - 0.25, W(k, 2).s + 0.5, { x: 0.3, y: 0.5, z: 1.0, cx: 180, cy: 320, shade: 0.35 }); fade(f.L, T0(k) - 0.25, 0.3); camTo(f, T0(k) - 0.25, { z: 1.08 }, W(k, 2).s + 0.25 - T0(k), 'none');
  const v = full('vines', W(k, 2).s - 0.25, T1(k) + 0.3, { x: 0.3, y: 0.5, z: 1.08, cx: 180, cy: 320, shade: 0.35 }); fade(v.L, W(k, 2).s - 0.25, 0.45);
  camTo(v, W(k, 2).s - 0.2, { x: 0.35, y: 0.8, z: 1.5 }, T1(k) - W(k, 2).s + 0.4, 'sine.inOut'); cue(W(k, 2).s, 'impact', 0.5);
  plate(k, 0, 1, { y: 126, size: 30, hero: { 0: 36 } });
  plate(k, 2, 3, { y: 440, size: 36, hero: { 2: 42, 3: 42 } });
  cut(v, T1(k) - 0.1);
}
// ===== 10 · The bug, and the vines pulled out one by one =====
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const vines = []; [0, 1].forEach(r => [0, 1, 2, 3, 4].forEach(i => { const n = svgBox(VINE, 286 - i * 62, 218 + r * 100, 50, 92, g, '0 0 40 74'); enter(n, T0(k) + 0.05 + i * 0.05 + r * 0.08, { y: 40, opacity: 0 }, 0.45, 'back.out(1.6)'); vines.push(n); }));
  const b = sprite('bug', 138, 232, 84, g); b.style.background = 'transparent'; tl.fromTo(b, { scale: 0.1, opacity: 0, rotation: 60, z: 30 }, { scale: 1, opacity: 1, rotation: -8, z: 30, duration: 0.6, ease: 'back.out(1.6)', immediateRender: true }, W(k, 1).s - 0.1); cue(W(k, 1).s, 'impact', 0.45);
  tl.to(vines, { opacity: 0.35, duration: 0.3 }, W(k, 1).s - 0.1);
  for (let i = 0; i < 6; i++) tl.to(b, { x: i % 2 ? 4 : -4, rotation: i % 2 ? -5 : -11, duration: 0.14 }, W(k, 2).s + 0.3 + i * 0.14);
  tl.to(b, { scale: 0.75, duration: 0.5 }, W(k, 5).s);
  vines.forEach((n, i) => { tl.to(n, { y: -50, opacity: 0, rotation: i % 2 ? 22 : -22, duration: 0.35, ease: 'power2.in' }, W(k, 5).s + i * 0.07); }); [0, 3, 6, 9].forEach(i => cue(W(k, 5).s + i * 0.07, 'pop', 0.3));
  say(k, 0, 4, { y: 128, size: 22, hero: { 1: 30, 2: 26 } });
  say(k, 5, 7, { y: 444, size: 29, hero: { 7: 37 } });
  end(k, g, 'whip');
}
// ===== 11 · Grass grows back, Charles drives past =====
{
  const k = 11; tg(k);
  const f = full('bliss', T0(k) - 0.25, T1(k) + 0.3, { x: 0.45, y: 0.5, z: 1.0, cx: 180, cy: 320, shade: 0.35 });
  tl.fromTo(f.L, { clipPath: 'inset(100% 0px 0px 0px)' }, { clipPath: 'inset(0% 0px 0px 0px)', duration: W(k, 2).e - T0(k) + 0.1, ease: 'power2.inOut', immediateRender: true }, T0(k) - 0.25); cue(W(k, 1).s, 'shimmer', 0.35);
  camTo(f, W(k, 3).s, { x: 0.3, z: 1.1 }, T1(k) - W(k, 3).s, 'power1.inOut');
  const car = svgBox(CAR, 0, 376, 92, 48, TX, '0 0 70 36'); tl.fromTo(car, { x: 380 }, { x: 60, duration: W(k, 6).s - W(k, 4).s + 0.1, ease: 'power2.out', immediateRender: true }, W(k, 4).s); cue(W(k, 4).s, 'whoosh-soft', 0.35);
  const b = el('div', 'flash', '', 'background:#fff;mix-blend-mode:normal', fx); tl.fromTo(b, { opacity: 0 }, { opacity: 0.55, duration: 0.08, immediateRender: true }, W(k, 6).s + 0.2); tl.to(b, { opacity: 0, duration: 0.3 }, W(k, 6).s + 0.28); cue(W(k, 6).s + 0.2, 'camera', 0.5);
  plate(k, 0, 3, { y: 124, size: 27, hero: { 2: 34, 3: 34 } }, [1]);
  plate(k, 4, 6, { y: 444, size: 28, hero: { 6: 36 } });
  cut(f, T1(k) - 0.1);
}
// ===== 12 · PAYOFF — the bug made the wallpaper =====
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const c = pic('crt', 30, 224, 300, g); enter(c, T0(k) + 0.05, { scale: 0.75, opacity: 0 }, 0.5, 'back.out(1.3)');   // 208 high
  tl.to(c, { scale: 0.58, x: 62, duration: 0.5, ease: 'power3.inOut' }, W(k, 4).s - 0.3);
  const b = sprite('bug', 22, 224, 94, g); tl.fromTo(b, { x: -120, opacity: 0, rotation: 30, z: 20 }, { x: 0, opacity: 1, rotation: 10, z: 20, duration: 0.45, ease: 'back.out(1.5)', immediateRender: true }, W(k, 5).s - 0.25); cue(W(k, 5).s, 'impact', 0.5);
  say(k, 0, 3, { y: 122, size: 26, hero: { 1: 32, 2: 32 } });
  say(k, 4, 5, { y: 446, size: 32, hero: { 5: 44 } });
  end(k, g, 'flash');
}
// ===== 13 · The vines come back: before / after wipe =====
{
  const k = 13; tg(k);
  const f = full('bliss', T0(k) - 0.25, T1(k) + 0.3, { x: 0.3, y: 0.5, z: 1.0, cx: 180, cy: 320, shade: 0.35 }); fade(f.L, T0(k) - 0.25, 0.3);
  const v = full('vines', T0(k) - 0.1, T1(k) + 0.3, { x: 0.3, y: 0.5, z: 1.0, cx: 180, cy: 320, shade: 0.35 });
  const a = W(k, 1).s - 0.2, d = W(k, 5).s - a;
  tl.fromTo(v.L, { clipPath: 'inset(0px 0px 0px 360px)' }, { clipPath: 'inset(0px 0px 0px 0px)', duration: d, ease: 'power1.inOut', immediateRender: true }, a); cue(a, 'whoosh-soft', 0.4);
  [f, v].forEach(q => camTo(q, T0(k) - 0.25, { z: 1.07 }, a + d - T0(k) + 0.25, 'none'));
  const l = el('div', '', '', 'position:absolute;left:358px;top:0;width:4px;height:640px;background:#EFF7F1;box-shadow:0 0 14px rgba(0,0,0,0.5)', fx); tl.set(l, { opacity: 0 }, 0); tl.set(l, { opacity: 1 }, a); tl.fromTo(l, { x: 0 }, { x: -362, duration: d, ease: 'power1.inOut', immediateRender: true }, a); tl.set(l, { opacity: 0 }, a + d);
  tag('1996', 24, 404, T0(k) + 0.15, TX, { ltr: true, css: 'font-size:16px', out: a + d * 0.62 }); tag('2006', 252, 404, a + d * 0.45, TX, { ltr: true, css: 'font-size:16px' });
  camTo(v, a + d, { z: 1.13 }, T1(k) - a - d + 0.2, 'none');
  plate(k, 0, 4, { y: 124, size: 26, hero: { 2: 33 } }, [3]);
  plate(k, 5, 7, { y: 442, size: 27, hero: { 7: 37 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); cut(v, T1(k) - 0.1);
}
// ===== 14 · Farewell: his portrait, then the sign on the spot =====
{
  const k = 14, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const p = pic('chuck', 104, 206, 152, g); enter(p, T0(k) + 0.05, { y: 40, opacity: 0 }, 0.7); tl.to(p, { scale: 1.04, duration: 2 }, T0(k) + 0.8);   // ~202 high
  fadeOut(p, W(k, 3).s - 0.2, 0.35);
  const s = pic('sign', 24, 206, 312, g); tl.fromTo(s, { scale: 1.08, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'power2.out', immediateRender: true }, W(k, 3).s - 0.15); sweep(s, W(k, 5).s); tl.to(s, { scale: 1.03, duration: 2, ease: 'none' }, W(k, 3).s + 0.5);
  say(k, 0, 2, { y: 128, size: 28, hero: { 2: 35 } });
  say(k, 3, 7, { y: 444, size: 26, hero: { 4: 32, 6: 32 } });
  end(k, g, 'whip');
}
// ===== 15 · YOUR CALL — XP or 7? =====
{
  const k = 15, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const a = pic('xp', 192, 260, 142, g); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);   // ~98 high
  const b = pic('seven', 24, 250, 142, g); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);   // ~117 high
  word('XP', 0, 388, 44, W(k, 3).s, { ltr: true, kash: false, css: 'left:204px;width:116px;text-align:center', from: 1.3 });
  word('7', 0, 388, 44, W(k, 6).s, { ltr: true, kash: false, css: 'left:40px;width:116px;text-align:center', from: 1.3 });
  tl.to(a, { scale: 1.08, duration: 0.3, ease: 'back.out(2)' }, W(k, 3).s); tl.to(a, { scale: 1, duration: 0.3 }, W(k, 5).s); tl.to(b, { scale: 1.08, duration: 0.3, ease: 'back.out(2)' }, W(k, 6).s);
  cue(W(k, 3).s, 'pop', 0.3); cue(W(k, 6).s, 'pop', 0.3);
  say(k, 0, 2, { y: 128, size: 32, hero: { 1: 40 } });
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
