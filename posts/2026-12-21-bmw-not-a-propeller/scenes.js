// BMW roundel: not a propeller. Rapp's ring + Bavaria's colours (reversed); the propeller came from a 1929 magazine cover. Engine 6, 18 Dec 2026.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = 14;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const RED = '#FF5A5A', BLUE = '#1C69D4';
const year = (text, y, t, size, o) => word(text, 0, y, size || 58, t, Object.assign({ ltr: true, kash: false, css: 'left:0;right:0;text-align:center' }, o || {}));
const svgBox = (inner, x, y, w, h, parent, vb) => el('div', '', '<svg width="' + w + '" height="' + h + '" viewBox="' + (vb || ('0 0 ' + w + ' ' + h)) + '" style="overflow:visible">' + inner + '</svg>', 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent);
const end = (k, g, how, color) => { tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); if (how === 'flash') flash(T1(k) - 0.1, color); else whip(T1(k) - 0.1); };
const cut = (f, t) => { fadeOut(f.L, t, 0.3); whip(t); };
const plate = (k, a, b, o, br) => { const d = say(k, a, b, Object.assign({ bg: true }, o)); d.style.whiteSpace = 'nowrap'; const w = [...d.children]; (br || []).forEach(i => w[i].after(document.createElement('br'))); return d; };
const marks = g => { const v = svgLayer(g); v.parentElement.style.zIndex = 5; v.parentElement.style.transform = 'translateZ(1px)'; return v; };

// the roundel, drawn (viewBox 200): ring + B M W + four quarters (group .q) + optional propeller (group .pr)
const QUARTERS = '<g class="q"><path d="M100 100 L38 100 A62 62 0 0 1 100 38 Z" fill="#F4F7FA"/><path d="M100 100 L100 38 A62 62 0 0 1 162 100 Z" fill="' + BLUE + '"/><path d="M100 100 L162 100 A62 62 0 0 1 100 162 Z" fill="#F4F7FA"/><path d="M100 100 L100 162 A62 62 0 0 1 38 100 Z" fill="' + BLUE + '"/></g>';
const LETTERS = [['B', -42], ['M', 0], ['W', 42]].map(([c, a]) => '<text x="100" y="100" transform="rotate(' + a + ' 100 100) translate(0 -80)" text-anchor="middle" dominant-baseline="central" font-family="Rubik" font-weight="700" font-size="30" fill="#F4F7FA">' + c + '</text>').join('');
const PROP = '<g class="pr"><path d="M100 100 C92 70 92 20 100 4 C108 20 108 70 100 100 Z" fill="#D8DEE6"/><path d="M100 100 C108 130 108 180 100 196 C92 180 92 130 100 100 Z" fill="#D8DEE6"/><circle cx="100" cy="100" r="11" fill="#2A2F36" stroke="#D8DEE6" stroke-width="3"/></g>';
const roundel = (x, y, size, parent, o) => { o = o || {}; const n = svgBox('<circle cx="100" cy="100" r="98" fill="#121417" stroke="#C9CED6" stroke-width="3"/>' + LETTERS + '<circle cx="100" cy="100" r="64" fill="none" stroke="#C9CED6" stroke-width="2.5"/>' + (o.inner || QUARTERS) + (o.prop ? PROP : ''), x, y, size, size, parent, '0 0 200 200'); return n; };

