const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = SC.length - 2;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const RED = '#FF5A5A', YEL = '#FFD84A';
const div = (css, parent, html) => el('div', '', html || '', 'position:absolute;' + css, parent);
const holder = p => el('div', 'holder', '', 'position:absolute;inset:0', p || TX);
const big = (text, y, t, size, parent, o) => { o = o || {}; const n = el('div', 'solo' + (o.plain ? '' : ' hero'), '<span class="wi" dir="ltr">' + esc(text) + '</span>', 'left:0;right:0;text-align:center;top:' + y + 'px;font-size:' + (size || 58) + 'px;' + (o.css || ''), parent || TX); tl.fromTo(n, { scale: 1.6, opacity: 0, filter: 'blur(12px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'back.out(1.5)', immediateRender: true }, t); if (o.out != null) out(n, o.out); return n; };
const svgBox = (inner, x, y, w, h, parent, vb) => div('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent, '<svg width="' + w + '" height="' + h + '" viewBox="' + (vb || ('0 0 ' + w + ' ' + h)) + '" style="overflow:visible;display:block">' + inner + '</svg>');
const end = (k, g, how, color) => { tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); if (how === 'flash') flash(T1(k) - 0.1, color); else whip(T1(k) - 0.1); };
const cut = (f, t) => { fadeOut(f.L, t, 0.3); whip(t); };
const plate = (k, a, b, o, br) => { const d = say(k, a, b, Object.assign({ bg: true }, o)); d.style.whiteSpace = 'nowrap'; const w = [...d.children]; (br || []).forEach(i => w[i] && w[i].after(document.createElement('br'))); return d; };
const marks = g => { const v = svgLayer(g); v.parentElement.style.zIndex = 5; v.parentElement.style.transform = 'translateZ(1px)'; return v; };
const white = (p, pad) => { p.style.background = '#F4F7FA'; const i = p.querySelector('img'); i.style.padding = pad || '10px 14px'; i.style.boxSizing = 'border-box'; return p; };
const shot = (name, k, P0, P1, o) => { o = o || {}; const f = full(name, T0(k) - 0.25, T1(k) + 0.3, Object.assign({ cx: 180, cy: 300, shade: 0.6 }, P0)); if (o.how === 'fade') fade(f.L, T0(k) - 0.25, 0.35); else iris(f, T0(k) - 0.25, o.ix || 180, o.iy || 300, 0.75); if (P1) camTo(f, T0(k), P1, T1(k) - T0(k), 'power1.inOut'); return f; };
const G = k => group(T0(k) - 0.1, T1(k) + 0.1);
const GT = k => { const g = group(T0(k) - 0.1, T1(k) + 0.1, txt); return g; };   // over full-bleed pictures
function endCard() {
  const k = SC.length - 1, g = group(T0(k) - 0.05, null);
  const b = el('div', 'endb', '<div class="ks">' + D.kreti.wave.replace(/width="\d+" height="\d+"/, 'width="170" height="170"') + '</div><div class="p">تابع كريتيفيا</div><div class="h2" dir="ltr">@creativia.mag</div><div class="n">كل يوم شي مبدع، الساعة 9 بالليل</div>', '', g);
  enter(b.querySelector('.ks'), T0(k), { scale: 0.2, opacity: 0, rotation: -12 }, 0.9, 'elastic.out(1,0.55)');
  tl.fromTo(b.querySelector('.ks'), { y: 0 }, { y: -5, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, T0(k) + 0.9);
  enter(b.querySelector('.p'), T0(k) + 0.4, { scaleX: 0.2, opacity: 0 }, 0.6); cue(T0(k) + 0.45, 'shimmer', 0.4);
  enter(b.querySelector('.h2'), T0(k) + 0.7, { y: 10, opacity: 0 }, 0.5);
  enter(b.querySelector('.n'), T0(k) + 1.0, { y: 10, opacity: 0 }, 0.5);
}
const lastOut = (k, g) => { tl.to(TX, { opacity: 0, filter: 'blur(6px)', duration: 0.35, ease: 'power2.in' }, T1(k) - 0.4); tl.to(g, { opacity: 0, duration: 0.35 }, T1(k) - 0.35); };
const flatPic = (n, x, y, w, g) => { const p = pic(n, x, y, w, g, { flat: true }); p.querySelector('.sweep').remove(); return p; };
// The Jumpman is a ballet leap: Rentmeester's 1984 LIFE photo → Nike's copy → a logo → a lawsuit. Engine 6, extra reel.
// the silhouette (transparent PNG) in any colour, via mask
const man = (x, y, w, c, parent) => { const im = IMG.logo, h = w * im.h / im.w; const n = div('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;', parent, '<div style="position:absolute;inset:0;background:' + c + ';-webkit-mask:url(' + im.src + ') center/100% 100% no-repeat;mask:url(' + im.src + ') center/100% 100% no-repeat"></div>'); n.fill = n.firstChild; return n; };
const JRED = '#E0232E';
// ===== 0 · HOOK — not a dunk, a ballet leap =====
{
  const k = 0, g = G(k); tg(k, 0.0); const glow = div('left:-20px;top:120px;width:400px;height:400px;border-radius:50%;background:radial-gradient(circle,rgba(224,35,46,0.55),rgba(224,35,46,0) 68%)', g);
  const m = man(66, 226, 220, '#FFFFFF', g); tl.fromTo(m, { y: 130, scale: 0.8, rotation: -6 }, { y: 0, scale: 1, rotation: 0, duration: 1.1, ease: 'power3.out', immediateRender: true }, 0); tl.to(m, { y: -8, duration: 1.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 1.1); cue(0.1, 'whoosh', 0.4);
  const t = W(k, 7).s - 0.1, b = pic('ballet', 22, 224, 118, g); enter(b, t, { x: -140, rotation: -14, opacity: 0 }, 0.6, 'back.out(1.3)'); tl.to(m, { x: 58, scale: 0.78, duration: 0.6, ease: 'power3.inOut' }, t); cue(W(k, 9).s, 'impact', 0.45); tl.to(m.fill, { backgroundColor: '#9BFFC2', duration: 0.4 }, W(k, 9).s);
  say(k, 0, 2, { y: 122, size: 30, hero: { 2: 40 } }); say(k, 3, 6, { y: 440, size: 28, out: t - 0.22 }); say(k, 7, 9, { y: 440, size: 32, hero: { 9: 44 } }); end(k, g, 'flash', JRED);
}
// ===== 1 · 1984: a college player =====
{
  const k = 1; tg(k); const f = shot('unc', k, { x: 0.55, y: 0.3, z: 1.25, shade: 0.5 }, { x: 0.5, y: 0.4, z: 1.0 }); const H = holder(), n = big('1984', 344, T0(k) + 0.1, 70, H); count(n, 1970, 1984, T0(k) + 0.15, 1.1);
  plate(k, 5, 8, { y: 432, size: 26, hero: { 5: 34 } }, [1]); cut(f, T1(k) - 0.1);
}
// ===== 2 · LIFE sends Co Rentmeester =====
{
  const k = 2, g = G(k); tg(k);
  const cam = svgBox('<rect x="4" y="34" width="212" height="126" rx="20" fill="#1C2326" stroke="#9BFFC2" stroke-width="3"/><path d="M70 34L84 10H136L150 34Z" fill="#1C2326" stroke="#9BFFC2" stroke-width="3" stroke-linejoin="round"/><circle cx="110" cy="96" r="46" fill="#0B1410" stroke="#9BFFC2" stroke-width="4"/><circle class="ir" cx="110" cy="96" r="28" fill="#2F7BEA"/><circle cx="98" cy="84" r="8" fill="rgba(255,255,255,0.8)"/><rect x="170" y="48" width="28" height="16" rx="4" fill="#FFE9A8"/>', 70, 226, 220, 164, g, '0 0 220 164'); enter(cam, T0(k) + 0.05, { y: 60, opacity: 0, rotation: -8 }, 0.6, 'back.out(1.4)');
  const sh = t => { tl.fromTo(cam.querySelector('.ir'), { scale: 1, svgOrigin: '110 96' }, { scale: 0.3, svgOrigin: '110 96', duration: 0.09, yoyo: true, repeat: 1, immediateRender: false }, t); flash(t, '#FFFFFF'); cue(t, 'camera', 0.5); }; sh(W(k, 4).s + 0.1); sh(W(k, 5).s + 0.15);
  say(k, 0, 4, { y: 122, size: 26, hero: { 1: 32, 4: 32 } }); say(k, 5, 7, { y: 432, size: 28, hero: { 7: 36 } }); end(k, g, 'whip');
}
// ===== 3 · "Jump like a ballet dancer" — the real LIFE photo =====
{
  const k = 3; tg(k); const f = shot('life', k, { x: 0.36, y: 0.5, z: 1.0, shade: 0.35 }, null); camTo(f, W(k, 3).s - 0.1, { x: 0.36, y: 0.52, z: 1.55 }, Math.max(1.2, T1(k) - W(k, 3).s), 'power2.inOut');
  const H = holder(); tag('LIFE · 1984', 24, 392, T0(k) + 0.4, H, { ltr: true }); plate(k, 0, 2, { y: 124, size: 27, out: W(k, 3).s + 0.9 }); plate(k, 3, 6, { y: 432, size: 27, hero: { 3: 33, 6: 38 } }, [1]); cue(W(k, 6).s, 'impact', 0.4); cut(f, T1(k) - 0.1);
}
// ===== 4 · Look at the shoe: New Balance, not Nike =====
{
  const k = 4; tg(k); const f = full('life', T0(k) - 0.25, T1(k) + 0.3, { x: 0.36, y: 0.52, z: 1.55, cx: 180, cy: 300, shade: 0.35 }); fade(f.L, T0(k) - 0.25, 0.35); camTo(f, W(k, 0).s, { x: 0.243, y: 0.592, z: 5.2 }, 1.2, 'power3.inOut'); camTo(f, W(k, 0).s + 1.2, { z: 5.8 }, T1(k) - W(k, 0).s - 1.2, 'none'); cue(W(k, 0).s, 'whoosh-soft', 0.4);
  const g = GT(k), sv = svgLayer(g); scribble(sv, 180, 300, 92, 58, W(k, 2).s); const n = white(pic('nb', 196, 344, 130, g, { fit: 'contain', h: 78 })); enter(n, W(k, 6).s - 0.12, { scale: 0.3, opacity: 0, rotation: 8 }, 0.5, 'back.out(1.7)'); cue(W(k, 6).s, 'impact', 0.45);
  plate(k, 0, 2, { y: 124, size: 29, hero: { 2: 38 } }); plate(k, 3, 7, { y: 438, size: 26, hero: { 6: 32, 7: 32 } }, [1]); cut(f, T1(k) - 0.1);
}
// ===== 5 · Nike borrows it for $150 =====
{
  const k = 5, g = G(k); tg(k); const p = pic('life', 34, 214, 292, g, { h: 190 }); enter(p, T0(k) + 0.05, { y: 60, opacity: 0, rotation: 3 }, 0.55, 'back.out(1.3)'); sweep(p, W(k, 1).s); tl.to(p, { opacity: 0.5, scale: 0.94, duration: 0.35 }, W(k, 3).s - 0.1);
  const n = div('left:0;right:0;top:252px;text-align:center;direction:ltr;font-weight:800;font-size:92px;line-height:104px;color:#2EE86B;text-shadow:0 4px 24px rgba(0,0,0,0.8)', g, '$0'); fade(n, W(k, 3).s - 0.05, 0.2); count(n, 0, 150, W(k, 4).s - 0.1, 0.9, v => '$' + Math.round(v)); cue(W(k, 6).s, 'impact', 0.45);
  say(k, 0, 2, { y: 124, size: 29, hero: { 0: 38 } }); say(k, 3, 8, { y: 430, size: 25, hero: { 4: 30, 5: 30 } }); end(k, g, 'whip');
}
// ===== 6 · Then Nike shoots its own version over Chicago =====
{
  const k = 6; tg(k); const f = shot('nike', k, { x: 0.52, y: 0.5, z: 1.0, shade: 0.25 }, null); camTo(f, T0(k), { x: 0.5, y: 0.5, z: 1.15 }, W(k, 5).s - T0(k), 'power1.inOut'); camTo(f, W(k, 5).s, { x: 0.25, y: 0.9, z: 1.35 }, T1(k) - W(k, 5).s, 'power2.inOut');
  const H = holder(); tag('Nike · 1985', 24, 392, T0(k) + 0.4, H, { ltr: true, out: W(k, 5).s }); plate(k, 0, 2, { y: 124, size: 28, hero: { 2: 36 } }); plate(k, 3, 4, { y: 432, size: 30, hero: { 4: 38 }, out: W(k, 5).s - 0.3 }); plate(k, 5, 7, { y: 432, size: 28, hero: { 7: 38 } }); cut(f, T1(k) - 0.1);
}
// ===== 7 · He threatens to sue: $15,000 =====
{
  const k = 7, g = G(k); tg(k); const a = pic('life', 190, 206, 146, g, { h: 118, pos: '22% 50%' }), b = pic('nike', 24, 206, 146, g, { h: 118 }); enter(a, T0(k) + 0.05, { x: 70, opacity: 0 }, 0.5); enter(b, T0(k) + 0.2, { x: -70, opacity: 0 }, 0.5);
  tl.to(a, { x: -8, duration: 0.1, yoyo: true, repeat: 5 }, W(k, 1).s); tl.to(b, { x: 8, duration: 0.1, yoyo: true, repeat: 5 }, W(k, 1).s); cue(W(k, 1).s, 'impact', 0.45);
  const n = big('$0', 350, W(k, 3).s - 0.1, 62, g); count(n, 0, 15000, W(k, 3).s, 1.3, v => '$' + Math.round(v).toLocaleString('en-US')); cue(W(k, 6).s, 'impact', 0.4);
  say(k, 0, 2, { y: 124, size: 27, hero: { 1: 34 } }); say(k, 3, 6, { y: 440, size: 25 }); end(k, g, 'flash');
}
// ===== 8 · The leap becomes a black shadow, on the Air Jordan 3 =====
{
  const k = 8, g = G(k); tg(k); setBG(T0(k) - 0.2, 1, 0.45); const t = W(k, 5).s - 0.2;
  const p = pic('nike', 38, 200, 284, g, { flat: true, h: 212 }); enter(p, T0(k) - 0.05, { opacity: 0 }, 0.35); const m = man(94, 206, 170, '#0B1410', g); fade(m, W(k, 3).s - 0.1, 0.4); fadeOut(p, W(k, 3).s - 0.1, 0.45); tl.to(m, { scale: 1.12, duration: 0.7, ease: 'power2.out' }, W(k, 3).s); cue(W(k, 3).s, 'impact', 0.45);
  const f = full('aj3', t, T1(k) + 0.3, { x: 0.72, y: 0.42, z: 1.35, cx: 180, cy: 300, shade: 0.35 }); iris(f, t, 180, 300, 0.7); camTo(f, t, { z: 1.0, x: 0.6 }, T1(k) - t, 'power2.out'); setBG(t + 0.7, 0, 0.1); fadeOut(g, t + 0.4, 0.2);
  say(k, 0, 4, { y: 440, size: 27, dark: true, hero: { 3: 34, 4: 34 }, out: t - 0.05 }); plate(k, 5, 8, { y: 432, size: 27, hero: { 7: 35, 8: 35 } }, [1]); cut(f, T1(k) - 0.1);
}
// ===== 9 · Billions a year =====
{
  const k = 9, g = G(k); tg(k); [['aj1', 190, 214], ['box', 24, 214], ['tongue', 107, 318]].forEach(([n, x, y], i) => { const p = pic(n, x, y, 146, g, { h: 98 }), t = T0(k) + 0.08 + i * 0.35; enter(p, t, { y: 70, opacity: 0, rotation: i % 2 ? -5 : 5 }, 0.5, 'back.out(1.4)'); cue(t + 0.1, 'pop', 0.35); });
  const up = div('inset:0;overflow:hidden', g); for (let i = 0; i < 16; i++) { const c = div('left:' + (12 + (i * 71) % 320) + 'px;top:430px;font-weight:800;color:#2EE86B;font-size:' + (16 + (i * 5) % 14) + 'px', up, '$'); tl.fromTo(c, { y: 160, opacity: 0 }, { y: -260 - (i % 5) * 20, opacity: 0.75, duration: 1.5, ease: 'none', immediateRender: true }, W(k, 3).s - 0.2 + (i % 8) * 0.12); tl.to(c, { opacity: 0, duration: 0.25 }, W(k, 3).s + 1.1 + (i % 8) * 0.12); }
  say(k, 0, 2, { y: 124, size: 30, hero: { 1: 38 } }); say(k, 3, 6, { y: 436, size: 26, hero: { 3: 33, 4: 33 } }); cue(W(k, 3).s, 'impact', 0.35); end(k, g, 'whip');
}
// ===== 10 · 2015: he sues =====
{
  const k = 10; tg(k); const f = shot('court1', k, { x: 0.5, y: 0.45, z: 1.0, shade: 0.7 }, { y: 0.4, z: 1.25 }); const H = holder(), n = big('2015', 200, W(k, 1).s - 0.05, 80, H); count(n, 1985, 2015, W(k, 1).s, 1.1);
  plate(k, 3, 7, { y: 428, size: 27, hero: { 5: 35, 7: 35 } }, [1]); cue(W(k, 5).s, 'impact', 0.5); cut(f, T1(k) - 0.1);
}
// ===== 11 · The court: a pose is an idea; the limbs differ =====
{
  const k = 11, g = G(k); tg(k); const a = pic('nikec', 190, 228, 140, g), b = pic('lifec', 30, 228, 140, g); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  const idea = div('left:140px;top:250px;width:80px;height:80px;border-radius:50%;background:#FFD84A;text-align:center;font-size:44px;line-height:78px;box-shadow:0 0 40px rgba(255,216,74,0.6)', g, '💡'); enter(idea, W(k, 3).s - 0.1, { scale: 0, opacity: 0 }, 0.5, 'back.out(1.8)'); cue(W(k, 3).s, 'pop', 0.45); tl.to([a, b], { opacity: 0.55, duration: 0.3 }, W(k, 3).s); tl.to(idea, { y: -6, duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, W(k, 4).s);
  say(k, 0, 3, { y: 118, size: 26, hero: { 3: 33 } }); say(k, 4, 6, { y: 434, size: 29, hero: { 5: 37, 6: 37 } }); cue(W(k, 6).s, 'impact', 0.4); end(k, g, 'flash', YEL);
}
// ===== 12 · The Supreme Court refuses to hear it =====
{
  const k = 12; tg(k); const f = shot('court', k, { x: 0.5, y: 0.5, z: 1.0, shade: 0.45 }, { z: 1.18 }); const g = GT(k);
  const s = div('left:62px;top:240px;width:236px;height:84px;border:6px solid ' + RED + ';border-radius:16px;color:' + RED + ';font-weight:800;font-size:44px;line-height:70px;text-align:center;background:rgba(3,10,7,0.72)', g, 'مرفوضة'); tl.fromTo(s, { scale: 2.6, opacity: 0, rotation: -18 }, { scale: 1, opacity: 1, rotation: -8, duration: 0.35, ease: 'power4.in', immediateRender: true }, W(k, 3).s - 0.1); cue(W(k, 3).s + 0.22, 'impact', 0.6);
  plate(k, 0, 2, { y: 124, size: 24, hero: { 1: 28, 2: 28 } }); plate(k, 3, 4, { y: 432, size: 30, hero: { 3: 38 } }); cut(f, T1(k) - 0.1);
}
// ===== 13 · PAYOFF =====
{
  const k = 13; const g = GT(k); tg(k); const f = shot('nike', k, { x: 0.5, y: 0.45, z: 1.0, shade: 0.35 }, { z: 1.25 }); cue(T0(k), 'riser', 0.3);
  const d = div('inset:0;background:linear-gradient(180deg,#8E1119,#3A060A)', g); fade(d, W(k, 4).s - 0.3, 0.4); const m = man(70, 190, 220, '#FFFFFF', g); fade(m, W(k, 4).s - 0.25, 0.35); tl.to(m, { rotation: 6, y: -6, duration: 1.4, ease: 'sine.inOut' }, W(k, 4).s); cue(W(k, 6).s, 'impact', 0.5);
  plate(k, 0, 3, { y: 124, size: 27, hero: { 1: 33, 2: 33 } }); plate(k, 4, 6, { y: 436, size: 29, hero: { 6: 42 } }); fadeOut(d, T1(k) - 0.15, 0.3); fadeOut(m, T1(k) - 0.2, 0.25); cut(f, T1(k) - 0.1);
}
// ===== 14 · Inspiration or theft? =====
{
  const k = 14, g = G(k); tg(k); const a = pic('lifec', 190, 194, 146, g), b = pic('nikec', 24, 194, 146, g); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  tag('LIFE 1984', 0, 0, T0(k) + 0.4, g, { ltr: true, css: 'left:224px;top:404px' }); tag('Nike 1985', 0, 0, T0(k) + 0.5, g, { ltr: true, css: 'left:58px;top:404px' });
  say(k, 0, 1, { y: 124, size: 30 }); say(k, 2, 4, { y: 446, size: 32, hero: { 2: 38, 4: 38 } }); cue(W(k, 2).s, 'pop', 0.35); cue(W(k, 4).s, 'pop', 0.35); lastOut(k, g);
}
endCard();
