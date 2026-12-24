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
// Barcelona's empty shirt: 107 years without an ad, then the club PAID to carry UNICEF, then sold the space. Engine 6, extra reel.
// a football shirt (illustration), 200x190; stripes = null for plain
let SH = 0;
function shirt(x, y, w, parent, base, stripe, label, o) {
  o = o || {}; const id = 'sh' + (SH++), P = 'M62 8L22 26L4 70L36 84L42 72V182H158V72L164 84L196 70L178 26L138 8Q100 34 62 8Z'; let s = ''; if (stripe) for (let i = 0; i < 4; i++) s += '<rect x="' + (42 + i * 33) + '" y="0" width="17" height="190" fill="' + stripe + '"/>';
  const n = svgBox('<defs><clipPath id="' + id + '"><path d="' + P + '"/></clipPath></defs><g clip-path="url(#' + id + ')"><rect width="200" height="190" fill="' + base + '"/>' + s + '<rect y="150" width="200" height="40" fill="rgba(0,0,0,0.12)"/></g><path d="' + P + '" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>', x, y, w, w * 0.95, parent, '0 0 200 190');
  n.lb = div('left:22%;width:56%;top:42%;text-align:center;font-weight:800;font-size:' + (o.fs || w * 0.115) + 'px;line-height:1.2;color:' + (o.c || '#FFD84A') + ';text-shadow:0 2px 6px rgba(0,0,0,0.5)', n, label || ''); return n;
}
const BLU = '#1B3F8B', GAR = '#A50044';
// ===== 0 · HOOK — an empty chest =====
{
  const k = 0; tg(k, 0.0); const f = full('blank', 0, T1(k) + 0.3, { x: 0.5, y: 0.35, z: 1.0, cx: 180, cy: 300, shade: 0.35 }); camTo(f, 0, { z: 1.12 }, W(k, 4).s, 'none'); camTo(f, W(k, 4).s - 0.1, { x: 0.47, y: 0.36, z: 2.3 }, 0.9, 'power3.inOut'); cue(W(k, 4).s, 'whoosh-soft', 0.4);
  const g = GT(k), sv = svgLayer(g); bracket(sv, 100, 236, 160, 116, W(k, 4).s + 0.7, { len: 20, width: 4 });
  plate(k, 0, 3, { y: 124, size: 29, hero: { 2: 38 } }, [1]); plate(k, 4, 7, { y: 432, size: 28, hero: { 7: 40 } }); cue(W(k, 7).s, 'impact', 0.45); cut(f, T1(k) - 0.1);
}
// ===== 1 · 107 years =====
{
  const k = 1, g = G(k); tg(k); ['old1', 'old2', 'old3', 'old4'].forEach((n, i) => { const p = pic(n, 34 + (i % 2) * 10, 214 + (i % 3) * 5, 280, g, { h: 184 }), t = i ? W(k, 1 + i).s : T0(k) + 0.05; tl.fromTo(p, { x: i % 2 ? 340 : -340, rotation: i % 2 ? 10 : -10, opacity: 0 }, { x: 0, rotation: i % 2 ? 2 : -2.5, opacity: 1, duration: 0.5, ease: 'back.out(1.1)', immediateRender: true }, t); cue(t + 0.3, 'pop', 0.3); });
  const n = div('left:0;right:0;top:246px;text-align:center;direction:ltr;font-weight:800;font-size:96px;line-height:120px;color:#2EE86B', g, '<span class="wi">0</span>'); pill(n); fade(n, W(k, 4).s - 0.1); count(n, 0, 107, W(k, 4).s - 0.1, 1.2); cue(W(k, 6).s, 'impact', 0.4);
  say(k, 0, 2, { y: 124, size: 32, hero: { 0: 40, 1: 40 } }); say(k, 3, 8, { y: 436, size: 26, hero: { 6: 33 } }); end(k, g, 'whip');
}
// ===== 2 · Real Madrid sold theirs in 1982 =====
{
  const k = 2, g = G(k); tg(k); const s = shirt(80, 206, 200, g, '#F6F7FB', null, '', { c: '#5A2D9C' }); enter(s, T0(k) + 0.05, { y: 60, opacity: 0 }, 0.5); const l = div('left:26%;width:48%;top:40%;height:44px;border-radius:10px;background:#5A2D9C;color:#fff;text-align:center;font-weight:800;font-size:25px;line-height:42px', s, 'إعلان'); enter(l, W(k, 4).s - 0.12, { scale: 2.2, opacity: 0, rotation: -14 }, 0.4, 'back.out(1.7)'); cue(W(k, 4).s, 'impact', 0.45); const c = div('left:26%;width:48%;top:68%;text-align:center;direction:ltr;font-weight:800;font-size:26px;color:#5A2D9C', s, '1982'); fade(c, W(k, 6).s);
  say(k, 0, 2, { y: 124, size: 29, hero: { 1: 36, 2: 36 } }); say(k, 3, 8, { y: 430, size: 27, hero: { 4: 34 } }); end(k, g, 'flash');
}
// ===== 3 · 2006: UNICEF =====
{
  const k = 3; tg(k); const f = shot('unicef', k, { x: 0.5, y: 0.35, z: 1.0, shade: 0.35 }, null); camTo(f, T0(k), { z: 1.1 }, W(k, 5).s - T0(k), 'none'); camTo(f, W(k, 5).s, { x: 0.5, y: 0.83, z: 1.75 }, 1.2, 'power3.inOut'); cue(W(k, 5).s, 'whoosh-soft', 0.4); const H = holder(), n = big('2006', 326, W(k, 1).s, 72, H, { out: W(k, 5).s - 0.1 }); count(n, 1990, 2006, W(k, 1).s, 0.9); pill(n);
  plate(k, 3, 4, { y: 432, size: 28, out: W(k, 5).s - 0.05 }); plate(k, 5, 7, { y: 124, size: 28 }); plate(k, 8, 8, { y: 168 + 10, size: 40, hero: { 8: 46 } }); cue(W(k, 8).s, 'impact', 0.5); cut(f, T1(k) - 0.1);
}
// ===== 4 · UNICEF paid nothing =====
{
  const k = 4, g = G(k); tg(k); const n = div('left:0;right:0;top:206px;text-align:center;direction:ltr;font-weight:800;font-size:170px;line-height:190px;color:#FFD84A', g, '€0'); enter(n, W(k, 3).s - 0.1, { scale: 2, opacity: 0, filter: 'blur(14px)' }, 0.5, 'back.out(1.5)'); cue(W(k, 3).s, 'impact', 0.55); tl.to(n, { x: 5, duration: 0.05, yoyo: true, repeat: 7 }, W(k, 6).s);
  say(k, 0, 1, { y: 124, size: 32, hero: { 1: 42 } }); say(k, 2, 6, { y: 430, size: 28, hero: { 5: 34, 6: 40 } }); end(k, g, 'flash', YEL);
}
// ===== 5 · Barcelona is the one paying: €1.5m a year =====
{
  const k = 5; tg(k); const f = shot('mes', k, { x: 0.5, y: 0.45, z: 1.0, shade: 0.55 }, { z: 1.2 }); const H = holder(), n = big('€0', 262, W(k, 4).s - 0.05, 46, H); count(n, 0, 1500000, W(k, 4).s, 1.4, v => '€' + Math.round(v).toLocaleString('en-US')); pill(n); cue(W(k, 6).s, 'impact', 0.45);
  plate(k, 0, 3, { y: 124, size: 29, hero: { 0: 38 } }, [0]); plate(k, 4, 9, { y: 424, size: 27, hero: { 9: 38 } }, [2]); cut(f, T1(k) - 0.1);
}
// ===== 6 · Everyone sells the shirt; Barcelona buys respect =====
{
  const k = 6, g = G(k); tg(k); [['#C8102E', 252], ['#034694', 190], ['#F6F7FB', 128], ['#111', 66], ['#0B8A3E', 4]].forEach(([c, x], i) => { const s = shirt(x + 4, 214, 94, g, c, null, '$', { fs: 26, c: '#2EE86B' }), t = T0(k) + 0.05 + i * 0.12; s.style.width = '100px'; enter(s, t, { y: 50, opacity: 0 }, 0.4, 'back.out(1.5)'); cue(t + 0.05, 'pop', 0.25); tl.to(s, { opacity: 0.25, y: -10, duration: 0.4 }, W(k, 4).s - 0.1); });
  const b = shirt(105, 250, 150, g, BLU, GAR, '♥', { fs: 52, c: '#FFD84A' }); enter(b, W(k, 4).s - 0.12, { y: 100, scale: 0.5, opacity: 0 }, 0.55, 'back.out(1.6)'); cue(W(k, 4).s, 'impact', 0.4); tl.to(b.lb, { scale: 1.2, duration: 0.3, yoyo: true, repeat: 5, ease: 'sine.inOut' }, W(k, 5).s);
  say(k, 0, 3, { y: 124, size: 29, hero: { 2: 36 } }); say(k, 4, 7, { y: 428, size: 28, hero: { 6: 36 } }); end(k, g, 'whip');
}
// ===== 7 · In this shirt Messi won everything =====
{
  const k = 7; tg(k); const f = shot('messi', k, { x: 0.35, y: 0.5, z: 1.0, shade: 0.35 }, { z: 1.2 }); cue(W(k, 3).s, 'applause', 0.4); plate(k, 0, 2, { y: 124, size: 28, hero: { 1: 38 } }, [0]); plate(k, 3, 5, { y: 432, size: 32, hero: { 4: 38, 5: 38 } }); cut(f, T1(k) - 0.1);
}
// ===== 8 · Debts grew =====
{
  const k = 8, g = G(k), sv = marks(g); tg(k); for (let i = 0; i < 4; i++) div('left:40px;width:280px;height:1px;top:' + (240 + i * 50) + 'px;background:rgba(255,255,255,0.12)', g); path(sv, 'M44 388L104 366L160 372L214 316L262 296L312 226', W(k, 1).s - 0.1, 1.1, { color: RED, width: 7 }); path(sv, 'M284 230L314 222L318 254', W(k, 2).s + 0.4, 0.3, { color: RED, width: 7 }); cue(W(k, 1).s, 'riser', 0.3); cue(W(k, 2).s + 0.4, 'impact', 0.45);
  say(k, 0, 2, { y: 124, size: 32, hero: { 1: 42 } }); say(k, 3, 5, { y: 434, size: 30, hero: { 5: 40 } }); end(k, g, 'flash', RED);
}
// ===== 9 · Qatar Foundation: €150m =====
{
  const k = 9; tg(k); const f = shot('qatar', k, { x: 0.55, y: 0.45, z: 1.0, shade: 0.45 }, { x: 0.52, y: 0.5, z: 1.45 }); const H = holder(), n = big('€0M', 326, W(k, 3).s - 0.05, 62, H); count(n, 0, 150, W(k, 3).s, 1.3, v => '€' + Math.round(v) + 'M'); pill(n); cue(W(k, 5).s, 'impact', 0.5);
  plate(k, 0, 2, { y: 124, size: 28, hero: { 0: 34, 1: 34 } }); plate(k, 3, 8, { y: 424, size: 26, hero: { 7: 34, 8: 34 } }, [3]); cut(f, T1(k) - 0.1);
}
// ===== 10 · UNICEF moves to the back =====
{
  const k = 10, g = G(k); tg(k); const a = shirt(86, 220, 188, g, BLU, GAR, 'unicef', { fs: 26, c: '#FFD84A' }), b = shirt(86, 220, 188, g, BLU, GAR, '', {}); div('left:0;right:0;top:22%;text-align:center;font-weight:800;font-size:64px;line-height:70px;direction:ltr;color:#FFD84A', b, '10'); div('left:0;right:0;top:64%;text-align:center;font-weight:800;font-size:22px;direction:ltr;color:#fff', b, 'unicef');
  enter(a, T0(k) + 0.05, { y: 50, opacity: 0 }, 0.5); const t = W(k, 4).s - 0.3; tl.to(a, { scaleX: 0, duration: 0.25, ease: 'power2.in' }, t); tl.fromTo(b, { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: 'back.out(1.4)', immediateRender: true }, t + 0.25); cue(t + 0.1, 'whoosh', 0.45); cue(W(k, 5).s, 'impact', 0.4);
  say(k, 0, 3, { y: 118, size: 27, hero: { 3: 33 } }); say(k, 4, 5, { y: 430, size: 32, hero: { 5: 42 } }); end(k, g, 'whip');
}
// ===== 11 · PAYOFF — same place, given then sold =====
{
  const k = 11, g = G(k); tg(k); cue(T0(k), 'riser', 0.3); const a = pic('unicefc', 190, 208, 146, g), b = pic('qatarc', 24, 208, 146, g); enter(a, W(k, 2).s - 0.15, { x: 60, opacity: 0 }, 0.5); enter(b, W(k, 5).s - 0.15, { x: -60, opacity: 0 }, 0.5); cue(W(k, 2).s, 'pop', 0.4); cue(W(k, 5).s, 'impact', 0.45); const m = (x, t, s, c) => { const n = div('left:' + x + 'px;width:146px;top:366px;text-align:center;direction:ltr;font-weight:800;font-size:32px;color:' + c + ';text-shadow:0 2px 12px #000,0 0 4px #000', g, s); fade(n, t); }; m(190, W(k, 3).s, '€0', '#FFD84A'); m(24, W(k, 6).s, '€150M', '#2EE86B');
  say(k, 0, 1, { y: 124, size: 34, hero: { 1: 40 } }); say(k, 2, 7, { y: 440, size: 27, hero: { 4: 33, 7: 33 } }); end(k, g, 'flash');
}
// ===== 12 · Sold its principle, or did the right thing? =====
{
  const k = 12, g = G(k); tg(k); const s = shirt(100, 210, 160, g, BLU, GAR, '؟', { fs: 64 }); enter(s, T0(k) + 0.05, { y: 60, opacity: 0 }, 0.55, 'back.out(1.4)'); tl.to(s, { rotation: 3, duration: 0.6, yoyo: true, repeat: 5, ease: 'sine.inOut' }, T0(k) + 0.6); cue(W(k, 3).s, 'pop', 0.35); cue(W(k, 6).s, 'pop', 0.35);
  say(k, 0, 2, { y: 124, size: 29 }); say(k, 3, 7, { y: 400, size: 29, hero: { 3: 36, 4: 36, 7: 38 } }); lastOut(k, g);
}
endCard();
