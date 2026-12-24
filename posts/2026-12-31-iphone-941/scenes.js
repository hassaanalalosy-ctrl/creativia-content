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
// Why every iPhone ad says 9:41. Engine 6, extra reel. Phones are the Commons device renders; the times on them are drawn here.
const DIG = 'font-family:Rubik;font-weight:500;letter-spacing:-0.02em;color:#fff;text-align:center;direction:ltr;';
const WALL = ['linear-gradient(160deg,#1B4FD8,#7C3AED 45%,#F97362)', 'linear-gradient(160deg,#0EA5A4,#1D4ED8 60%,#0B1B4A)', 'linear-gradient(160deg,#F59E0B,#DB2777 60%,#4C1D95)', 'linear-gradient(160deg,#14532D,#16A34A 55%,#A7F3D0)'];
// device: screen box as fractions [x, y, w, h], corner radius fraction of the width, time size fraction of the width
const DEV = { p17: [0.055, 0.026, 0.89, 0.948, 0.13, 0.3, 0.1], p12: [0.06, 0.03, 0.88, 0.94, 0.12, 0.3, 0.1], p6: [0.065, 0.122, 0.87, 0.757, 0.0, 0.28, 0.05], p4: [0.08, 0.176, 0.84, 0.642, 0.0, 0.26, 0.04], p1: [0.075, 0.172, 0.85, 0.652, 0.0, 0.26, 0.04], ipad: [0.128, 0.105, 0.735, 0.785, 0.0, 0.19, 0.06] };
function dev(name, x, y, w, parent, time, wall) {
  const im = IMG[name], h = w * im.h / im.w, d = DEV[name], n = div('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;filter:drop-shadow(0 18px 30px rgba(0,0,0,0.5))', parent);
  div('inset:0', n, '<img src="' + im.src + '" style="width:100%;height:100%;display:block' + (name === 'ipad' ? ';clip-path:inset(3% 4% 3% 4% round 8px)' : '') + '">');
  const sc = div('left:' + d[0] * 100 + '%;top:' + d[1] * 100 + '%;width:' + d[2] * 100 + '%;height:' + d[3] * 100 + '%;border-radius:' + d[4] * w + 'px;overflow:hidden;background:' + WALL[wall || 0], n);
  if (name === 'p17') div('left:36%;width:28%;top:1.6%;height:' + 0.085 * w + 'px;border-radius:99px;background:#000', sc); if (name === 'p12') div('left:27%;width:46%;top:0;height:' + 0.075 * w + 'px;border-radius:0 0 ' + 0.05 * w + 'px ' + 0.05 * w + 'px;background:#000', sc);
  n.tm = div('left:0;right:0;top:' + d[6] * 100 + '%;font-size:' + d[5] * w + 'px;line-height:1.1;' + DIG, sc, time); n.W = w; n.H = h; n.X = x; n.Y = y; return n;
}
// analog clock; returns {n, set(t, fromMin, toMin, dur)} minutes since 0:00
function clock(x, y, s, parent, min, o) {
  o = o || {}; let tk = ''; for (let i = 0; i < 12; i++) tk += '<rect x="98" y="12" width="4" height="' + (i % 3 ? 8 : 15) + '" rx="2" fill="' + (o.dark ? '#EFF7F1' : '#14181A') + '" transform="rotate(' + i * 30 + ' 100 100)"/>';
  const n = div('left:' + x + 'px;top:' + y + 'px;width:' + s + 'px;height:' + s + 'px;filter:drop-shadow(0 14px 26px rgba(0,0,0,0.5))', parent, '<svg width="' + s + '" height="' + s + '" viewBox="0 0 200 200" style="overflow:visible"><circle cx="100" cy="100" r="97" fill="' + (o.dark ? '#0B1410' : '#F6FAF7') + '" stroke="' + (o.rim || '#C9D3D8') + '" stroke-width="6"/><path class="arc" d="" fill="rgba(46,232,107,0.3)"/>' + tk + '<g class="hh"><rect x="95.5" y="46" width="9" height="60" rx="4.5" fill="' + (o.dark ? '#EFF7F1' : '#14181A') + '"/></g><g class="mm"><rect x="97" y="22" width="6" height="84" rx="3" fill="#2EE86B" stroke="#0F7A3A" stroke-width="0.8"/></g><circle cx="100" cy="100" r="7" fill="' + (o.dark ? '#EFF7F1' : '#14181A') + '"/></svg>');
  const hh = n.querySelector('.hh'), mm = n.querySelector('.mm'), arc = n.querySelector('.arc'), st = { m: min };
  const draw = (a0) => { hh.setAttribute('transform', 'rotate(' + st.m / 2 + ' 100 100)'); mm.setAttribute('transform', 'rotate(' + st.m * 6 + ' 100 100)'); if (a0 != null) { const a = (st.m - a0) * 6 * Math.PI / 180, b = a0 * 6 * Math.PI / 180; arc.setAttribute('d', st.m - a0 < 0.05 ? '' : 'M100 100L' + (100 + 78 * Math.sin(b)) + ' ' + (100 - 78 * Math.cos(b)) + 'A78 78 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + (100 + 78 * Math.sin(b + a)) + ' ' + (100 - 78 * Math.cos(b + a)) + 'Z'); } };
  draw(); return { n, go: (t, to, d, a0) => tl.to(st, { m: to, duration: d, ease: 'power2.inOut', onUpdate: () => draw(a0) }, t) };
}
const M = (h, m) => h * 60 + m;
const roll = (node, seq) => seq.forEach(([t, v]) => { const s = { a: 0 }; const prev = seq[seq.findIndex(q => q[0] === t) - 1]; tl.to(s, { a: 1, duration: 0.02, onUpdate: () => { node.textContent = s.a > 0.5 ? v : (prev ? prev[1] : node.dataset.v0); } }, t); });

// ===== 0 · HOOK — the clock on the iPhone =====
{
  const k = 0, g = G(k); tg(k, 0.0); const p = dev('p17', 76, 236, 208, g, '9:41', 0); enter(p, 0, { y: 90, scale: 0.92 }, 0.9);
  tl.to(p, { scale: 1.45, y: 52, transformOrigin: '50% 15%', duration: 1.1, ease: 'power3.inOut' }, W(k, 3).s); const sv = marks(g); bracket(sv, 78, 292, 204, 106, W(k, 5).s - 0.1, { len: 20, width: 4 });
  const m = div('left:0;right:0;top:430px;height:220px;background:linear-gradient(180deg,rgba(3,8,6,0),rgba(3,8,6,0.95) 40%)', TX);
  say(k, 0, 3, { y: 120, size: 28, hero: { 1: 36, 3: 36 } }); say(k, 4, 7, { y: 440, size: 25, hero: { 5: 30, 6: 30, 7: 30 } }); cue(W(k, 5).s, 'impact', 0.45); end(k, g, 'whip');
}
// ===== 1 · iPhone, iPad, Mac: the same minute =====
{
  const k = 1, g = G(k); tg(k);
  const mac = div('left:22px;top:300px;width:172px;height:116px', g, '<svg width="172" height="116" viewBox="0 0 172 116"><defs><linearGradient id="mw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0EA5A4"/><stop offset="1" stop-color="#1D4ED8"/></linearGradient></defs><rect x="14" y="0" width="144" height="98" rx="8" fill="#14181A"/><rect x="19" y="5" width="134" height="88" rx="4" fill="url(#mw)"/><path d="M0 98H172L164 108H8Z" fill="#C9D3D8"/></svg>'); div('left:19px;width:134px;top:26px;font-size:34px;' + DIG, mac, '9:41');
  const ph = dev('p12', 236, 206, 100, g, '9:41', 2), pad = dev('ipad', 40, 196, 0.1, g, '', 0); pad.remove(); const ip = dev('ipad', 128, 186, 92, g, '9:41', 1);
  enter(ph, W(k, 0).s - 0.1, { y: 70, opacity: 0 }, 0.5); enter(ip, W(k, 1).s - 0.1, { y: 70, opacity: 0 }, 0.5); enter(mac, W(k, 2).s - 0.1, { x: -70, opacity: 0 }, 0.5); [0, 1, 2].forEach(i => cue(W(k, i).s, 'pop', 0.35));
  [ph.tm, ip.tm].forEach(n => tl.to(n, { scale: 1.15, duration: 0.25, yoyo: true, repeat: 1 }, W(k, 3).s));
  say(k, 0, 2, { y: 124, size: 32 }); say(k, 3, 6, { y: 440, size: 29, hero: { 4: 38 } }); end(k, g, 'flash');
}
// ===== 2 · One day: 9 January 2007 =====
{
  const k = 2, g = G(k); tg(k); const c = el('div', 'cal', '<div class="h">يناير</div><div class="d">9</div><div class="y">2007</div>', 'left:90px;top:204px;width:180px;height:196px', g); enter(c, T0(k) + 0.1, { rotationX: 80, y: -50, opacity: 0 }, 0.7, 'back.out(1.3)'); cue(W(k, 4).s, 'pop', 0.4); tl.to(c, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1 }, W(k, 4).s);
  say(k, 0, 3, { y: 124, size: 28, hero: { 0: 36 } }); say(k, 4, 7, { y: 432, size: 28, hero: { 6: 32, 7: 32 } }); end(k, g, 'whip');
}
// ===== 3 · Jobs walks on stage at 9:00 =====
{
  const k = 3; tg(k); const f = shot('stage', k, { x: 0.5, y: 0.75, z: 1.35, shade: 0.45 }, { x: 0.48, y: 0.8, z: 1.15 }); const g = GT(k);
  const c = clock(204, 220, 124, g, M(8, 40)); enter(c.n, W(k, 5).s - 0.15, { scale: 0.3, opacity: 0 }, 0.5, 'back.out(1.6)'); c.go(W(k, 5).s, M(9, 0), 0.6); cue(W(k, 6).s, 'tick', 0.45);
  plate(k, 0, 4, { y: 124, size: 26, hero: { 1: 34 } }, [1]); plate(k, 5, 7, { y: 432, size: 28, hero: { 6: 36 } }); cut(f, T1(k) - 0.1);
}
// ===== 4 · The rule: the big reveal lands ~40 minutes in =====
{
  const k = 4, g = G(k); tg(k); const c = clock(90, 208, 180, g, M(9, 0)); enter(c.n, T0(k) + 0.05, { scale: 0.7, opacity: 0 }, 0.5); c.go(W(k, 4).s - 0.2, M(9, 40), Math.max(0.9, W(k, 6).s - W(k, 4).s + 0.3), M(9, 0)); for (let i = 0; i < 8; i++) cue(W(k, 4).s + i * 0.12, 'tick', 0.22); cue(W(k, 6).s, 'impact', 0.4);
  say(k, 0, 3, { y: 122, size: 26, hero: { 2: 31, 3: 31 } }); say(k, 4, 7, { y: 432, size: 28, hero: { 6: 38 } }); end(k, g, 'whip');
}
// ===== 5 · The clock in the picture = the watch on your wrist =====
{
  const k = 5, g = G(k); tg(k); const p = dev('p1', 218, 222, 98, g, '9:40', 1), c = clock(28, 246, 140, g, M(9, 40), { dark: true, rim: '#9BFFC2' });
  const st = div('left:74px;top:212px;width:48px;height:212px;border-radius:14px;background:linear-gradient(180deg,#3A2A1C,#5B4028 50%,#3A2A1C)', g); g.insertBefore(st, c.n); [st, c.n].forEach(n => enter(n, W(k, 3).s - 0.1, { x: -80, opacity: 0 }, 0.5)); enter(p, T0(k) + 0.05, { x: 70, opacity: 0 }, 0.5); cue(W(k, 3).s, 'pop', 0.35);
  const sv = marks(g); path(sv, 'M182 310H206M182 324H206', W(k, 3).s + 0.3, 0.3, { width: 5 }); cue(W(k, 4).s, 'tick', 0.4);
  say(k, 0, 2, { y: 124, size: 30, hero: { 1: 38 } }); say(k, 3, 6, { y: 436, size: 26, hero: { 6: 34 } }); end(k, g, 'flash');
}
// ===== 6 · Two minutes of safety: 9:40 → 9:42 =====
{
  const k = 6, g = G(k); tg(k); const b = div('left:36px;top:226px;width:288px;height:132px;border-radius:26px;background:rgba(6,16,11,0.92);border:1.5px solid rgba(155,255,194,0.35)', g); enter(b, T0(k) + 0.05, { y: 40, opacity: 0 }, 0.5);
  const t = div('left:0;right:0;top:12px;font-size:96px;line-height:108px;font-weight:700;' + DIG, b, '9:40'); t.dataset.v0 = '9:40'; roll(t, [[W(k, 6).s - 0.1, '9:41'], [W(k, 6).s + 0.2, '9:42']]); tl.fromTo(t, { scale: 1 }, { scale: 1.12, duration: 0.14, yoyo: true, repeat: 3, immediateRender: false }, W(k, 6).s - 0.1); tl.to(t, { color: GREEN, duration: 0.2 }, W(k, 6).s + 0.2);
  cue(W(k, 6).s - 0.1, 'tick', 0.5); cue(W(k, 6).s + 0.2, 'impact', 0.4);
  say(k, 0, 4, { y: 124, size: 27, hero: { 1: 32, 2: 32 } }); say(k, 5, 7, { y: 432, size: 31, hero: { 6: 40 } }); end(k, g, 'whip');
}
// ===== 7 · The iPhone appears: 9:42 =====
{
  const k = 7; tg(k); const f = shot('stage', k, { x: 0.42, y: 0.25, z: 1.0, shade: 0.45 }, { x: 0.45, y: 0.3, z: 1.2 }); const g = GT(k);
  const p = dev('p1', 126, 192, 108, g, '9:42', 1); enter(p, W(k, 1).s - 0.15, { y: 200, scale: 0.4, opacity: 0, rotation: -14 }, 0.7, 'back.out(1.4)'); cue(W(k, 1).s, 'riser', 0.25); cue(W(k, 2).s, 'applause', 0.35); tl.to(p.tm, { scale: 1.2, color: GREEN, duration: 0.3 }, W(k, 6).s);
  plate(k, 0, 3, { y: 124, size: 29, hero: { 1: 38 } }, []); plate(k, 4, 8, { y: 424, size: 22, hero: { 6: 27, 7: 27, 8: 27 } }, [1]); cut(f, T1(k) - 0.1);
}
// ===== 8 · …and in the hall it was almost exactly that minute =====
{
  const k = 8; tg(k); const f = shot('jobs', k, { x: 0.2, y: 0.4, z: 1.0, shade: 0.5 }, { z: 1.1 }); const g = GT(k);
  const c = clock(14, 236, 104, g, M(9, 30)); enter(c.n, T0(k) + 0.15, { scale: 0.3, opacity: 0 }, 0.5, 'back.out(1.6)'); c.go(W(k, 2).s, M(9, 42), 0.9); cue(W(k, 4).s, 'impact', 0.4);
  plate(k, 0, 0, { y: 124, size: 28 }); plate(k, 1, 5, { y: 424, size: 28, hero: { 3: 34, 4: 38 } }, [1, 3]); cut(f, T1(k) - 0.1);
}
// ===== 9 · So why 9:41 today? =====
{
  const k = 9, g = G(k); tg(k); setBG(T0(k) - 0.2, 1, 0.45); setBG(T1(k) - 0.2, 0, 0.3);
  const t = div('left:0;right:0;top:220px;font-size:118px;line-height:130px;font-weight:800;' + DIG + 'color:#0B1410', g, '9:42'); t.dataset.v0 = '9:42'; enter(t, T0(k) + 0.05, { scale: 1.3, opacity: 0 }, 0.45); roll(t, [[W(k, 4).s - 0.05, '9:41']]); tl.fromTo(t, { rotationX: 0 }, { rotationX: 360, duration: 0.5, ease: 'back.out(1.4)', immediateRender: false }, W(k, 4).s - 0.2); tl.to(t, { color: '#0F7A3A', duration: 0.1 }, W(k, 4).s - 0.05); cue(W(k, 4).s, 'impact', 0.45);
  say(k, 0, 1, { y: 124, size: 32, dark: true, hero: { 1: 42 } }); say(k, 2, 5, { y: 420, size: 28, dark: true, hero: { 4: 36, 5: 36 } }); tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}
// ===== 10 · The 2010 iPad: minus one minute =====
{
  const k = 10; tg(k); const f = shot('jobpad', k, { x: 0.55, y: 0.45, z: 1.05, shade: 0.5 }, { x: 0.53, y: 0.42, z: 1.35 }); const H = holder();
  plate(k, 0, 2, { y: 124, size: 28, hero: { 2: 38 } }); plate(k, 3, 5, { y: 424, size: 26, out: W(k, 6).s - 0.3 }); plate(k, 6, 8, { y: 424, size: 26, hero: { 7: 32, 8: 32 } });
  big('-1', 330, W(k, 6).s - 0.05, 72, H, { css: 'right:200px;' }); cue(W(k, 6).s, 'impact', 0.45); cut(f, T1(k) - 0.1);
}
// ===== 11 · Since then: Apple's secret signature =====
{
  const k = 11, g = G(k); tg(k);
  [['p4', 262, 0], ['p6', 186, 1], ['p12', 106, 2], ['p17', 24, 3]].forEach(([n, x, w], i) => { const p = dev(n, x, 236 - i * 8, 66 + i * 4, g, '9:41', w), t = W(k, 0).s + i * 0.32; enter(p, t, { x: 60, opacity: 0 }, 0.45); cue(t, 'pop', 0.3); tl.to(p.tm, { scale: 1.18, duration: 0.18, yoyo: true, repeat: 1 }, W(k, 4).s + i * 0.07); });
  say(k, 0, 3, { y: 122, size: 28, hero: { 2: 36 } }); say(k, 4, 6, { y: 428, size: 30, hero: { 4: 38, 6: 38 } }); cue(W(k, 6).s, 'shimmer', 0.4); end(k, g, 'whip');
}
// ===== 12 · Except the Apple Watch: 10:09 =====
{
  const k = 12; tg(k); const f = shot('watch', k, { x: 0.5, y: 0.5, z: 1.0, shade: 0.45 }, null); camTo(f, W(k, 1).s, { x: 0.71, y: 0.49, z: 3.0 }, 1.4, 'power3.inOut'); cue(W(k, 1).s, 'whoosh-soft', 0.4); camTo(f, W(k, 1).s + 1.4, { z: 3.3 }, Math.max(0.5, T1(k) - W(k, 1).s - 1.4), 'none');
  plate(k, 0, 2, { y: 124, size: 31, hero: { 1: 38, 2: 38 } }); plate(k, 3, 6, { y: 432, size: 27, hero: { 4: 34, 5: 34 } }, [1]); cue(W(k, 4).s, 'impact', 0.4); cut(f, T1(k) - 0.1);
}
// ===== 13 · Watchmakers show 10:10 — Apple is a minute ahead =====
{
  const k = 13, g = G(k); tg(k); const a = clock(192, 226, 140, g, M(9, 58)), b = clock(28, 226, 140, g, M(9, 58), { dark: true, rim: '#2EE86B' }); enter(a.n, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); a.go(W(k, 4).s - 0.4, M(10, 10), 0.8); enter(b.n, W(k, 6).s - 0.2, { x: -60, opacity: 0 }, 0.5); b.go(W(k, 6).s, M(10, 9), 0.7); cue(W(k, 4).s, 'tick', 0.45); cue(W(k, 8).s, 'impact', 0.4);
  div('left:192px;width:140px;top:376px;font-size:24px;font-weight:700;' + DIG, g, '10:10'); const l = div('left:28px;width:140px;top:376px;font-size:24px;font-weight:700;' + DIG + 'color:#2EE86B', g, '10:09'); fade(l, W(k, 6).s + 0.3);
  say(k, 0, 5, { y: 122, size: 26, hero: { 4: 31, 5: 31 } }); say(k, 6, 8, { y: 432, size: 29, hero: { 8: 38 } }); end(k, g, 'flash');
}
// ===== 14 · PAYOFF =====
{
  const k = 14, g = G(k); tg(k); cue(T0(k), 'riser', 0.3); const t = div('left:0;right:0;top:214px;font-size:140px;line-height:150px;font-weight:800;' + DIG, g, '9:41'); enter(t, T0(k) + 0.05, { scale: 2.2, opacity: 0, filter: 'blur(14px)' }, 0.7); tl.to(t, { scale: 1.08, color: GREEN, textShadow: '0 0 40px rgba(46,232,107,0.6)', duration: 0.5 }, W(k, 2).s); const sv = marks(g); bracket(sv, 24, 212, 312, 156, W(k, 4).s - 0.1, { len: 24, width: 4 });
  say(k, 0, 2, { y: 124, size: 31, hero: { 2: 40 } }); say(k, 3, 4, { y: 424, size: 33, hero: { 4: 44 } }); cue(W(k, 4).s, 'impact', 0.5); end(k, g, 'whip');
}
// ===== 15 · iPhone or Android? =====
{
  const k = 15, g = G(k); tg(k); const a = dev('p17', 206, 208, 100, g, '9:41', 0), b = pic('galaxy', 50, 208, 100, g, { css: 'border-radius:14px;' }); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  word('آيفون', 0, 432, 30, W(k, 2).s, { kash: false, hero: false, css: 'left:196px;width:120px;text-align:center', from: 1.4 }); word('أندرويد', 0, 432, 30, W(k, 5).s, { kash: false, hero: false, css: 'left:36px;width:128px;text-align:center;color:#2EE86B', from: 1.4 }); cue(W(k, 2).s, 'pop', 0.35); cue(W(k, 5).s, 'pop', 0.35);
  say(k, 0, 5, { y: 116, size: 25 }); lastOut(k, g);
}
endCard();
