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
// PES and its fake club names: a war of rights between Konami and EA. Engine 6, extra reel. The menu screens are illustrations.
// a football shirt (illustration), 200x190; stripes = null for plain
let SH = 0;
function shirt(x, y, w, parent, base, stripe, label, o) {
  o = o || {}; const id = 'sh' + (SH++), P = 'M62 8L22 26L4 70L36 84L42 72V182H158V72L164 84L196 70L178 26L138 8Q100 34 62 8Z'; let s = ''; if (stripe) for (let i = 0; i < 4; i++) s += '<rect x="' + (42 + i * 33) + '" y="0" width="17" height="190" fill="' + stripe + '"/>';
  const n = svgBox('<defs><clipPath id="' + id + '"><path d="' + P + '"/></clipPath></defs><g clip-path="url(#' + id + ')"><rect width="200" height="190" fill="' + base + '"/>' + s + '<rect y="150" width="200" height="40" fill="rgba(0,0,0,0.12)"/></g><path d="' + P + '" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>', x, y, w, w * 0.95, parent, '0 0 200 190');
  n.lb = div('left:22%;width:56%;top:42%;text-align:center;font-weight:800;font-size:' + (o.fs || w * 0.115) + 'px;line-height:1.2;color:' + (o.c || '#FFD84A') + ';text-shadow:0 2px 6px rgba(0,0,0,0.5)', n, label || ''); return n;
}
// a team-select card like a 2000s football game menu
function team(x, y, w, parent, name, base, stripe, o) {
  o = o || {}; const h = w * 0.62, n = div('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:14px;overflow:hidden;background:linear-gradient(180deg,#16305E,#0A1630);border:2px solid #4C7BD9;box-sizing:border-box;box-shadow:0 20px 40px rgba(0,0,0,0.5)', parent);
  div('left:0;right:0;top:0;height:' + h * 0.17 + 'px;background:#E9B93A;color:#1A1204;font-weight:800;direction:ltr;text-align:center;font-size:' + h * 0.11 + 'px;line-height:' + h * 0.17 + 'px;letter-spacing:0.08em', n, o.head || 'TEAM SELECT'); n.sh = shirt(w / 2 - h * 0.23, h * 0.21, h * 0.46, n, base, stripe);
  n.nm = div('left:0;right:0;top:' + h * 0.69 + 'px;text-align:center;direction:ltr;font-weight:800;color:#fff;white-space:nowrap;font-size:' + (o.fs || h * 0.17) + 'px;line-height:1.3', n, name); n.st = div('left:0;right:0;top:' + h * 0.885 + 'px;text-align:center;direction:ltr;color:#E9B93A;font-size:' + h * 0.075 + 'px;line-height:1', n, '★★★★★'); return n;
}
const MR = '#C8102E';
// ===== 0 · HOOK — Man Red =====
{
  const k = 0; const f = full('booth', 0, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.1, cx: 180, cy: 300, shade: 1 }); camTo(f, 0, { z: 1.3 }, T1(k), 'none'); const g = GT(k), d = div('inset:0;background:rgba(4,10,24,0.62)', g); tg(k, 0.0); const c = team(30, 226, 300, g, '? ? ?', MR, null); tl.fromTo(c, { scale: 0.85, opacity: 0.3 }, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.4)', immediateRender: true }, 0);
  const t = W(k, 7).s - 0.1, s = { a: 0 }; tl.to(s, { a: 1, duration: 0.02, onUpdate: () => { c.nm.textContent = s.a > 0.5 ? 'Man Red' : '? ? ?'; } }, t); tl.fromTo(c.nm, { scale: 1 }, { scale: 1.25, color: '#FF7A7A', duration: 0.18, yoyo: true, repeat: 1, immediateRender: false }, t); cue(t, 'impact', 0.5); tl.to(c.sh, { rotation: 5, duration: 0.6, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 0.5);
  say(k, 0, 5, { y: 122, size: 28, hero: { 2: 32, 3: 32, 5: 36 } }); say(k, 6, 8, { y: 436, size: 30, hero: { 7: 42, 8: 42 } }); fadeOut(g, T1(k) - 0.25, 0.25); cut(f, T1(k) - 0.1);
}
// ===== 1 · Arsenal = North London, Real Madrid = MD White =====
{
  const k = 1, g = G(k); tg(k); const a = team(172, 214, 164, g, 'North London', '#D71920', null, { fs: 17 }), b = team(24, 322, 160, g, 'MD White', '#F6F7FB', null, { fs: 19 }); enter(a, W(k, 0).s - 0.05, { x: 90, opacity: 0 }, 0.5); enter(b, W(k, 4).s - 0.12, { x: -90, opacity: 0 }, 0.5); cue(W(k, 2).s, 'pop', 0.4); cue(W(k, 7).s, 'pop', 0.4); [[a, 2], [b, 7]].forEach(([n, i]) => tl.fromTo(n.nm, { scale: 1 }, { scale: 1.12, color: '#FFD84A', duration: 0.2, yoyo: true, repeat: 1, immediateRender: false }, W(k, i).s));
  say(k, 0, 3, { y: 116, size: 26, hero: { 0: 31 } }); say(k, 4, 9, { y: 440, size: 26, hero: { 4: 32, 5: 32 } }); end(k, g, 'flash');
}
// ===== 2 · Roberto Carlos → Roberto Larcos =====
{
  const k = 2; tg(k); const f = shot('carlos', k, { x: 0.5, y: 0.35, z: 1.0, shade: 0.5 }, { z: 1.15 }); const g = GT(k), b = div('left:30px;top:318px;width:300px;height:66px;border-radius:14px;background:linear-gradient(180deg,#16305E,#0A1630);border:2px solid #4C7BD9;box-sizing:border-box;direction:ltr;text-align:center;font-weight:800;font-size:27px;line-height:60px;color:#fff', g, 'Roberto <span class="x">Carlos</span>'); enter(b, T0(k) + 0.1, { y: 40, opacity: 0 }, 0.45); const x = b.querySelector('.x'), s = { a: 0 }, t = W(k, 5).s - 0.05; x.style.display = 'inline-block'; tl.to(s, { a: 1, duration: 0.02, onUpdate: () => { x.textContent = s.a > 0.5 ? 'Larcos' : 'Carlos'; x.style.color = s.a > 0.5 ? '#FFD84A' : '#fff'; } }, t); tl.fromTo(x, { rotationX: 0 }, { rotationX: 360, duration: 0.45, ease: 'back.out(1.5)', immediateRender: false }, t - 0.15); cue(t, 'impact', 0.45);
  plate(k, 0, 2, { y: 124, size: 28, hero: { 1: 35, 2: 35 } }); plate(k, 3, 5, { y: 432, size: 26, hero: { 5: 35 } }); cut(f, T1(k) - 0.1);
}
// ===== 3 · Not a typo: a war of rights =====
{
  const k = 3, g = G(k); tg(k); const a = pic('pes6', 196, 206, 138, g), b = pic('fifa', 26, 206, 138, g, { h: 195 }); enter(a, T0(k) + 0.05, { x: 70, opacity: 0 }, 0.5); enter(b, W(k, 2).s - 0.1, { x: -70, opacity: 0 }, 0.5); const t = W(k, 4).s - 0.05; tl.to(a, { x: -14, rotation: -5, duration: 0.12, yoyo: true, repeat: 5 }, t); tl.to(b, { x: 14, rotation: 5, duration: 0.12, yoyo: true, repeat: 5 }, t); const v = div('left:145px;top:264px;width:70px;height:70px;border-radius:50%;background:' + RED + ';text-align:center;font-weight:800;font-size:30px;line-height:70px;direction:ltr;color:#fff', g, 'VS'); enter(v, t - 0.05, { scale: 0, opacity: 0 }, 0.45, 'back.out(1.9)'); cue(t, 'impact', 0.55);
  say(k, 0, 1, { y: 124, size: 31, hero: { 0: 38 } }); say(k, 2, 5, { y: 436, size: 30, hero: { 4: 38, 5: 38 } }); end(k, g, 'flash', RED);
}
// ===== 4 · EA buys the English league exclusively =====
{
  const k = 4, g = G(k); tg(k); const doc = svgBox('<rect x="1" y="1" width="158" height="188" rx="8" fill="#F4F7FA"/><rect x="22" y="24" width="116" height="12" rx="4" fill="#23282B"/>' + [54, 72, 90, 108].map(y => '<rect x="22" y="' + y + '" width="' + (y === 108 ? 70 : 116) + '" height="7" rx="3" fill="#B9C4CC"/>').join('') + '<path class="sg" d="M26 158C42 134 54 170 70 146S94 156 108 142" stroke="#2F7BEA" stroke-width="5" fill="none" stroke-linecap="round"/>', 104, 216, 152, 180, g, '0 0 160 190'); enter(doc, T0(k) + 0.05, { y: 60, opacity: 0, rotation: -6 }, 0.55, 'back.out(1.3)'); const p = doc.querySelector('.sg'), L = p.getTotalLength(); p.style.strokeDasharray = L; tl.fromTo(p, { strokeDashoffset: L }, { strokeDashoffset: 0, duration: 0.7, immediateRender: true }, W(k, 2).s);
  const s = div('left:64px;top:280px;width:232px;height:62px;border:5px solid ' + RED + ';border-radius:14px;color:' + RED + ';font-weight:800;font-size:30px;line-height:52px;text-align:center;direction:ltr;background:rgba(244,247,250,0.9)', g, 'EXCLUSIVE'); tl.fromTo(s, { scale: 2.4, opacity: 0, rotation: -18 }, { scale: 1, opacity: 1, rotation: -9, duration: 0.32, ease: 'power4.in', immediateRender: true }, W(k, 7).s - 0.2); cue(W(k, 7).s + 0.1, 'impact', 0.6);
  say(k, 0, 3, { y: 118, size: 27, hero: { 1: 33 } }); say(k, 4, 7, { y: 430, size: 27, hero: { 7: 38 } }); end(k, g, 'whip');
}
// ===== 5 · So PES may not write the real name or show the badge =====
{
  const k = 5, g = G(k), sv = marks(g); tg(k); const box = (x, h) => div('left:' + x + 'px;top:220px;width:140px;height:140px;border-radius:20px;background:rgba(255,255,255,0.08);border:2px dashed rgba(155,255,194,0.5);box-sizing:border-box;text-align:center', g, h), a = box(194, '<div style="font-weight:800;font-size:44px;line-height:136px;direction:ltr">ABC</div>'), b = box(26, '<svg width="90" height="110" viewBox="0 0 90 110" style="margin-top:13px"><path d="M8 8H82V58Q82 90 45 104Q8 90 8 58Z" fill="none" stroke="#EFF7F1" stroke-width="7"/><circle cx="45" cy="50" r="17" fill="#EFF7F1"/></svg>');
  enter(a, W(k, 3).s - 0.15, { scale: 0.6, opacity: 0 }, 0.4); enter(b, W(k, 6).s - 0.1, { scale: 0.6, opacity: 0 }, 0.4); path(sv, 'M206 232L322 348M322 232L206 348', W(k, 5).s, 0.35, { color: RED, width: 9 }); path(sv, 'M38 232L154 348M154 232L38 348', W(k, 8).s, 0.35, { color: RED, width: 9 }); cue(W(k, 5).s, 'impact', 0.45); cue(W(k, 8).s, 'impact', 0.45);
  say(k, 0, 2, { y: 124, size: 31, hero: { 2: 40 } }); say(k, 3, 8, { y: 416, size: 27, hero: { 4: 33, 8: 33 } }); end(k, g, 'flash');
}
// ===== 6 · Names close to the real ones =====
{
  const k = 6, g = G(k); tg(k); [['Man Blue', '#6CABDD', null], ['Merseyside Red', '#C8102E', null], ['London FC', '#034694', null], ['Merseyside Blue', '#1C4DA0', null]].forEach(([n, c, s], i) => { const t = team(i % 2 ? 20 : 186, 220 + Math.floor(i / 2) * 100, 152, g, n, c, s, { fs: n.length > 10 ? 15 : 18 }), at = W(k, 1).s - 0.2 + i * 0.3; enter(t, at, { scale: 0.5, opacity: 0 }, 0.4, 'back.out(1.6)'); cue(at + 0.1, 'pop', 0.35); });
  say(k, 0, 3, { y: 116, size: 26, hero: { 1: 31 } }); say(k, 4, 8, { y: 434, size: 27, hero: { 7: 34, 8: 34 } }); end(k, g, 'whip');
}
// ===== 7 · We fixed them ourselves in the editor =====
{
  const k = 7, g = G(k); tg(k); const c = team(24, 204, 312, g, 'Man Red', '#9AA6AE', null, { head: 'EDIT MODE' }), full_ = 'Man Utd ✓', t0 = W(k, 3).s, s = { v: 0 }; enter(c, T0(k) + 0.05, { y: 50, opacity: 0 }, 0.5); tl.to(s, { v: 16, duration: 1.3, ease: 'none', onUpdate: () => { const v = Math.floor(s.v); c.nm.textContent = v < 4 ? 'Man Red'.slice(0, 7 - v) + '|' : (full_.slice(0, Math.min(9, v)) + (v < 12 ? '|' : '')); } }, t0); for (let i = 0; i < 9; i++) cue(t0 + i * 0.14, 'tick', 0.3);
  const r = shirt(156 - 45, 0, 10, c, MR, null); r.remove(); const rs = shirt(312 / 2 - 312 * 0.62 * 0.23, 312 * 0.62 * 0.21, 312 * 0.62 * 0.46, c, MR, null); tl.fromTo(rs, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, immediateRender: true }, W(k, 5).s - 0.05); cue(W(k, 5).s, 'whoosh-soft', 0.4);
  say(k, 0, 2, { y: 122, size: 30, hero: { 2: 38 } }); say(k, 3, 6, { y: 432, size: 27, hero: { 6: 35 } }); end(k, g, 'flash');
}
// ===== 8 · 2019: the tables turn =====
{
  const k = 8, g = G(k); tg(k); const n = big('2019', 218, W(k, 1).s, 96, g); count(n, 2001, 2019, W(k, 1).s, 1.1); n.style.transformOrigin = '50% 50%'; tl.to(n, { rotationX: 180, duration: 0.45, ease: 'power2.inOut' }, W(k, 4).s - 0.15); tl.to(n, { rotationX: 360, duration: 0.6, ease: 'back.out(1.3)' }, W(k, 4).s + 0.4); cue(W(k, 4).s, 'whoosh', 0.55); cue(W(k, 5).s, 'impact', 0.4);
  say(k, 0, 3, { y: 124, size: 28 }); say(k, 4, 5, { y: 430, size: 34, hero: { 4: 46 } }); end(k, g, 'whip');
}
// ===== 9 · PES takes Juventus: FIFA has "Piemonte Calcio" =====
{
  const k = 9, g = G(k); tg(k); const c = team(30, 224, 300, g, 'JUVENTUS', '#F6F7FB', '#111', { head: 'FIFA 20' }); enter(c, T0(k) + 0.05, { y: 50, opacity: 0 }, 0.5); const s = { a: 0 }, t = W(k, 7).s - 0.05; tl.to(s, { a: 1, duration: 0.02, onUpdate: () => { c.nm.textContent = s.a > 0.5 ? 'Piemonte Calcio' : 'JUVENTUS'; } }, t); tl.fromTo(c.nm, { rotationX: 0 }, { rotationX: 360, color: '#FFD84A', duration: 0.5, ease: 'back.out(1.4)', immediateRender: false }, t - 0.15); cue(t, 'impact', 0.5);
  say(k, 0, 4, { y: 114, size: 26, hero: { 0: 31, 2: 30 } }); say(k, 5, 8, { y: 436, size: 27, hero: { 7: 34, 8: 34 } }); end(k, g, 'flash');
}
// ===== 10 · Ronaldo at a club that doesn't exist =====
{
  const k = 10; tg(k); const f = shot('ronaldo', k, { x: 0.5, y: 0.3, z: 1.0, shade: 0.45 }, { z: 1.18 }); plate(k, 0, 2, { y: 124, size: 28, hero: { 1: 38 } }); plate(k, 3, 6, { y: 432, size: 28, hero: { 5: 38, 6: 38 } }, [1]); cue(W(k, 6).s, 'impact', 0.45); cut(f, T1(k) - 0.1);
}
// ===== 11 · 2023: the game itself loses the FIFA name =====
{
  const k = 11, g = G(k); tg(k); const w = div('left:0;right:0;top:214px;text-align:center;direction:ltr;font-weight:800;font-size:104px;line-height:120px;color:#EFF7F1', g, ['F', 'I', 'F', 'A'].map(c => '<span style="display:inline-block">' + c + '</span>').join('')); enter(w, T0(k) + 0.05, { scale: 0.8, opacity: 0 }, 0.45); const t = W(k, 7).s - 0.05; [...w.children].forEach((c, i) => tl.to(c, { y: 260, rotation: [-50, 35, -25, 60][i], opacity: 0, duration: 0.7, ease: 'power2.in' }, t + i * 0.09)); cue(t, 'impact', 0.55); const e = div('left:0;right:0;top:246px;text-align:center;direction:ltr;font-weight:800;font-size:50px;color:#2EE86B', g, 'EA SPORTS FC'); e.style.fontSize = '42px'; enter(e, t + 0.6, { scale: 0.6, opacity: 0 }, 0.5, 'back.out(1.6)');
  say(k, 0, 4, { y: 122, size: 26, hero: { 0: 34 } }); say(k, 5, 9, { y: 430, size: 28, hero: { 7: 34, 9: 38 } }); end(k, g, 'whip');
}
// ===== 12 · PAYOFF =====
{
  const k = 12, g = G(k); tg(k); cue(T0(k), 'riser', 0.3); const t = svgBox('<path d="M10 60L80 6H290V114H80Z" fill="#FFD84A"/><circle cx="66" cy="60" r="12" fill="#0B1410"/>', 30, 220, 300, 120, g, '0 0 300 120'); enter(t, T0(k) + 0.05, { rotation: -12, opacity: 0, scale: 0.7 }, 0.6, 'back.out(1.5)'); div('left:90px;top:26px;width:196px;text-align:center;direction:ltr;font-weight:800;font-size:46px;line-height:66px;color:#0B1410', t, 'NAME $'); tl.to(t, { rotation: 4, duration: 0.7, yoyo: true, repeat: 5, ease: 'sine.inOut', transformOrigin: '20% 50%' }, T0(k) + 0.7); cue(W(k, 7).s, 'impact', 0.5);
  say(k, 0, 4, { y: 122, size: 28, hero: { 1: 36 } }); say(k, 5, 7, { y: 430, size: 29, hero: { 6: 36, 7: 36 } }); end(k, g, 'flash', YEL);
}
// ===== 13 · PES or FIFA? =====
{
  const k = 13, g = G(k); tg(k); const a = pic('pes6', 196, 206, 138, g), b = pic('fifa', 26, 206, 138, g, { h: 195 }); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5); [[a, 3], [b, 6]].forEach(([n, i]) => { tl.to(n, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1 }, W(k, i).s); cue(W(k, i).s, 'pop', 0.35); });
  word('بيس', 0, 430, 34, W(k, 3).s, { kash: false, hero: false, css: 'left:196px;width:138px;text-align:center;color:#FFD84A', from: 1.4 }); word('فيفا', 0, 430, 34, W(k, 6).s, { kash: false, hero: false, css: 'left:26px;width:138px;text-align:center;color:#8FB4FF', from: 1.4 }); say(k, 0, 6, { y: 116, size: 25 }); lastOut(k, g);
}
endCard();