// ===== 0 · HOOK — the badge on a real car, then it spins like a propeller… and stops: no =====
{
  const k = 0; tg(k, 0.0);
  const f = full('ix3', 0, W(k, 7).s + 0.4, { x: 0.38, y: 0.47, z: 2.4, cx: 180, cy: 300, shade: 0.45 });
  camTo(f, 0, { z: 2.75 }, W(k, 7).s, 'power1.out');
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX);
  const r = roundel(90, 226, 180, H, { prop: true }); const pr = r.querySelector('.pr');
  fade(r, W(k, 7).s - 0.2, 0.3); fadeOut(f.L, W(k, 7).s, 0.35); cue(W(k, 7).s, 'whoosh', 0.45);
  tl.set(pr, { opacity: 0 }, 0); tl.to(pr, { opacity: 0.85, duration: 0.25 }, W(k, 7).s);
  tl.fromTo(pr, { rotation: 0 }, { rotation: 1440, svgOrigin: '100 100', duration: W(k, 10).s - W(k, 7).s, ease: 'power1.in', immediateRender: false }, W(k, 7).s);
  tl.fromTo(pr, { filter: 'blur(0px)' }, { filter: 'blur(5px)', duration: 0.6, immediateRender: false }, W(k, 8).s);
  tl.to(pr, { rotation: 1440 + 120, filter: 'blur(0px)', opacity: 0, svgOrigin: '100 100', duration: 0.35, ease: 'power3.out' }, W(k, 10).s);
  const sv = svgLayer(H); path(sv, 'M114 240 L246 392 M246 240 L114 392', W(k, 11).s - 0.05, 0.3, { width: 9, color: RED }); cue(W(k, 11).s, 'impact', 0.5);
  tl.to(r, { scale: 0.92, duration: 0.12, yoyo: true, repeat: 1 }, W(k, 11).s);
  plate(k, 0, 4, { y: 124, size: 28, hero: { 2: 34, 3: 34, 4: 34 } }, [1]);
  plate(k, 5, 8, { y: 432, size: 22, hero: { 7: 27, 8: 27 }, out: W(k, 9).s - 0.15 });
  plate(k, 9, 12, { y: 432, size: 25, hero: { 11: 31, 12: 31 } });
  end(k, H, 'flash', RED);
}
// ===== 1 · 1917: a Munich workshop making aircraft engines =====
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const n = year('1917', 122, T0(k) + 0.1, 62); count(n, 1890, 1917, T0(k) + 0.2, 1.2);
  const w = pic('works', 24, 214, 312, g); enter(w, T0(k) + 0.2, { x: 80, opacity: 0, rotation: 3 }, 0.6);   // ~193 high
  tl.to(w, { scale: 1.06, duration: T1(k) - T0(k), ease: 'none' }, T0(k) + 0.8);
  const e = pic('engine', 196, 330, 140, g); tl.fromTo(e, { scale: 0.2, opacity: 0, rotation: 10, z: 20 }, { scale: 1, opacity: 1, rotation: -4, z: 20, duration: 0.55, ease: 'back.out(1.5)', immediateRender: true }, W(k, 8).s - 0.15); cue(W(k, 8).s, 'pop', 0.4);
  say(k, 5, 9, { y: 444, size: 26, hero: { 8: 32, 9: 32 } });
  end(k, g, 'whip');
}
// ===== 2 · Rapp: black ring, a horse head inside =====
{
  const k = 2, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const a = pic('rappad', 118, 204, 124, g, { h: 207 }); enter(a, T0(k) + 0.05, { y: 60, opacity: 0, rotation: -5 }, 0.55, 'back.out(1.3)');   // 1024x1712 -> 136x227
  tl.to(a, { scale: 1.04, duration: T1(k) - T0(k), ease: 'none' }, T0(k) + 0.6); sweep(a, W(k, 6).s);
  scribble(sv, 180, 240, 58, 42, W(k, 3).s + 0.1, { out: T1(k) - 0.3 });
  tag('Rapp · 1916', 256, 300, W(k, 2).s, g, { ltr: true, css: 'font-size:13px' });
  say(k, 0, 1, { y: 128, size: 30, hero: { 1: 38 } });
  say(k, 2, 7, { y: 440, size: 24, hero: { 3: 28, 7: 30 } });
  end(k, g, 'flash');
}
// ===== 3 · New name: Bayerische Motoren Werke → B M W =====
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const rows = [['Bayerische', 200], ['Motoren', 252], ['Werke', 304]].map(([s, y], i) => {
    const d = el('div', 'solo', '<span class="wi" dir="ltr"><b style="color:#2EE86B;font-weight:800">' + s[0] + '</b>' + s.slice(1) + '</span>', 'left:0;right:0;text-align:center;top:' + y + 'px;font-size:40px', g);
    tl.fromTo(d, { x: 60, opacity: 0, filter: 'blur(8px)' }, { x: 0, opacity: 1, filter: 'blur(0px)', duration: 0.45, ease: 'power3.out', immediateRender: true }, T0(k) + 0.2 + i * 0.18); cue(T0(k) + 0.2 + i * 0.18, 'tick', 0.35);
    tl.fromTo(d, { scale: 1 }, { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1, immediateRender: false }, W(k, 4 + i).s);
    tl.to(d, { opacity: 0, scale: 0.7, filter: 'blur(6px)', duration: 0.25, ease: 'power2.in' }, W(k, 8).s - 0.3);
    return d; });
  const big = el('div', 'solo hero', '<span class="wi" dir="ltr">BMW</span>', 'left:0;right:0;text-align:center;top:224px;font-size:92px', g);
  tl.fromTo(big, { scale: 0.3, opacity: 0, filter: 'blur(12px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'back.out(1.6)', immediateRender: true }, W(k, 8).s - 0.05); cue(W(k, 8).s, 'impact', 0.45);
  say(k, 0, 3, { y: 124, size: 26, hero: { 2: 31 } });
  say(k, 4, 10, { y: 444, size: 23, hero: { 6: 28 }, out: W(k, 8).s - 0.25 });
  end(k, g, 'whip');
}
// ===== 4 · Kept the ring, swapped the name: Rapp → BMW (the 1917 registration) =====
{
  const k = 4, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const p = pic('rapp1917', 24, 206, 312, g); enter(p, T0(k) + 0.05, { scale: 0.8, opacity: 0 }, 0.5, 'back.out(1.3)');   // 208 high
  bracket(sv, 30, 228, 108, 112, W(k, 1).s, { len: 18, width: 3.5, out: W(k, 4).s });
  bracket(sv, 222, 228, 108, 112, W(k, 4).s, { len: 18, width: 3.5 });
  sweep(p, W(k, 5).s);
  say(k, 0, 2, { y: 126, size: 29, hero: { 1: 35, 2: 35 } });
  say(k, 3, 7, { y: 440, size: 25, hero: { 6: 30 } });
  end(k, g, 'flash');
}
// ===== 5 · The flag of Bavaria fills the middle =====
{
  const k = 5; tg(k);
  const f = full('flag', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.25, cx: 180, cy: 320, shade: 0.5 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7); camTo(f, T0(k), { z: 1.05, x: 0.45 }, T1(k) - T0(k), 'power1.inOut');
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX);
  const r = roundel(90, 208, 180, H, { inner: '<g class="q"><circle cx="100" cy="100" r="62" fill="#121417"/></g>' }); enter(r, T0(k) + 0.1, { scale: 0.4, opacity: 0 }, 0.55, 'back.out(1.5)');
  const q = svgBox(QUARTERS, 90, 208, 180, 180, H, '0 0 200 200'); const qs = q.querySelectorAll('path');
  qs.forEach((s, i) => { tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out', immediateRender: true }, W(k, 2).s + i * 0.12); }); tl.fromTo(q, { scale: 0.7 }, { scale: 1, duration: 0.6, ease: 'back.out(1.8)', immediateRender: true }, W(k, 2).s); cue(W(k, 2).s, 'pop', 0.4);
  plate(k, 0, 3, { y: 124, size: 24, hero: { 2: 29, 3: 29 } });
  plate(k, 4, 6, { y: 432, size: 26, hero: { 6: 32 } });
  cut(f, T1(k) - 0.1);
}
// ===== 6 · …reversed! And the law that made it so =====
{
  const k = 6, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const r = roundel(200, 214, 136, g); const q = r.querySelector('.q');
  enter(r, T0(k) - 0.05, { scale: 1.3, x: -110, opacity: 0.6 }, 0.4);
  tl.to(q, { rotation: 90, svgOrigin: '100 100', duration: 0.6, ease: 'back.inOut(1.6)' }, W(k, 1).s - 0.1); cue(W(k, 1).s, 'whoosh-soft', 0.45);
  const lawInner = '<rect x="2" y="2" width="132" height="168" rx="12" fill="#F6F2E6"/><rect x="22" y="22" width="92" height="7" rx="3" fill="#CFC8B6"/><rect x="34" y="38" width="80" height="7" rx="3" fill="#DDD7C8"/><text x="68" y="104" text-anchor="middle" font-family="Rubik" font-weight="800" font-size="52" fill="#0B1410">§</text><path d="M44 146 L50 128 L60 138 L68 124 L76 138 L86 128 L92 146 Z" fill="#C9A227"/><circle cx="68" cy="138" r="22" fill="none" stroke="#C8202A" stroke-width="5"/><path d="M53 153 L83 123" stroke="#C8202A" stroke-width="5" stroke-linecap="round"/>';
  const law = svgBox(lawInner, 30, 208, 136, 172, g, '0 0 136 172'); tl.fromTo(law, { y: 80, opacity: 0, rotation: -8 }, { y: 0, opacity: 1, rotation: -4, duration: 0.55, ease: 'back.out(1.4)', immediateRender: true }, W(k, 5).s - 0.15); cue(W(k, 5).s, 'pop', 0.4);
  say(k, 0, 1, { y: 124, size: 30, hero: { 1: 40 } });
  say(k, 2, 10, { y: 430, size: 22, hero: { 4: 26, 7: 26 } });
  end(k, g, 'whip');
}
// ===== 7 · From day one: a flag, not a propeller (flag inside the ring vs a crossed-out propeller) =====
{
  const k = 7, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const r = roundel(176, 210, 160, g); enter(r, T0(k) + 0.05, { x: 60, opacity: 0, rotation: 20 }, 0.55, 'back.out(1.4)');
  tag('علم بافاريا', 0, 380, W(k, 4).s - 0.1, g, { css: 'left:256px;transform:translateX(-50%);font-size:13px' });
  const p = svgBox(PROP.replace('class="pr"', ''), 30, 230, 120, 120, g, '0 0 200 200'); enter(p, W(k, 5).s - 0.2, { scale: 0.3, opacity: 0, rotation: -60 }, 0.45, 'back.out(1.6)');
  path(sv, 'M36 236 L144 344 M144 236 L36 344', W(k, 6).s - 0.05, 0.3, { width: 8, color: RED }); cue(W(k, 6).s, 'impact', 0.45);
  tl.to(p, { opacity: 0.4, duration: 0.3 }, W(k, 6).s + 0.2);
  say(k, 0, 4, { y: 124, size: 27, hero: { 4: 36 } });
  say(k, 5, 6, { y: 432, size: 32, hero: { 6: 40 } });
  end(k, g, 'flash', RED);
}
// ===== 8 · So where did the propeller come from? =====
{
  const k = 8, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const r = roundel(95, 262, 170, g, { prop: true }); const pr = r.querySelector('.pr'); enter(r, T0(k) + 0.1, { scale: 0.5, opacity: 0 }, 0.5);
  tl.fromTo(pr, { rotation: 0 }, { rotation: 300, svgOrigin: '100 100', duration: T1(k) - T0(k), ease: 'sine.inOut', immediateRender: false }, T0(k) + 0.1);
  say(k, 0, 4, { y: 150, size: 32, hero: { 3: 38, 4: 38 }, align: 'center', x: 24, w: 312 });
  end(k, g, 'whip');
}
// ===== 9 · 1929: the company magazine — the roundel on the propellers =====
{
  const k = 9; tg(k);
  const f = full('ad1929', T0(k) - 0.25, T1(k) + 0.3, { x: 0.67, y: 0.15, z: 2.0, cx: 180, cy: 300, shade: 0.35 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, W(k, 6).s, { x: 0.81, y: 0.38, z: 1.8 }, 1.0, 'power2.inOut');
  camTo(f, W(k, 9).s, { x: 0.45, y: 0.5, z: 1.0 }, T1(k) - W(k, 9).s, 'power2.inOut');
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX); const sv = svgLayer(H);
  scribble(sv, 180, 300, 58, 58, W(k, 8).s, { out: W(k, 9).s + 0.2 });
  plate(k, 0, 4, { y: 124, size: 24 }, [1]);
  plate(k, 5, 11, { y: 432, size: 23, hero: { 10: 28, 11: 28 } }, [3]);
  cut(f, T1(k) - 0.1);
}
// ===== 10 · They sold aero engines — and the picture stuck =====
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const e = pic('engine', 24, 222, 312, g); enter(e, T0(k) + 0.05, { x: 70, opacity: 0 }, 0.5);   // 208 high
  tl.to(e, { scale: 0.62, x: 54, y: -34, opacity: 0.5, duration: 0.5, ease: 'power3.inOut' }, W(k, 5).s - 0.3);
  const c = pic('ad1929', 60, 250, 240, g); tl.fromTo(c, { scale: 0.3, opacity: 0, rotation: 8, z: 30 }, { scale: 1, opacity: 1, rotation: -3, z: 30, duration: 0.55, ease: 'back.out(1.5)', immediateRender: true }, W(k, 5).s - 0.1); cue(W(k, 5).s, 'pop', 0.4);
  tl.to(c, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1 }, W(k, 6).s);
  say(k, 0, 4, { y: 124, size: 26, hero: { 3: 31, 4: 31 } });
  say(k, 5, 8, { y: 444, size: 28, hero: { 6: 35 } });
  end(k, g, 'flash');
}
// ===== 11 · Years pass, logo after logo, nobody corrects it =====
{
  const k = 11, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const p = pic('evo', 50, 218, 260, g); enter(p, T0(k) + 0.05, { y: 50, opacity: 0 }, 0.5);   // 208 high
  tl.to(p, { scale: 1.07, duration: T1(k) - T0(k), ease: 'none' }, T0(k) + 0.5); sweep(p, W(k, 3).s);
  say(k, 0, 4, { y: 124, size: 27, hero: { 3: 33, 4: 33 } });
  say(k, 5, 8, { y: 432, size: 26, hero: { 8: 32 } });
  end(k, g, 'whip');
}
// ===== 12 · Until BMW itself said it: not a propeller =====
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const c = el('div', 'card tw holder', '<div class="twh"><span class="av"></span><div><b dir="ltr">BMW Group</b><span dir="ltr">bmwgroup.com · 2026</span></div></div><div dir="ltr" style="position:absolute;left:18px;right:18px;top:70px;font-size:19px;line-height:1.35;font-weight:700;color:#EFF7F1;text-align:left">“The BMW emblem doesn’t actually represent a <span style="color:#2EE86B">propeller</span>.”</div>', 'left:30px;top:206px;width:300px;height:170px', g);
  enter(c, T0(k) + 0.05, { y: 60, opacity: 0, rotation: 3 }, 0.55, 'back.out(1.3)'); cue(T0(k) + 0.1, 'pop', 0.35);
  tl.to(c, { scale: 1.04, duration: T1(k) - T0(k) - 0.6, ease: 'none' }, T0(k) + 0.6);
  say(k, 0, 4, { y: 124, size: 29, hero: { 3: 35 } });
  say(k, 5, 7, { y: 432, size: 32, hero: { 7: 40 } });
  end(k, g, 'flash');
}
// ===== 13 · PAYOFF — the beautiful myth outlived the truth =====
{
  const k = 13; tg(k);
  const f = full('logo2020', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 0.62, cx: 180, cy: 300, shade: 0.3 });
  iris(f, T0(k) - 0.25, 180, 300, 0.8); camTo(f, T0(k), { z: 0.75 }, T1(k) - T0(k), 'none'); cue(T0(k), 'riser', 0.3);
  plate(k, 0, 3, { y: 124, size: 24, hero: { 1: 30, 2: 30 } }, [1]);
  plate(k, 4, 6, { y: 436, size: 28, hero: { 6: 36 } });
  cue(W(k, 6).s, 'impact', 0.5);
  cut(f, T1(k) - 0.1);
}
// ===== 14 · YOUR CALL — BMW or Mercedes? =====
{
  const k = 14, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const a = pic('logo', 196, 236, 130, g, { fit: 'contain' }); a.style.background = '#000'; enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const b = pic('merc', 34, 236, 130, g, { fit: 'contain' }); b.style.background = '#000'; enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  word('BMW', 0, 384, 34, W(k, 2).s, { ltr: true, kash: false, css: 'left:196px;width:130px;text-align:center', from: 1.3 });
  word('مرسيدس', 0, 384, 30, W(k, 6).s, { kash: false, css: 'left:34px;width:130px;text-align:center', from: 1.3 });
  tl.to(a, { scale: 1.08, duration: 0.3, ease: 'back.out(2)' }, W(k, 2).s); tl.to(a, { scale: 1, duration: 0.3 }, W(k, 5).s); tl.to(b, { scale: 1.08, duration: 0.3, ease: 'back.out(2)' }, W(k, 6).s);
  cue(W(k, 2).s, 'pop', 0.3); cue(W(k, 6).s, 'pop', 0.3);
  say(k, 0, 1, { y: 128, size: 32, hero: { 1: 40 } });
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
