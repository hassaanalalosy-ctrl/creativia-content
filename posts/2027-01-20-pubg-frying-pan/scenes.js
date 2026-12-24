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
// PUBG's bulletproof frying pan: two mistakes in a row. Engine 6, extra reel. The pan, bullets and grenade are drawn here.
const PAN = '<defs><radialGradient id="pg" cx="38%" cy="32%"><stop offset="0" stop-color="#6A7378"/><stop offset="0.55" stop-color="#343B3F"/><stop offset="1" stop-color="#171B1D"/></radialGradient></defs><rect x="90" y="176" width="20" height="104" rx="10" fill="#23292C" stroke="#4C565B" stroke-width="2"/><circle cx="100" cy="266" r="4.5" fill="#0B0E0F"/><path d="M84 188L116 188L110 168H90Z" fill="#23292C"/><circle cx="100" cy="96" r="92" fill="#4C565B"/><circle cx="100" cy="96" r="84" fill="url(#pg)"/><circle cx="100" cy="96" r="70" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="3"/><path d="M46 60A66 66 0 0 1 92 30" stroke="rgba(255,255,255,0.35)" stroke-width="7" fill="none" stroke-linecap="round"/>';
const pan = (x, y, w, p) => { const n = svgBox(PAN, x, y, w, w * 1.42, p, '0 0 200 284'); n.style.filter = 'drop-shadow(0 18px 30px rgba(0,0,0,0.6))'; return n; };
const BUL = '<path d="M0 12Q0 0 18 0H54V24H18Q0 24 0 12Z" fill="#E7B64A"/><rect x="50" y="1" width="10" height="22" fill="#B9852A"/><path d="M8 7H44" stroke="rgba(255,255,255,0.6)" stroke-width="3" stroke-linecap="round"/>';
const NADE = '<rect x="24" y="0" width="22" height="14" rx="3" fill="#7F8E95"/><path d="M46 6Q66 8 62 40" stroke="#C9D3D8" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="35" cy="48" rx="28" ry="34" fill="#3F6B3A"/><path d="M10 38H60M8 54H62M35 14V82M20 18V78M50 18V78" stroke="#2A4A27" stroke-width="3"/>';
const spark = (x, y, t, g) => { for (let i = 0; i < 9; i++) { const a = i * 0.7, s = div('left:' + x + 'px;top:' + y + 'px;width:14px;height:3px;border-radius:2px;background:' + (i % 2 ? '#FFD84A' : '#FFF3C4') + ';transform:rotate(' + a * 57.3 + 'deg)', g); tl.set(s, { opacity: 0 }, 0); tl.set(s, { opacity: 1 }, t); tl.fromTo(s, { x: 0, y: 0 }, { x: Math.cos(a) * 46, y: Math.sin(a) * 46, duration: 0.3, ease: 'power2.out', immediateRender: false }, t); tl.to(s, { opacity: 0, duration: 0.12 }, t + 0.22); } cue(t, 'click', 0.5); };
// bullets fly at the pan and bounce off
const shots = (g, X, Y, t0, n, gap) => { for (let i = 0; i < n; i++) { const t = t0 + i * gap, dy = [-34, 18, -8, 34, -22][i % 5], b = svgBox(BUL, 380, Y + dy, 44, 18, g, '0 0 60 24'); tl.fromTo(b, { x: 0 }, { x: X - 380, duration: 0.24, ease: 'none', immediateRender: true }, t); tl.to(b, { x: X - 380 + 90, y: dy < 0 ? -130 : 120, rotation: 220, opacity: 0, duration: 0.45, ease: 'power1.out' }, t + 0.24); spark(X, Y + dy + 8, t + 0.24, g); } };
// ===== 0 · HOOK =====
{
  const k = 0; tg(k, 0.0); const f = full('map', 0, T1(k) + 0.3, { x: 0.45, y: 0.45, z: 1.5, cx: 180, cy: 300, shade: 0.75 }); camTo(f, 0, { x: 0.55, z: 1.2 }, T1(k), 'none'); const g = GT(k), p = pan(60, 238, 128, g); tl.fromTo(p, { y: 120, rotation: -40, scale: 0.7 }, { y: 0, rotation: 0, scale: 1, duration: 0.6, ease: 'back.out(1.4)', immediateRender: true }, 0); shots(g, 184, 292, 0.75, 9, 0.42); tl.to(p, { x: -6, duration: 0.05, yoyo: true, repeat: 1 }, 0.99);
  for (let i = 1; i < 9; i++) tl.to(p, { x: -6, duration: 0.05, yoyo: true, repeat: 1 }, 0.99 + i * 0.42);
  plate(k, 0, 4, { y: 124, size: 27, hero: { 2: 34, 4: 34 } }, [2]); plate(k, 5, 6, { y: 436, size: 32, hero: { 6: 42 } }); cue(W(k, 6).s, 'impact', 0.45); fadeOut(g, T1(k) - 0.25, 0.25); cut(f, T1(k) - 0.1);
}
// ===== 1 · Two mistakes in a row =====
{
  const k = 1, g = G(k); tg(k); const p = pan(126, 190, 108, g); enter(p, T0(k) + 0.05, { scale: 0.7, opacity: 0 }, 0.45); [[30, 178, '1'], [252, 178, '2']].forEach(([x, y, c], i) => { const n = div('left:' + x + 'px;top:' + (y + 50) + 'px;width:78px;height:78px;border-radius:50%;background:' + RED + ';text-align:center;font-weight:800;font-size:48px;line-height:78px;direction:ltr;box-shadow:0 10px 26px rgba(0,0,0,0.5)', g, c), t = W(k, 4).s - 0.1 + i * 0.35; enter(n, t, { scale: 0, opacity: 0, rotation: -40 }, 0.45, 'back.out(1.9)'); cue(t + 0.08, 'impact', 0.4); });
  say(k, 0, 2, { y: 124, size: 29, hero: { 2: 34 } }); say(k, 3, 6, { y: 436, size: 29, hero: { 4: 40 } }); end(k, g, 'flash', RED);
}
// ===== 2 · Brendan Greene and a Japanese film =====
{
  const k = 2; tg(k); const f = shot('greene', k, { x: 0.45, y: 0.3, z: 1.0, shade: 0.45 }, { z: 1.15 }); plate(k, 0, 2, { y: 124, size: 27, hero: { 0: 33 } }); plate(k, 3, 7, { y: 428, size: 27, hero: { 3: 34, 4: 34 } }, [1]); cue(W(k, 3).s, 'pop', 0.4); cut(f, T1(k) - 0.1);
}
// ===== 3 · He remembered a pan =====
{
  const k = 3, g = G(k); tg(k); const c = svgBox('<path d="M60 150Q10 146 14 98Q-8 58 40 42Q60 0 116 14Q168 -8 202 32Q262 30 262 84Q286 132 232 148Q206 172 160 156Q110 176 60 150Z" fill="rgba(239,247,241,0.95)"/><circle cx="66" cy="184" r="12" fill="rgba(239,247,241,0.95)"/><circle cx="46" cy="206" r="7" fill="rgba(239,247,241,0.95)"/>', 46, 220, 256, 198, g, '0 0 276 214'); enter(c, T0(k) + 0.05, { scale: 0.6, opacity: 0 }, 0.5, 'back.out(1.4)'); const p = pan(130, 230, 86, g); enter(p, W(k, 2).s - 0.05, { scale: 0.2, opacity: 0, rotation: -60 }, 0.5, 'back.out(1.7)'); cue(W(k, 3).s, 'pop', 0.4); tl.to(p, { rotation: 12, duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, W(k, 3).s + 0.3);
  say(k, 0, 3, { y: 122, size: 28, hero: { 3: 38 } }); say(k, 4, 5, { y: 436, size: 30, hero: { 5: 36 } }); end(k, g, 'whip');
}
// ===== 4 · There was no pan: it was a pot lid =====
{
  const k = 4, g = G(k), sv = marks(g); tg(k); const p = pan(206, 224, 104, g); enter(p, T0(k) + 0.05, { y: 40, opacity: 0 }, 0.45); path(sv, 'M208 232L308 362M308 232L208 362', W(k, 3).s, 0.35, { color: RED, width: 8 }); cue(W(k, 3).s, 'impact', 0.5); tl.to(p, { opacity: 0.4, duration: 0.3 }, W(k, 4).s);
  const l = pic('lid', 24, 246, 160, g); enter(l, W(k, 6).s - 0.12, { x: -70, opacity: 0, rotation: -8 }, 0.5, 'back.out(1.4)'); cue(W(k, 6).s, 'pop', 0.45);
  say(k, 0, 4, { y: 124, size: 27, hero: { 2: 33, 3: 33 } }); say(k, 5, 7, { y: 434, size: 31, hero: { 6: 40, 7: 40 } }); end(k, g, 'flash');
}
// ===== 5 · Second: a pan that swats grenades =====
{
  const k = 5, g = G(k); tg(k); const p = pan(60, 214, 116, g); enter(p, T0(k) + 0.05, { x: -80, opacity: 0 }, 0.45); const t = W(k, 3).s, n = svgBox(NADE, 380, 236, 56, 70, g, '0 0 70 84'); tl.fromTo(n, { x: 0, rotation: 0 }, { x: -210, y: 10, rotation: -300, duration: 0.5, ease: 'power1.in', immediateRender: true }, t - 0.45); tl.to(p, { rotation: 38, x: 26, duration: 0.12, ease: 'power3.in' }, t - 0.08); tl.to(p, { rotation: 0, x: 0, duration: 0.5, ease: 'elastic.out(1,0.5)' }, t + 0.06); spark(196, 280, t + 0.05, g); cue(t + 0.05, 'impact', 0.55); tl.to(n, { x: 60, y: -120, rotation: 400, duration: 0.8, ease: 'power2.out' }, t + 0.05);
  say(k, 0, 0, { y: 124, size: 34, hero: { 0: 42 } }); say(k, 1, 5, { y: 430, size: 27, hero: { 4: 35 } }); end(k, g, 'whip');
}
// ===== 6 · A test, then everyone went to sleep =====
{
  const k = 6, g = G(k); tg(k); const w = div('left:28px;top:226px;width:304px;height:172px;border-radius:14px;background:#0E1512;border:1.5px solid rgba(155,255,194,0.35);overflow:hidden;direction:ltr;text-align:left', g, '<div style="height:26px;background:#18231E;display:flex;gap:6px;align-items:center;padding-left:10px"><i style="width:9px;height:9px;border-radius:50%;background:#FF5F57"></i><i style="width:9px;height:9px;border-radius:50%;background:#FEBC2E"></i><i style="width:9px;height:9px;border-radius:50%;background:#28C840"></i></div>'); enter(w, T0(k) + 0.05, { y: 50, opacity: 0 }, 0.5);
  ['item: frying_pan', 'collision = true', '// just a test'].forEach((s, i) => { const l = div('left:18px;top:' + (44 + i * 36) + 'px;font-family:monospace;font-size:20px;white-space:nowrap;color:' + ['#EFF7F1', '#2EE86B', '#7F9388'][i], w, s), t = [W(k, 0).s, W(k, 2).s, W(k, 4).s][i]; tl.fromTo(l, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'steps(12)', immediateRender: true }, t); cue(t + 0.1, 'tick', 0.35); });
  const d = div('inset:0;background:rgba(2,6,14,0.72)', w); fade(d, W(k, 6).s, 0.5); ['z', 'z', 'Z'].forEach((c, i) => { const z = div('left:' + (128 + i * 30) + 'px;top:' + (100 - i * 24) + 'px;font-weight:800;font-size:' + (26 + i * 12) + 'px;color:#9BFFC2', w, c); enter(z, W(k, 7).s - 0.1 + i * 0.16, { y: 16, opacity: 0 }, 0.35); });
  say(k, 0, 3, { y: 122, size: 28, hero: { 2: 35, 3: 35 } }); say(k, 4, 7, { y: 430, size: 28, hero: { 7: 36 } }); end(k, g, 'flash');
}
// ===== 7 · It shipped by accident =====
{
  const k = 7, g = G(k); tg(k); const bx = div('left:40px;top:270px;width:280px;height:26px;border-radius:13px;background:rgba(255,255,255,0.12);overflow:hidden', g), b = div('left:0;top:0;bottom:0;width:280px;background:linear-gradient(90deg,#2EE86B,#9BFFC2);transform-origin:0 50%', bx); fade(bx, T0(k)); tl.fromTo(b, { scaleX: 0.05 }, { scaleX: 1, duration: W(k, 2).e - T0(k), ease: 'power1.inOut', immediateRender: true }, T0(k)); const u = div('left:0;right:0;top:224px;text-align:center;direction:ltr;font-weight:700;font-size:26px;color:#9BFFC2', g, 'UPDATE'); fade(u, T0(k)); const p = pan(150, 306, 62, g); enter(p, W(k, 3).s - 0.1, { y: -70, opacity: 0, rotation: -50 }, 0.5, 'bounce.out'); cue(W(k, 3).s, 'impact', 0.55);
  say(k, 0, 2, { y: 124, size: 28, hero: { 1: 33 } }); say(k, 3, 3, { y: 432, size: 42, hero: { 3: 52 } }); end(k, g, 'whip');
}
// ===== 8 · Players discover it stops every bullet, even on your back =====
{
  const k = 8; tg(k); const f = shot('helmet', k, { x: 0.5, y: 0.4, z: 1.0, shade: 0.6 }, { z: 1.15 }); const g = GT(k), p = pan(70, 226, 118, g); enter(p, T0(k) + 0.05, { scale: 0.5, opacity: 0 }, 0.45, 'back.out(1.5)'); shots(g, 180, 280, W(k, 2).s - 0.1, 7, 0.4);
  plate(k, 0, 3, { y: 124, size: 26, hero: { 2: 32, 3: 32 } }, [1]); plate(k, 4, 8, { y: 432, size: 27, hero: { 8: 37 } }, [1]); fadeOut(g, T1(k) - 0.3, 0.25); cut(f, T1(k) - 0.1);
}
// ===== 9 · Greene was shocked, loved it, kept it =====
{
  const k = 9; tg(k); const f = shot('greene', k, { x: 0.45, y: 0.28, z: 1.5, shade: 0.45 }, { z: 1.2 }); cue(W(k, 1).s, 'impact', 0.45); const g = GT(k), h = div('left:254px;top:330px;width:90px;text-align:center;font-size:66px', g, '👍'); enter(h, W(k, 3).s - 0.1, { scale: 0, opacity: 0, rotation: -30 }, 0.5, 'back.out(1.9)'); cue(W(k, 3).s, 'pop', 0.45);
  plate(k, 0, 1, { y: 124, size: 30, hero: { 1: 40 } }); plate(k, 2, 5, { y: 428, size: 28, hero: { 3: 36 } }, [1]); cut(f, T1(k) - 0.1);
}
// ===== 10 · The symbol of PUBG =====
{
  const k = 10, g = G(k); tg(k); const gl = div('left:30px;top:160px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(255,216,74,0.5),rgba(255,216,74,0) 68%)', g); fade(gl, W(k, 2).s, 0.6); const p = pan(108, 200, 144, g); enter(p, T0(k) + 0.1, { rotation: -200, scale: 0.3, opacity: 0 }, 0.8, 'back.out(1.3)'); cue(W(k, 2).s, 'whoosh-soft', 0.4); cue(W(k, 4).s, 'shimmer', 0.5); tl.to(p, { rotation: 8, duration: 0.7, yoyo: true, repeat: 3, ease: 'sine.inOut' }, W(k, 3).s);
  say(k, 0, 1, { y: 124, size: 30 }); say(k, 2, 5, { y: 430, size: 29, hero: { 4: 37, 5: 37 } }); end(k, g, 'flash', YEL);
}
// ===== 11 · Iraq's parliament voted to ban it; people kept playing =====
{
  const k = 11, g = G(k); tg(k); const ph = div('left:116px;top:220px;width:124px;height:186px;border-radius:22px;background:#0B0E0F;border:5px solid #3A4449;box-sizing:border-box;overflow:hidden;box-shadow:0 22px 44px rgba(0,0,0,0.55)', g, '<img src="' + IMG.map.src + '" style="width:100%;height:100%;object-fit:cover;opacity:0.85">'); enter(ph, T0(k) + 0.05, { y: 60, opacity: 0 }, 0.5); const p = pan(150, 248, 58, g); fade(p, T0(k) + 0.3);
  const s = div('left:66px;top:274px;width:228px;height:74px;border:6px solid ' + RED + ';border-radius:14px;color:' + RED + ';font-weight:800;font-size:42px;line-height:60px;text-align:center;background:rgba(3,10,7,0.75)', g, 'محظورة'); tl.fromTo(s, { scale: 2.6, opacity: 0, rotation: -18 }, { scale: 1, opacity: 1, rotation: -8, duration: 0.35, ease: 'power4.in', immediateRender: true }, W(k, 4).s - 0.15); cue(W(k, 4).s + 0.18, 'impact', 0.6); tl.to(s, { y: 260, rotation: 30, opacity: 0, duration: 0.6, ease: 'power2.in' }, W(k, 6).s - 0.1); tl.to(ph, { rotation: 4, duration: 0.09, yoyo: true, repeat: 11 }, W(k, 7).s - 0.1); cue(W(k, 7).s, 'pop', 0.4);
  say(k, 0, 0, { y: 124, size: 36, hero: { 0: 44 }, out: W(k, 1).s - 0.24 }); say(k, 1, 4, { y: 124, size: 27, hero: { 4: 35 } }); say(k, 5, 7, { y: 434, size: 29, hero: { 7: 37 } }); end(k, g, 'whip');
}
// ===== 12 · PAYOFF =====
{
  const k = 12; tg(k); const f = shot('map', k, { x: 0.5, y: 0.5, z: 1.8, shade: 0.75 }, { z: 1.1 }); cue(T0(k), 'riser', 0.3); const g = GT(k), p = pan(114, 206, 130, g); enter(p, T0(k) + 0.05, { scale: 0.3, opacity: 0 }, 0.6, 'back.out(1.4)'); shots(g, 234, 268, W(k, 1).s, 4, 0.45);
  plate(k, 0, 3, { y: 124, size: 28, hero: { 1: 34, 2: 34 } }); plate(k, 4, 6, { y: 432, size: 31, hero: { 6: 44 } }); cue(W(k, 6).s, 'impact', 0.5); fadeOut(g, T1(k) - 0.3, 0.25); cut(f, T1(k) - 0.1);
}
// ===== 13 · PUBG or Fortnite? =====
{
  const k = 13, g = G(k); tg(k); const bx = (x, c, a) => div('left:' + x + 'px;top:210px;width:140px;height:186px;border-radius:18px;background:linear-gradient(180deg,' + c + ');box-shadow:0 20px 40px rgba(0,0,0,0.45)', g), a = bx(194, '#C98A1B,#5A3A08'), b = bx(26, '#3E7BF0,#5B2A9C'); pan(26, 24, 88, a); div('left:0;right:0;top:44px;text-align:center;font-size:78px;line-height:96px', b, '🏗️'); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5); [[a, 2], [b, 5]].forEach(([n, i]) => { tl.to(n, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1 }, W(k, i).s); cue(W(k, i).s, 'pop', 0.35); });
  word('ببجي', 0, 412, 32, W(k, 2).s, { kash: false, hero: false, css: 'left:194px;width:140px;text-align:center;color:#FFD84A', from: 1.4 }); word('فورتنايت', 0, 412, 32, W(k, 5).s, { kash: false, hero: false, css: 'left:26px;width:140px;text-align:center;color:#8FB4FF', from: 1.4 }); say(k, 0, 5, { y: 118, size: 25 }); lastOut(k, g);
}
endCard();
