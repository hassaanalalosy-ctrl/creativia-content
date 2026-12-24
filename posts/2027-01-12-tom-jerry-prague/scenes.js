const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = SC.length - 2;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const RED = '#FF5A5A', YEL = '#FFD84A';
const div = (css, parent, html) => el('div', '', html || '', 'position:absolute;' + css, parent);
const holder = p => el('div', 'holder', '', 'position:absolute;inset:0', p || TX);
const big = (text, y, t, size, parent, o) => { o = o || {}; const n = el('div', 'solo' + (o.plain ? '' : ' hero'), '<span class="wi" dir="ltr">' + esc(text) + '</span>', 'left:0;right:0;text-align:center;top:' + y + 'px;font-size:' + (size || 58) + 'px;' + (o.css || ''), parent || TX); tl.fromTo(n, { scale: 1.6, opacity: 0, filter: 'blur(12px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'back.out(1.5)', immediateRender: true }, t); if (o.out != null) out(n, o.out); return n; };
const pill = n => { const s = (n.querySelector('.wi') || n).style; s.display = 'inline-block'; s.background = 'rgba(6,16,11,0.86)'; s.borderRadius = '18px'; s.padding = '0 18px'; s.lineHeight = '1.25'; return n; };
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
// The weird Tom and Jerry episodes were drawn in communist Prague. Engine 6, extra reel.
const FL = '<rect width="120" height="80" fill="#fff"/><rect y="40" width="120" height="40" fill="#D7141A"/><path d="M0 0L60 40L0 80Z" fill="#11457E"/>';
// ===== 0 · HOOK — the strange faces =====
{
  const k = 0; tg(k, 0.0); const a = full('whale', 0, T1(k) + 0.3, { x: 0.45, y: 0.4, z: 1.25, cx: 180, cy: 290, shade: 0.4 }); camTo(a, 0, { z: 1.05 }, W(k, 5).s, 'power1.out'); const t = W(k, 5).s - 0.2, b = full('scare', t, T1(k) + 0.3, { x: 0.5, y: 0.45, z: 1.0, cx: 180, cy: 280, shade: 0.35 }); iris(b, t, 180, 280, 0.5); camTo(b, t, { z: 1.35 }, T1(k) - t, 'power2.out'); cue(t, 'whoosh', 0.45); cue(W(k, 7).s, 'impact', 0.5);
  plate(k, 0, 4, { y: 124, size: 28, hero: { 3: 38, 4: 38 } }, [2]); plate(k, 5, 7, { y: 428, size: 28, hero: { 6: 36, 7: 40 } }, [1]); fadeOut(a.L, t + 0.6, 0.1); cut(b, T1(k) - 0.1);
}
// ===== 1 · Same characters, different drawing =====
{
  const k = 1, g = G(k); tg(k); const a = pic('classic', 40, 206, 280, g, { h: 104 }), b = pic('odd', 40, 318, 280, g, { h: 104 }); enter(a, T0(k) + 0.05, { x: 80, opacity: 0 }, 0.5); enter(b, W(k, 2).s - 0.15, { x: -80, opacity: 0 }, 0.5); cue(W(k, 2).s, 'pop', 0.4); [[a, 'الأصلية', T0(k) + 0.4], [b, 'الغريبة', W(k, 2).s + 0.2]].forEach(([p, s, t]) => { const n = div('right:8px;top:8px;padding:2px 10px;border-radius:99px;background:rgba(3,10,7,0.82);font-size:13px;font-weight:700', p, s); fade(n, t); });
  say(k, 0, 1, { y: 124, size: 32, hero: { 1: 38 } }); say(k, 2, 7, { y: 440, size: 26, hero: { 3: 31, 4: 31 } }); end(k, g, 'flash');
}
// ===== 2 · Not from America: from Prague =====
{
  const k = 2; tg(k); const f = shot('prague', k, { x: 0.5, y: 0.5, z: 1.0, shade: 0.55 }, { x: 0.6, z: 1.25 }); const g = GT(k), fl = svgBox(FL, 110, 232, 140, 93, g, '0 0 120 80'); enter(fl, W(k, 6).s - 0.1, { scale: 0.3, opacity: 0, rotation: -12 }, 0.55, 'back.out(1.6)'); cue(W(k, 7).s, 'impact', 0.45);
  plate(k, 0, 5, { y: 124, size: 26, hero: { 5: 33 } }, [2]); plate(k, 6, 8, { y: 432, size: 28, hero: { 8: 38 } }, []); cut(f, T1(k) - 0.1);
}
// ===== 3 · 1961: MGM hires Gene Deitch =====
{
  const k = 3, g = G(k); tg(k); const n = big('1961', 206, W(k, 1).s, 76, g, { out: W(k, 5).s - 0.3 }); count(n, 1940, 1961, W(k, 1).s, 1.4); const p = pic('deitch', 84, 200, 192, g); enter(p, W(k, 5).s - 0.12, { y: 60, opacity: 0, rotation: 4 }, 0.55, 'back.out(1.3)'); cue(W(k, 7).s, 'pop', 0.4); sweep(p, W(k, 8).s);
  say(k, 0, 4, { y: 124, size: 24, out: W(k, 5).s - 0.3 }); say(k, 5, 10, { y: 430, size: 27, hero: { 9: 36, 10: 36 } }); end(k, g, 'whip');
}
// ===== 4 · Behind the Iron Curtain =====
{
  const k = 4; tg(k); const f = shot('spring', k, { x: 0.28, y: 0.5, z: 1.0, shade: 0.55 }, { x: 0.42, z: 1.12 }, { how: 'fade' }); const g = GT(k); for (let i = 0; i < 9; i++) { const b = div('left:' + (i * 41 - 2) + 'px;top:0;width:39px;height:640px;background:linear-gradient(90deg,#1A1F22,#3A4449 45%,#14181A);opacity:0.9', g); tl.fromTo(b, { y: -660 }, { y: -430, duration: 0.6, ease: 'bounce.out', immediateRender: true }, W(k, 3).s - 0.1 + Math.abs(i - 4) * 0.04); } cue(W(k, 3).s + 0.2, 'impact', 0.5); tag('براغ، 1968', 24, 560, T0(k) + 0.3, g, { out: T1(k) - 0.4 });
  plate(k, 0, 3, { y: 250, size: 26, hero: { 2: 30, 3: 32 } }, [1, 2]); plate(k, 4, 6, { y: 432, size: 26, hero: { 5: 32, 6: 32 } }); cut(f, T1(k) - 0.1);
}
// ===== 5 · The animators had never seen the cartoon =====
{
  const k = 5, g = G(k); tg(k); const man = (x, c) => { const n = svgBox('<circle cx="50" cy="34" r="25" fill="' + c + '"/><path d="M6 128Q6 70 50 70T94 128Z" fill="' + c + '"/><circle cx="42" cy="30" r="3" fill="#06140C"/><circle cx="58" cy="30" r="3" fill="#06140C"/><path d="M42 44H58" stroke="#06140C" stroke-width="3.5" stroke-linecap="round"/>', x, 262, 100, 128, g, '0 0 100 128'); return n; };
  [[232, '#9BFFC2'], [130, '#2EE86B'], [28, '#9BFFC2']].forEach(([x, c], i) => { const n = man(x, c); enter(n, T0(k) + 0.05 + i * 0.12, { y: 60, opacity: 0 }, 0.45, 'back.out(1.5)'); cue(T0(k) + 0.1 + i * 0.12, 'pop', 0.25); const q = div('left:' + (x + 32) + 'px;top:206px;width:36px;text-align:center;font-weight:800;font-size:46px;color:#FFD84A', g, '؟'); enter(q, W(k, 5).s + i * 0.12, { scale: 0, opacity: 0 }, 0.4, 'back.out(2)'); tl.to(q, { y: -6, duration: 0.4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, W(k, 5).s + 0.4 + i * 0.12); }); cue(W(k, 5).s, 'impact', 0.35);
  say(k, 0, 2, { y: 120, size: 28 }); say(k, 3, 7, { y: 430, size: 27, hero: { 5: 34 } }); end(k, g, 'whip');
}
// ===== 6 · Four prints to learn from =====
{
  const k = 6, g = G(k); tg(k); ['classic', 'cl2', 'cl3', 'cl5'].forEach((n, i) => { const x = i % 2 ? 24 : 190, y = 222 + Math.floor(i / 2) * 100, p = pic(n, x, y, 146, g, { h: 94 }), t = W(k, 1).s - 0.1 + i * 0.22; enter(p, t, { scale: 1.6, opacity: 0, rotation: i % 2 ? -8 : 8 }, 0.4); cue(t + 0.1, 'camera', 0.35); });
  say(k, 0, 3, { y: 122, size: 25, hero: { 1: 31 } }); say(k, 4, 6, { y: 430, size: 28, hero: { 5: 36 } }); end(k, g, 'flash');
}
// ===== 7 · Budget: $10,000 against $40,000+ =====
{
  const k = 7, g = G(k); tg(k); const base = div('left:40px;top:404px;width:280px;height:3px;background:rgba(155,255,194,0.4)', g); [[206, 44, '#FFD84A', 10, 1, 0], [58, 172, '#2EE86B', 40, 4, 1]].forEach(([x, h, c, v, i, plus]) => { const b = div('left:' + x + 'px;top:' + (404 - h) + 'px;width:96px;height:' + h + 'px;border-radius:12px 12px 0 0;background:' + c + ';transform-origin:50% 100%', g); tl.fromTo(b, { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: 'power3.out', immediateRender: true }, W(k, i).s - 0.05); const n = div('left:' + (x - 20) + 'px;width:136px;top:' + (404 - h - 36) + 'px;text-align:center;direction:ltr;font-weight:800;font-size:24px;color:#EFF7F1', g, ''); fade(n, W(k, i).s); count(n, 0, v * 1000, W(k, i).s, 0.7, u => '$' + Math.round(u).toLocaleString('en-US') + (plus ? '+' : '')); cue(W(k, i).s + 0.3, 'pop', 0.35); });
  say(k, 0, 3, { y: 112, size: 25, hero: { 1: 29, 2: 29 } }); say(k, 4, 8, { y: 428, size: 27, hero: { 7: 34, 8: 34 } }); end(k, g, 'whip');
}
// ===== 8 · Deitch himself disliked the violence =====
{
  const k = 8; tg(k); const f = shot('dicky', k, { x: 0.6, y: 0.5, z: 1.15, shade: 0.45 }, { x: 0.5, z: 1.0 }); const g = GT(k), p = pic('deitch', 24, 236, 104, g); enter(p, W(k, 1).s - 0.1, { x: -90, opacity: 0 }, 0.5); cue(W(k, 1).s, 'pop', 0.35);
  plate(k, 0, 2, { y: 124, size: 28, hero: { 1: 36 } }); plate(k, 3, 8, { y: 420, size: 27, hero: { 6: 35 } }, [2]); cut(f, T1(k) - 0.1);
}
// ===== 9-10 · Names changed in the credits =====
{
  const g = group(T0(9) - 0.1, T1(10) + 0.1); const card = div('left:28px;top:224px;width:304px;height:190px;border-radius:14px;background:linear-gradient(160deg,#1C3F7A,#0E2247);box-shadow:0 24px 50px rgba(0,0,0,0.6);border:6px solid #E9D9A8;box-sizing:border-box;overflow:hidden', g); enter(card, T0(9) + 0.05, { y: 50, opacity: 0, scale: 0.92 }, 0.55);
  div('left:0;right:0;top:14px;text-align:center;direction:ltr;font-weight:700;font-size:13px;letter-spacing:0.12em;color:#E9D9A8', card, 'ANIMATION');
  const row = (y, a, b, t) => { const A = div('left:0;right:0;top:' + y + 'px;text-align:center;direction:ltr;font-weight:800;font-size:25px;color:#fff', card, a), B = div('left:0;right:0;top:' + y + 'px;text-align:center;direction:ltr;font-weight:800;font-size:25px;color:#FFD84A', card, b), l = div('left:42px;width:208px;top:' + (y + 14) + 'px;height:4px;border-radius:2px;background:' + RED + ';transform-origin:0 50%', card); fade(A, T0(9) + 0.4, 0.3); tl.fromTo(l, { scaleX: 0 }, { scaleX: 1, duration: 0.3, immediateRender: true }, t); fadeOut(A, t + 0.35, 0.2); fadeOut(l, t + 0.35, 0.2); tl.fromTo(B, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: true }, t + 0.45); cue(t, 'tick', 0.4); cue(t + 0.5, 'pop', 0.4); };
  row(52, 'Štěpán Koníček', 'Steven Konichek', W(10, 2).s - 0.35); row(112, 'Václav Lídl', 'Victor Little', W(10, 5).s - 0.35);
  tg(9); say(9, 0, 3, { y: 118, size: 26, hero: { 3: 32 } }); say(9, 4, 7, { y: 432, size: 27, hero: { 5: 33 } }); tg(10); say(10, 0, 3, { y: 118, size: 26, hero: { 3: 33 } }); say(10, 4, 6, { y: 432, size: 28, hero: { 6: 38 } }); end(10, g, 'flash');
}
// ===== 11 · 13 episodes, and a death threat =====
{
  const k = 11, g = G(k); tg(k); const n = el('div', 'solo hero', '<span class="wi" dir="ltr">0</span>', 'left:0;right:0;text-align:center;top:196px;font-size:104px', g); fade(n, W(k, 0).s, 0.2); count(n, 0, 13, W(k, 1).s - 0.1, 0.8); fadeOut(n, W(k, 3).s - 0.25, 0.2);
  const p = pic('scare', 60, 210, 240, g, { h: 180 }); enter(p, W(k, 3).s - 0.1, { scale: 1.3, opacity: 0 }, 0.45); const r = div('inset:0;background:radial-gradient(circle at 50% 46%,rgba(255,40,40,0) 38%,rgba(255,30,30,0.5))', g); fade(r, W(k, 6).s, 0.3); tl.to(p, { x: 5, duration: 0.05, yoyo: true, repeat: 9 }, W(k, 8).s); cue(W(k, 8).s, 'impact', 0.55);
  say(k, 0, 2, { y: 124, size: 30, out: W(k, 3).s - 0.25 }); say(k, 3, 8, { y: 424, size: 27, hero: { 8: 38 } }); end(k, g, 'flash', RED);
}
// ===== 12 · PAYOFF =====
{
  const k = 12; tg(k); const f = shot('collect', k, { x: 0.45, y: 0.25, z: 1.35, shade: 0.45 }, { x: 0.5, y: 0.4, z: 1.0 }); cue(T0(k), 'riser', 0.3); plate(k, 0, 0, { y: 124, size: 32 }); plate(k, 1, 5, { y: 428, size: 29, hero: { 2: 36, 3: 36 } }, [2]); cue(W(k, 2).s, 'impact', 0.45); cut(f, T1(k) - 0.1);
}
// ===== 13 · Love them or fear them? =====
{
  const k = 13, g = G(k); tg(k); const a = pic('car', 194, 220, 140, g, { h: 150 }), b = pic('scare', 26, 220, 140, g, { h: 150 }); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5); word('أحبها', 0, 390, 34, W(k, 1).s, { kash: false, hero: false, css: 'left:194px;width:140px;text-align:center;color:#2EE86B', from: 1.4 }); word('أخاف منها', 0, 390, 30, W(k, 5).s, { kash: false, hero: false, css: 'left:26px;width:140px;text-align:center;color:#FF6B6B', from: 1.4 }); cue(W(k, 1).s, 'pop', 0.35); cue(W(k, 5).s, 'pop', 0.35);
  say(k, 0, 6, { y: 122, size: 27 }); lastOut(k, g);
}
endCard();
