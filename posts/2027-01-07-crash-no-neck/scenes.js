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
// Why Crash Bandicoot has no neck: a character drawn by a weak screen. Engine 6. Low-res versions and TV frames are illustrations made here.
const im = (name, x, y, w, p, css) => { const q = IMG[name], n = div('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + Math.round(w * q.h / q.w) + 'px;' + (css || ''), p, '<img src="' + q.src + '" style="width:100%;height:100%;display:block">'); n.style.filter = 'drop-shadow(0 16px 26px rgba(0,0,0,0.5))'; return n; };
const PX = 'image-rendering:pixelated;';
const ORG = '#FF7A1A';
const glow = (g, c, y) => div('left:10px;top:' + (y || 150) + 'px;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,' + c + ',rgba(0,0,0,0) 68%)', g);
// a chunky 90s TV; returns its screen
const TV = (x, y, w, g) => { const h = w * 0.76, b = div('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:18px;background:linear-gradient(180deg,#3A3F44,#1B1E21);box-shadow:0 22px 44px rgba(0,0,0,0.6)', g); b.sc = div('left:6%;top:7%;width:' + w * 0.88 + 'px;height:' + w * 0.66 * 0.94 + 'px;border-radius:12px;overflow:hidden;background:#000', b); return b; };
// ===== 0 · HOOK =====
{
  const k = 0, g = G(k); tg(k, 0.0); glow(g, 'rgba(255,122,26,0.4)'); const c = im('crash', 92, 200, 176, g); tl.fromTo(c, { scale: 0.75, y: 60 }, { scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.6)', immediateRender: true }, 0); cue(0.1, 'whoosh', 0.4); tl.to(c, { rotation: 3, duration: 0.5, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 0.6);
  const sv = marks(g), t = W(k, 5).s; path(sv, 'M20 328H100', t - 0.1, 0.3, { color: YEL, width: 6 }); path(sv, 'M84 314L102 328L84 342', t + 0.1, 0.2, { color: YEL, width: 6 }); const q = div('left:22px;top:262px;width:56px;text-align:center;font-weight:800;font-size:54px;line-height:56px;color:' + YEL, g, '؟'); enter(q, t, { scale: 0, opacity: 0 }, 0.4, 'back.out(2)'); cue(t, 'impact', 0.5);
  say(k, 0, 5, { y: 116, size: 27, hero: { 2: 34, 5: 34 } }); say(k, 6, 8, { y: 512, size: 29, hero: { 7: 36 } }); end(k, g, 'whip');
}
// ===== 1 · The orange is a trick too =====
{
  const k = 1, g = G(k); tg(k); const a = im('poly', 98, 196, 164, g); enter(a, T0(k) + 0.02, { rotation: -25, scale: 0.6, opacity: 0 }, 0.5, 'back.out(1.5)'); const gl = glow(g, 'rgba(255,122,26,0.55)', 140); g.insertBefore(gl, a); fade(gl, W(k, 1).s, 0.4); cue(W(k, 1).s, 'shimmer', 0.4);
  say(k, 0, 1, { y: 122, size: 31, hero: { 1: 40 } }); say(k, 2, 6, { y: 446, size: 30, hero: { 6: 42 } }); cue(W(k, 6).s, 'impact', 0.45); end(k, g, 'flash', ORG);
}
// ===== 2 · 1994: a small studio vs Mario and Sonic =====
{
  const k = 2, g = G(k); tg(k); const a = pic('gavin', 186, 204, 142, g, { h: 178, pos: '50% 20%' }), b = pic('rubin', 32, 204, 142, g, { h: 178, pos: '50% 20%' }); enter(a, T0(k) + 0.05, { x: 80, opacity: 0 }, 0.5); enter(b, T0(k) + 0.2, { x: -80, opacity: 0 }, 0.5); [[a, 'Andy Gavin'], [b, 'Jason Rubin']].forEach(([p, s]) => div('left:8px;bottom:8px;padding:2px 9px;border-radius:99px;background:rgba(3,10,7,0.85);font-size:12px;font-weight:700;direction:ltr', p, s));
  const t = W(k, 7).s - 0.15; tl.to(a, { x: 40, opacity: 0, duration: 0.3 }, t); tl.to(b, { x: -40, opacity: 0, duration: 0.3 }, t); const m = white(pic('mario', 196, 204, 134, g)), s = pic('sonic', 30, 204, 134, g, { h: 178 }); enter(m, W(k, 8).s - 0.12, { y: 60, opacity: 0, rotation: 8 }, 0.45, 'back.out(1.6)'); enter(s, W(k, 9).s - 0.12, { y: 60, opacity: 0, rotation: -8 }, 0.45, 'back.out(1.6)'); cue(W(k, 8).s, 'pop', 0.45); cue(W(k, 9).s, 'pop', 0.45);
  say(k, 0, 4, { y: 116, size: 26, hero: { 1: 31, 2: 31 } }); say(k, 5, 9, { y: 430, size: 27, hero: { 6: 33, 8: 35, 9: 35 } }); end(k, g, 'whip');
}
// ===== 3 · Willie the Wombat =====
{
  const k = 3, g = G(k); tg(k); const w = pic('wombat', 60, 206, 240, g, { h: 190 }); enter(w, T0(k) + 0.05, { scale: 0.7, opacity: 0 }, 0.5, 'back.out(1.4)'); const t = W(k, 4).s - 0.1; tl.to(w, { scale: 0.4, x: 100, y: 60, opacity: 0, duration: 0.4 }, t);
  ['w2', 'w3', 'w1'].forEach((n, i) => { const p = pic(n, i === 1 ? 96 : 48, 206, i === 1 ? 168 : 264, g, i === 1 ? {} : { h: 200 }); enter(p, t + 0.05 + i * 0.42, { x: i % 2 ? -260 : 260, rotation: 12, opacity: 0 }, 0.45); if (i < 2) fadeOut(p, t + 0.05 + (i + 1) * 0.42 + 0.2, 0.2); cue(t + 0.1 + i * 0.42, 'pop', 0.35); });
  say(k, 0, 3, { y: 116, size: 27, hero: { 2: 33, 3: 33 } }); say(k, 4, 6, { y: 434, size: 30, hero: { 5: 38, 6: 38 } }); end(k, g, 'flash');
}
// ===== 4 · The screen: only 240 lines =====
{
  const k = 4, g = G(k); tg(k); const tv = TV(54, 208, 236, g); enter(tv, T0(k) + 0.05, { y: 60, opacity: 0 }, 0.5); div('inset:0', tv.sc, '<img src="' + IMG.screen.src + '" style="width:100%;height:100%;' + PX + '">'); const ln = div('inset:0;background:repeating-linear-gradient(180deg,rgba(0,0,0,0.42) 0 1.4px,rgba(0,0,0,0) 1.4px 4px)', tv.sc); fade(ln, W(k, 2).s, 0.3);
  const sv = marks(g); path(sv, 'M314 222V366M304 222H324M304 366H324', W(k, 3).s, 0.45, { color: YEL, width: 4 }); const n = div('left:54px;width:236px;top:394px;text-align:center;direction:ltr;font-weight:800;font-size:34px;line-height:38px;color:' + YEL, g, '0'); fade(n, W(k, 3).s); count(n, 0, 240, W(k, 4).s - 0.1, 0.9); cue(W(k, 5).s, 'impact', 0.45);
  say(k, 0, 2, { y: 122, size: 29, hero: { 2: 38 } }); say(k, 3, 7, { y: 446, size: 27, hero: { 4: 33, 5: 33 } }); end(k, g, 'whip');
}
// ===== 5 · Crash himself: ~50 pixels tall =====
{
  const k = 5, g = G(k); tg(k); const a = im('crash', 110, 200, 128, g), b = im('pix', 110, 200, 128, g, PX); b.querySelector('img').style.cssText += PX; enter(a, T0(k) + 0.02, { scale: 0.7, opacity: 0 }, 0.45); const t = W(k, 3).s; tl.to(a, { opacity: 0, duration: 0.15 }, t); tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: true }, t); cue(t, 'click', 0.5);
  const sv = marks(g); path(sv, 'M272 204V414M260 204H284M260 414H284', W(k, 3).s, 0.45, { color: YEL, width: 4 }); const n = div('left:286px;width:62px;top:288px;text-align:center;direction:ltr;font-weight:800;font-size:38px;line-height:42px;color:' + YEL, g, '~50'); enter(n, W(k, 5).s - 0.05, { scale: 1.8, opacity: 0 }, 0.4, 'back.out(1.6)'); cue(W(k, 5).s, 'impact', 0.5);
  say(k, 0, 2, { y: 118, size: 29, hero: { 1: 37 } }); say(k, 3, 6, { y: 438, size: 28, hero: { 5: 35, 6: 35 } }); end(k, g, 'flash');
}
// ===== 6 · Bigger head, no neck =====
{
  const k = 6, g = G(k); tg(k); const bx = (x, n, w) => { const c = div('left:' + x + 'px;top:210px;width:146px;height:176px;border-radius:18px;background:rgba(255,255,255,0.07);border:1.5px solid rgba(155,255,194,0.28);box-sizing:border-box', g), i = im(n, (146 - w) / 2, 88 - w * IMG[n].h / IMG[n].w / 2, w, c); i.querySelector('img').style.cssText += PX; return c; }, a = bx(188, 'f1', 78), b = bx(26, 'f2', 132);
  enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.45); enter(b, W(k, 0).s, { scale: 0.4, opacity: 0 }, 0.55, 'back.out(1.8)'); cue(W(k, 1).s, 'pop', 0.45); const sv = marks(g); path(sv, 'M204 226L318 370M318 226L204 370', W(k, 4).s - 0.1, 0.35, { color: RED, width: 7 }); cue(W(k, 4).s, 'impact', 0.45); tl.to(b, { scale: 1.06, borderColor: '#2EE86B', duration: 0.3 }, W(k, 5).s);
  say(k, 0, 3, { y: 116, size: 28, hero: { 1: 35, 3: 35 } }); say(k, 4, 7, { y: 434, size: 28, hero: { 6: 34, 7: 34 } }); end(k, g, 'whip');
}
// ===== 7 · Red bleeds on old TVs =====
{
  const k = 7, g = G(k); tg(k); const tv = TV(46, 206, 268, g); enter(tv, T0(k) + 0.02, { y: 50, opacity: 0 }, 0.45); tv.sc.style.background = 'linear-gradient(180deg,#24506B,#1B3A2C)'; const r = im('red', 48, 6, 118, tv.sc), c = im('crash', 72, 6, 88, tv.sc); fade(r, T0(k) + 0.1); tl.to(r, { x: 5, duration: 0.06, yoyo: true, repeat: 9 }, W(k, 2).s); cue(W(k, 2).s, 'whoosh-soft', 0.4);
  div('inset:0;background:repeating-linear-gradient(180deg,rgba(0,0,0,0.3) 0 1.4px,rgba(0,0,0,0) 1.4px 4px)', tv.sc); const t = W(k, 5).s; fadeOut(r, t, 0.2); tl.fromTo(c, { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: true }, t + 0.05); cue(t + 0.1, 'pop', 0.5);
  say(k, 0, 4, { y: 116, size: 26, hero: { 1: 33, 2: 33 } }); const s = say(k, 5, 6, { y: 440, size: 30, hero: { 6: 40 } }); end(k, g, 'flash', ORG);
}
// ===== 8 · So: no lava levels =====
{
  const k = 8, g = G(k); tg(k); const bx = div('left:30px;top:206px;width:300px;height:206px;border-radius:18px;overflow:hidden;background:linear-gradient(180deg,#3A0E06,#7A1E08 40%,#FF5A12 72%,#FF8A1F)', g); enter(bx, T0(k) + 0.02, { y: 50, opacity: 0 }, 0.45);
  for (let i = 0; i < 12; i++) { const b = div('left:' + (10 + (i * 53) % 280) + 'px;top:' + (120 + (i * 29) % 70) + 'px;width:' + (10 + i % 4 * 6) + 'px;height:' + (10 + i % 4 * 6) + 'px;border-radius:50%;background:rgba(255,214,90,0.6)', bx); tl.fromTo(b, { y: 30, opacity: 0 }, { y: -40, opacity: 1, duration: 0.9, repeat: 3, ease: 'sine.out', immediateRender: true }, T0(k) + i * 0.11); }
  const c = im('crash', 100, 18, 100, bx); c.style.filter = 'none'; fade(c, T0(k) + 0.1); tl.to(c, { opacity: 0.16, y: 22, duration: 0.7 }, W(k, 1).s); const sv = marks(g); path(sv, 'M62 226L298 392M298 226L62 392', W(k, 5).s, 0.35, { color: '#fff', width: 9 }); cue(W(k, 5).s, 'impact', 0.55);
  say(k, 0, 1, { y: 122, size: 31, hero: { 1: 40 } }); say(k, 2, 7, { y: 438, size: 27, hero: { 7: 38 } }); end(k, g, 'whip');
}
// ===== 9 · Dark gloves keep the hands visible =====
{
  const k = 9, g = G(k); tg(k); const c = im('crash', 100, 200, 134, g); enter(c, T0(k) + 0.02, { scale: 0.8, opacity: 0 }, 0.4); const sv = marks(g); [[118, 324], [218, 346]].forEach(([x, y], i) => { path(sv, 'M' + (x + 26) + ' ' + y + 'A26 26 0 1 1 ' + (x + 25.9) + ' ' + (y - 1), W(k, 1).s - 0.1 + i * 0.2, 0.4, { color: YEL, width: 5 }); cue(W(k, 1).s + i * 0.2, 'pop', 0.4); }); tl.to(c, { filter: 'brightness(1.12)', duration: 0.3 }, W(k, 3).s);
  say(k, 0, 1, { y: 122, size: 31, hero: { 0: 38, 1: 38 } }); say(k, 2, 7, { y: 444, size: 27, hero: { 3: 34, 5: 34 } }); end(k, g, 'flash');
}
// ===== 10 · Short trousers: the ankles flickered =====
{
  const k = 10, g = G(k); tg(k); const c = im('legs', 86, 206, 188, g); c.querySelector('img').style.cssText += PX; enter(c, T0(k) + 0.02, { y: 60, opacity: 0 }, 0.45); const fl = div('left:0;right:0;top:70%;height:14%;background:repeating-linear-gradient(90deg,rgba(255,255,255,0.9) 0 6px,rgba(255,122,26,0.9) 6px 12px);mix-blend-mode:screen', c); tl.set(fl, { opacity: 0 }, 0); for (let i = 0; i < 10; i++) tl.set(fl, { opacity: i % 2 ? 0 : 0.55 }, W(k, 4).s + i * 0.1); cue(W(k, 6).s, 'tick', 0.5);
  say(k, 0, 2, { y: 122, size: 30, hero: { 1: 36, 2: 36 } }); say(k, 3, 7, { y: 440, size: 28, hero: { 6: 36 } }); end(k, g, 'whip');
}
// ===== 11 · PAYOFF =====
{
  const k = 11, g = G(k); tg(k); cue(T0(k), 'riser', 0.3); const tv = TV(56, 206, 248, g); enter(tv, T0(k) + 0.02, { scale: 0.8, opacity: 0 }, 0.5); div('inset:0', tv.sc, '<img src="' + IMG.screen.src + '" style="width:100%;height:100%;' + PX + '">'); const t = W(k, 5).s, c = im('crash', 116, 198, 134, g); tl.fromTo(c, { scale: 0.22, y: 40, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.7)', immediateRender: true }, t - 0.1); tl.to(tv, { opacity: 0.45, duration: 0.4 }, t); cue(t + 0.1, 'impact', 0.55);
  say(k, 0, 2, { y: 118, size: 29, hero: { 1: 35, 2: 35 } }); say(k, 3, 8, { y: 440, size: 27, hero: { 6: 33, 7: 33 } }); end(k, g, 'flash', ORG);
}
// ===== 12 · Crash or Mario? =====
{
  const k = 12, g = G(k); tg(k); const bx = (x, c) => div('left:' + x + 'px;top:210px;width:142px;height:190px;border-radius:18px;overflow:hidden;background:linear-gradient(180deg,' + c + ');box-shadow:0 20px 40px rgba(0,0,0,0.45)', g), a = bx(192, '#1F5E8C,#0C2A40'), b = bx(26, '#FFFFFF,#E8EDF2'), c = im('crash', 20, 8, 102, a), m = im('mario', 6, 6, 130, b); m.style.filter = 'none'; enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5); [[a, 2], [b, 5]].forEach(([n, i]) => { tl.to(n, { scale: 1.05, duration: 0.25, yoyo: true, repeat: 1 }, W(k, i).s); cue(W(k, i).s, 'pop', 0.35); });
  word('كراش', 0, 418, 32, W(k, 2).s, { kash: false, hero: false, css: 'left:192px;width:142px;text-align:center;color:#FF9A4A', from: 1.4 }); word('ماريو', 0, 418, 32, W(k, 5).s, { kash: false, hero: false, css: 'left:26px;width:142px;text-align:center;color:#FF6B6B', from: 1.4 }); say(k, 0, 5, { y: 118, size: 26 }); lastOut(k, g);
}
endCard();
