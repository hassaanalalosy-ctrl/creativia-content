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
// Adidas and Puma: two brothers, one feud, one divided town. Engine 6. The town map, shoes and signs are drawn; portraits and buildings are real photos.
const AB = '#2F7BEA', PR = '#E5343C';
const im = (name, x, y, w, p) => { const q = IMG[name]; return div('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + Math.round(w * q.h / q.w) + 'px', p, '<img src="' + q.src + '" style="width:100%;height:100%;display:block">'); };
const logo = (name, x, y, w, h, p) => { const n = div('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:16px;background:#F4F7FA;box-shadow:0 16px 32px rgba(0,0,0,0.45)', p, '<img src="' + IMG[name].src + '" style="position:absolute;left:14%;top:18%;width:72%;height:64%;object-fit:contain">'); return n; };
const nameTag = (p, s, c) => div('left:8px;bottom:8px;padding:2px 11px;border-radius:99px;background:' + c + ';color:#fff;font-size:15px;line-height:22px;font-weight:700', p, s);
const crack = (sv, t, y0, y1) => path(sv, 'M180 ' + y0 + 'L168 ' + (y0 + (y1 - y0) * 0.22) + 'L190 ' + (y0 + (y1 - y0) * 0.45) + 'L170 ' + (y0 + (y1 - y0) * 0.7) + 'L182 ' + y1, t, 0.35, { color: YEL, width: 6 });
const duo = (g, y, h, o) => { const a = pic('adi', 186, y, 146, g, { h, pos: '50% 20%' }), b = pic('rudi', 28, y, 146, g, { h, pos: '50% 20%' }); if (!(o && o.plain)) { nameTag(a, 'أدي', AB); nameTag(b, 'رودي', PR); } return [a, b]; };
// ===== 0 · HOOK =====
{
  const k = 0, g = G(k), sv = marks(g); tg(k, 0.0); const [a, b] = duo(g, 218, 180, { plain: 1 }), la = logo('ladi', 186, 218, 146, 180, g), lb = logo('lpuma', 28, 218, 146, 180, g); [la, lb].forEach((n, i) => { tl.fromTo(n, { scale: 0.85 }, { scale: 1, duration: 0.35, ease: 'back.out(1.5)', immediateRender: true }, 0.02 + i * 0.05); const t = W(k, 3).s - 0.1 + i * 0.12; tl.to(n, { scaleX: 0, duration: 0.18, ease: 'power2.in' }, t); }); [a, b].forEach((n, i) => { const t = W(k, 3).s + 0.08 + i * 0.12; tl.set(n, { scaleX: 0 }, 0); tl.to(n, { scaleX: 1, duration: 0.28, ease: 'back.out(1.5)' }, t); cue(t, 'pop', 0.45); });
  crack(sv, W(k, 5).s - 0.05, 210, 406); cue(W(k, 5).s, 'impact', 0.6); tl.to(a, { x: 8, rotation: 3, duration: 0.25 }, W(k, 5).s); tl.to(b, { x: -8, rotation: -3, duration: 0.25 }, W(k, 5).s);
  say(k, 0, 2, { y: 122, size: 28, hero: { 1: 35, 2: 35 } }); say(k, 3, 6, { y: 440, size: 28, hero: { 4: 36, 5: 34 } }); end(k, g, 'whip');
}
// ===== 1 · Their mother's laundry room =====
{
  const k = 1; tg(k); const f = shot('factory', k, { x: 0.35, y: 0.5, z: 1.0, shade: 0.45 }, { x: 0.6, y: 0.42, z: 1.3 }); tag('مصنع الأخوين داسلر', 24, 560, T0(k) + 0.4, GT(k), { out: T1(k) - 0.4 }); plate(k, 0, 2, { y: 118, size: 29, hero: { 0: 36, 1: 36 } }); plate(k, 3, 8, { y: 432, size: 27, hero: { 6: 33, 7: 33 } }, [2]); cue(W(k, 7).s, 'impact', 0.45); cut(f, T1(k) - 0.1);
}
// ===== 2 · 1948: they split the company =====
{
  const k = 2, g = G(k), sv = marks(g); tg(k); const [a, b] = duo(g, 228, 170); enter(a, T0(k) + 0.02, { y: 40, opacity: 0 }, 0.4); enter(b, T0(k) + 0.1, { y: 40, opacity: 0 }, 0.4); const t = W(k, 4).s - 0.05; for (let i = 0; i < 6; i++) { tl.to(a, { x: i % 2 ? 0 : -8, duration: 0.06 }, t + i * 0.07); tl.to(b, { x: i % 2 ? 0 : 8, duration: 0.06 }, t + i * 0.07); } cue(t + 0.05, 'impact', 0.5); crack(sv, W(k, 5).s - 0.05, 222, 402); cue(W(k, 5).s, 'impact', 0.6); tl.to(a, { x: 10, rotation: 4, duration: 0.35 }, W(k, 5).s); tl.to(b, { x: -10, rotation: -4, duration: 0.35 }, W(k, 5).s);
  say(k, 0, 4, { y: 108, size: 25, hero: { 2: 28, 3: 28, 4: 30 } }); say(k, 5, 7, { y: 440, size: 30, hero: { 7: 40 } }); end(k, g, 'flash', YEL);
}
// ===== 3 · Adi Dassler → Adidas =====
{
  const k = 3, g = G(k); tg(k); const row = div('left:0;right:0;top:222px;text-align:center;direction:ltr;font-weight:800;font-size:46px;line-height:60px;white-space:nowrap', g, '<span class="p" style="color:' + AB + '">Adi</span> <span class="q"><b style="color:' + AB + '">Das</b>sler</span>'); row.querySelectorAll('span').forEach((s, i) => { s.style.display = 'inline-block'; enter(s, W(k, 3 + i).s - 0.05, { y: 40, opacity: 0 }, 0.35, 'back.out(1.6)'); cue(W(k, 3 + i).s, 'pop', 0.4); });
  const l = logo('ladi', 90, 222, 180, 176, g), t = W(k, 5).s; tl.to(row, { scale: 0.5, y: 40, opacity: 0, duration: 0.3, ease: 'power2.in' }, t - 0.05); tl.fromTo(l, { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.6)', immediateRender: true }, t + 0.2); cue(t + 0.3, 'impact', 0.55);
  say(k, 0, 2, { y: 122, size: 31, hero: { 1: 38 } }); say(k, 3, 6, { y: 440, size: 29, hero: { 6: 42 } }); end(k, g, 'whip');
}
// ===== 4 · Ruda → Puma =====
{
  const k = 4, g = G(k); tg(k); const r = div('left:0;right:0;top:250px;text-align:center;direction:ltr;font-weight:800;font-size:104px;line-height:120px;color:' + PR, g, 'RUDA'); enter(r, W(k, 4).s - 0.05, { scale: 1.6, opacity: 0 }, 0.4, 'back.out(1.5)'); cue(W(k, 4).s, 'pop', 0.5); const l = logo('lpuma', 60, 226, 240, 150, g), t = W(k, 6).s - 0.1; tl.to(r, { rotationX: 90, opacity: 0, duration: 0.25 }, t); tl.fromTo(l, { rotationX: -90, opacity: 0 }, { rotationX: 0, opacity: 1, duration: 0.45, ease: 'back.out(1.5)', immediateRender: true }, t + 0.22); cue(t + 0.3, 'impact', 0.5);
  say(k, 0, 3, { y: 122, size: 27, hero: { 2: 32, 3: 32 } }); say(k, 4, 7, { y: 440, size: 28, hero: { 4: 36, 7: 40 } }); end(k, g, 'flash', PR);
}
// ===== 5 · Same town, a river between =====
{
  const k = 5; tg(k); const f = shot('town', k, { x: 0.4, y: 0.6, z: 1.0, shade: 0.55 }, { x: 0.55, z: 1.2 }); const g = GT(k), sv = marks(g); path(sv, 'M176 196Q140 250 186 300T170 416', W(k, 3).s - 0.05, 0.7, { color: '#6EC6FF', width: 13 }); cue(W(k, 4).s, 'whoosh-soft', 0.45); const a = logo('ladi', 214, 250, 112, 90, g), b = logo('lpuma', 30, 250, 112, 90, g); enter(a, T0(k) + 0.3, { scale: 0, opacity: 0 }, 0.45, 'back.out(1.7)'); enter(b, T0(k) + 0.5, { scale: 0, opacity: 0 }, 0.45, 'back.out(1.7)'); cue(T0(k) + 0.35, 'pop', 0.4);
  plate(k, 0, 2, { y: 118, size: 26, hero: { 2: 31 } }); plate(k, 3, 4, { y: 440, size: 32, hero: { 4: 46 } }); fadeOut(g, T1(k) - 0.3, 0.25); cut(f, T1(k) - 0.1);
}
// ===== 6 · Shops for each side =====
{
  const k = 6, g = G(k), sv = marks(g); tg(k); const shop = (x, n, c, t) => { const s = div('left:' + x + 'px;top:216px;width:144px;height:180px;border-radius:12px;background:#E9E2D0;overflow:hidden;box-shadow:0 18px 36px rgba(0,0,0,0.5)', g); logo(n, 12, 10, 120, 62, s); div('left:0;right:0;top:80px;height:24px;background:repeating-linear-gradient(90deg,' + c + ' 0 18px,#fff 18px 36px)', s); div('left:14px;top:114px;width:58px;height:46px;border-radius:5px;background:#9CC3D6', s, '<div style="font-size:30px;line-height:46px;text-align:center">👟</div>'); div('left:84px;top:114px;width:44px;height:66px;border-radius:5px 5px 0 0;background:#6B4A2E', s); enter(s, t, { y: 60, opacity: 0 }, 0.45, 'back.out(1.4)'); cue(t + 0.05, 'pop', 0.42); };
  shop(190, 'ladi', AB, W(k, 2).s - 0.05); shop(26, 'lpuma', PR, W(k, 4).s - 0.05); crack(sv, W(k, 1).s, 206, 404); cue(W(k, 1).s, 'impact', 0.5);
  say(k, 0, 1, { y: 122, size: 31, hero: { 1: 40 } }); say(k, 2, 5, { y: 436, size: 28, hero: { 3: 35, 5: 35 } }); end(k, g, 'whip');
}
// ===== 7 · The town of bent necks =====
{
  const k = 7, g = G(k); tg(k); const man = (x, c, sh, dir) => { const n = svgBox('<g class="hd"><circle cx="50" cy="26" r="20" fill="#E8B98F"/><path d="M30 22Q32 2 52 4Q72 6 70 24Q60 14 48 16Q38 16 30 22Z" fill="#3A2A1C"/><circle class="ey" cx="' + (50 + dir * 9) + '" cy="27" r="3" fill="#1B1712"/></g><rect x="28" y="48" width="44" height="66" rx="16" fill="' + c + '"/><path d="M36 112H64V166H52V126H48V166H36Z" fill="#33404A"/><path d="M' + (dir > 0 ? '34 164H52V176H34ZM48 164H66L76 176H48Z' : '48 164H66V176H48ZM52 164H34L24 176H52Z') + '" fill="' + sh + '"/>', x, 212, 112, 200, g, '0 0 100 178'); n.hd = n.querySelector('.hd'); return n; };
  const a = man(214, '#C9D3D8', AB, -1), b = man(34, '#9BB0A4', PR, 1); enter(a, T0(k) + 0.05, { x: 120, opacity: 0 }, 0.6); enter(b, T0(k) + 0.05, { x: -120, opacity: 0 }, 0.6); const t = W(k, 2).s - 0.05; tl.to(a.hd, { rotation: -34, y: 9, x: -4, svgOrigin: '50 48', duration: 0.4, ease: 'back.out(1.6)' }, t); tl.to(b.hd, { rotation: 34, y: 9, x: 4, svgOrigin: '50 48', duration: 0.4, ease: 'back.out(1.6)' }, t); cue(t + 0.1, 'whoosh-soft', 0.45);
  const sv = marks(g); path(sv, 'M212 262L132 388', W(k, 6).s, 0.4, { color: YEL, width: 4, dash: '7 8', glow: false }); path(sv, 'M148 262L228 388', W(k, 6).s + 0.15, 0.4, { color: YEL, width: 4, dash: '7 8', glow: false }); cue(W(k, 7).s, 'pop', 0.45);
  say(k, 0, 3, { y: 112, size: 26, hero: { 2: 32, 3: 32 } }); say(k, 4, 9, { y: 440, size: 26, hero: { 7: 33, 9: 33 } }); end(k, g, 'flash');
}
// ===== 8 · 1970: the Pelé pact =====
{
  const k = 8, g = G(k); tg(k); const p = pic('pele', 114, 222, 132, g); enter(p, T0(k) + 0.05, { y: 60, opacity: 0 }, 0.5); const a = logo('ladi', 262, 254, 82, 66, g), b = logo('lpuma', 16, 254, 82, 66, g); enter(a, W(k, 1).s, { x: 60, opacity: 0 }, 0.4); enter(b, W(k, 1).s + 0.12, { x: -60, opacity: 0 }, 0.4); cue(W(k, 1).s, 'pop', 0.4); const h = div('left:144px;top:334px;width:72px;font-size:58px;line-height:66px;text-align:center', g, '🤝'); enter(h, W(k, 2).s, { scale: 0, opacity: 0 }, 0.4, 'back.out(1.8)'); fadeOut(h, W(k, 4).s - 0.15, 0.2); const no = div('left:140px;top:328px;width:80px;font-size:64px;line-height:74px;text-align:center', g, '🚫'); enter(no, W(k, 4).s, { scale: 2.2, opacity: 0 }, 0.35, 'back.out(1.6)'); cue(W(k, 4).s, 'impact', 0.55);
  say(k, 0, 2, { y: 112, size: 26, hero: { 0: 32 } }); say(k, 3, 6, { y: 440, size: 29, hero: { 6: 42 } }); end(k, g, 'whip');
}
// ===== 9 · Puma breaks it: $120,000 to tie a shoelace =====
{
  const k = 9, g = G(k); tg(k); const n = div('left:0;right:0;top:246px;text-align:center;direction:ltr;font-weight:800;font-size:60px;line-height:90px;color:' + YEL, g, '$0'); fade(n, W(k, 2).s - 0.1); count(n, 0, 120000, W(k, 3).s - 0.1, 1.1, v => '$' + Math.round(v).toLocaleString('en-US')); cue(W(k, 5).s, 'impact', 0.5); const t = W(k, 7).s - 0.1; tl.to(n, { y: -30, scale: 0.6, opacity: 0, duration: 0.3 }, t);
  const s = pic('pshoe', 50, 212, 260, g, { h: 176 }); tl.fromTo(s, { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'back.out(1.3)', immediateRender: true }, t + 0.15); const sv = marks(g); bracket(sv, 62, 224, 236, 152, W(k, 8).s, { len: 26, width: 4 }); const rec = div('left:226px;top:222px;padding:2px 10px;border-radius:99px;background:rgba(3,10,7,0.85);color:#fff;font-size:14px;font-weight:700;direction:ltr', g, '<span style="color:' + RED + '">●</span> LIVE'); fade(rec, W(k, 8).s); ['0.0', '0.25', '0.5'].forEach(q => { const fl = div('left:50px;top:212px;width:260px;height:176px;border-radius:14px;background:#fff', g); tl.set(fl, { opacity: 0 }, 0); tl.set(fl, { opacity: 0.75 }, W(k, 9).s + +q); tl.to(fl, { opacity: 0, duration: 0.16 }, W(k, 9).s + +q + 0.03); cue(W(k, 9).s + +q, 'camera', 0.4); });
  say(k, 0, 6, { y: 112, size: 25, hero: { 1: 30, 3: 29, 4: 29, 5: 29 } }); say(k, 7, 11, { y: 440, size: 27, hero: { 8: 33, 9: 33 } }); end(k, g, 'flash', PR);
}
// ===== 10 · Buried far apart =====
{
  const k = 10, g = G(k), sv = marks(g); tg(k); const fld = div('left:22px;top:212px;width:316px;height:186px;border-radius:18px;overflow:hidden;background:linear-gradient(180deg,#16253A,#1B3B2A 46%,#12301F)', g); enter(fld, T0(k) + 0.02, { opacity: 0, y: 30 }, 0.45); const st = (x, c, n, t) => { const s = div('left:' + x + 'px;top:74px;width:58px;height:78px;border-radius:29px 29px 6px 6px;background:#9AA6AE;box-shadow:0 10px 18px rgba(0,0,0,0.5);text-align:center;color:#1B2326;font-weight:800;font-size:19px;line-height:84px', fld, n); enter(s, t, { y: 60, opacity: 0 }, 0.45); cue(t, 'pop', 0.3); }; st(244, AB, 'أدي', W(k, 0).s); st(14, PR, 'رودي', W(k, 1).s);
  path(sv, 'M104 330H256M104 330L118 320M104 330L118 340M256 330L242 320M256 330L242 340', W(k, 6).s - 0.05, 0.5, { color: YEL, width: 5 }); cue(W(k, 6).s, 'whoosh-soft', 0.4);
  say(k, 0, 3, { y: 114, size: 27, hero: { 3: 35 } }); say(k, 4, 8, { y: 436, size: 28, hero: { 5: 34, 6: 36 } }); end(k, g, 'whip');
}
// ===== 11 · 2009: a peace match =====
{
  const k = 11, g = G(k); tg(k); const f = div('left:26px;top:210px;width:308px;height:190px;border-radius:16px;overflow:hidden;background:repeating-linear-gradient(90deg,#1E7A3E 0 44px,#23894A 44px 88px);box-shadow:0 18px 36px rgba(0,0,0,0.5)', g, '<svg width="308" height="190" viewBox="0 0 308 190"><path d="M154 0V190M10 10H298V180H10ZM10 54H50V136H10M298 54H258V136H298" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="3"/><circle cx="154" cy="95" r="34" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="3"/></svg>'); enter(f, T0(k) + 0.02, { scale: 0.85, opacity: 0 }, 0.45);
  [[60, 40], [96, 120], [120, 60], [200, 40], [226, 130], [180, 140], [250, 78], [70, 90]].forEach(([x, y], i) => { const d = div('left:' + x + 'px;top:' + y + 'px;width:20px;height:20px;border-radius:50%;background:' + (i % 2 ? AB : PR) + ';border:3px solid #fff;box-sizing:border-box', f); enter(d, W(k, 2).s - 0.1 + i * 0.06, { scale: 0, opacity: 0 }, 0.3, 'back.out(1.8)'); tl.to(d, { x: (i % 3 - 1) * 26, y: (i % 2 ? 1 : -1) * 16, duration: 0.9, yoyo: true, repeat: 3, ease: 'sine.inOut' }, W(k, 3).s); }); const h = div('left:104px;top:50px;width:100px;font-size:80px;line-height:90px;text-align:center', f, '🤝'); enter(h, W(k, 5).s - 0.1, { scale: 0, opacity: 0 }, 0.5, 'back.out(1.8)'); cue(W(k, 5).s, 'impact', 0.5); cue(W(k, 6).s, 'applause', 0.35);
  say(k, 0, 1, { y: 122, size: 32, hero: { 0: 38, 1: 38 } }); say(k, 2, 8, { y: 438, size: 26, hero: { 5: 32, 7: 32 } }); end(k, g, 'flash');
}
// ===== 12 · Adidas or Puma? =====
{
  const k = 12, g = G(k); tg(k); const a = pic('samba', 190, 208, 146, g, { h: 130 }), b = pic('pshoe', 24, 208, 146, g, { h: 130 }), la = logo('ladi', 190, 348, 146, 82, g), lb = logo('lpuma', 24, 348, 146, 82, g); [a, la].forEach((n, i) => enter(n, T0(k) + 0.05 + i * 0.08, { x: 60, opacity: 0 }, 0.5)); [b, lb].forEach((n, i) => enter(n, T0(k) + 0.15 + i * 0.08, { x: -60, opacity: 0 }, 0.5)); [[la, 2], [lb, 5]].forEach(([n, i]) => { tl.to(n, { scale: 1.03, duration: 0.25, yoyo: true, repeat: 1 }, W(k, i).s); cue(W(k, i).s, 'pop', 0.4); });
  word('أديداس', 0, 454, 28, W(k, 2).s, { kash: false, hero: false, css: 'left:190px;width:146px;text-align:center;color:#7FB2FF', from: 1.2 }); word('بوما', 0, 454, 28, W(k, 5).s, { kash: false, hero: false, css: 'left:24px;width:146px;text-align:center;color:#FF7A7A', from: 1.2 }); say(k, 0, 5, { y: 116, size: 25 }); lastOut(k, g);
}
endCard();
