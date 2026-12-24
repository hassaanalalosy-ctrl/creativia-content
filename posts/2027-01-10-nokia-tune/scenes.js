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
// The Nokia tune is a 1902 guitar waltz. Engine 6. The tune is played here from the public-domain phrase; staff, menus and Morse are drawn.
const im = (name, x, y, w, p) => { const q = IMG[name], n = div('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + Math.round(w * q.h / q.w) + 'px', p, '<img src="' + q.src + '" style="width:100%;height:100%;display:block">'); n.style.filter = 'drop-shadow(0 18px 28px rgba(0,0,0,0.55))'; return n; };
const LCD = '#A9C46A', INK = '#1F2B10';
const buzz = (n, t, d) => { for (let i = 0; i < d / 0.1; i++) tl.to(n, { rotation: i % 2 ? 2.6 : -2.6, x: i % 2 ? 2 : -2, duration: 0.05 }, t + i * 0.1); tl.to(n, { rotation: 0, x: 0, duration: 0.1 }, t + d + 0.02); };
const rings = (g, x, y, t, n, gap) => { for (let i = 0; i < n; i++) { const r = div('left:' + (x - 60) + 'px;top:' + (y - 60) + 'px;width:120px;height:120px;border-radius:50%;border:3px solid #2EE86B;box-sizing:border-box', g); tl.fromTo(r, { scale: 0.5, opacity: 0 }, { scale: 0.8, opacity: 0.8, duration: 0.08, immediateRender: true }, t + i * gap); tl.to(r, { scale: 2.6, opacity: 0, duration: 0.9, ease: 'power2.out' }, t + i * gap + 0.08); } };
// ===== 0 · HOOK: it rings =====
{
  const k = 0, g = G(k); tg(k, 0.0); rings(g, 180, 330, 0.1, 9, 0.38); const p = im('phone', 128, 210, 104, g); tl.fromTo(p, { scale: 0.85 }, { scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: true }, 0); buzz(p, 0.15, 2.4); cue(0.05, 'mono-ring', 0.3);
  say(k, 0, 2, { y: 122, size: 31, hero: { 1: 37, 2: 40 } }); say(k, 3, 7, { y: 460, size: 29, hero: { 6: 38, 7: 38 } }); cue(W(k, 6).s, 'impact', 0.5); end(k, g, 'whip');
}
// ===== 1 · 1902, for a guitar =====
{
  const k = 1; tg(k); const f = shot('guitar', k, { x: 0.5, y: 0.55, z: 1.0, shade: 0.6 }, { x: 0.52, y: 0.62, z: 1.25 }); const g = GT(k), n = big('1902', 236, W(k, 1).s, 92, g); count(n, 1994, 1902, W(k, 1).s, 1.1); pill(n); cue(W(k, 4).s, 'impact', 0.45);
  plate(k, 0, 4, { y: 116, size: 25 }, [1]); plate(k, 5, 7, { y: 432, size: 30, hero: { 7: 44 } }); cue(W(k, 7).s, 'pop', 0.5); fadeOut(g, T1(k) - 0.3, 0.25); cut(f, T1(k) - 0.1);
}
// ===== 2 · Francisco Tarrega, "Gran Vals" =====
{
  const k = 2, g = G(k); tg(k); const a = pic('tarrega', 184, 206, 152, g), b = pic('cover', 26, 206, 140, g); enter(a, T0(k) + 0.05, { x: 80, opacity: 0 }, 0.5); enter(b, W(k, 4).s - 0.05, { x: -80, opacity: 0, rotation: -8 }, 0.5); cue(W(k, 4).s, 'pop', 0.45);
  say(k, 0, 3, { y: 114, size: 26, hero: { 2: 31, 3: 31 } }); say(k, 4, 6, { y: 432, size: 31, hero: { 5: 39, 6: 39 } }); end(k, g, 'flash');
}
// ===== 3 · Listen: the phrase on a staff =====
{
  const k = 3, g = G(k); tg(k); const card = div('left:22px;top:214px;width:316px;height:196px;border-radius:18px;background:#F7F1E3;box-shadow:0 20px 40px rgba(0,0,0,0.5)', g); enter(card, T0(k) + 0.05, { y: 50, opacity: 0 }, 0.5); for (let i = 0; i < 5; i++) div('left:16px;width:284px;height:1.6px;top:' + (66 + i * 16) + 'px;background:rgba(40,28,16,0.55)', card);
  const N = [['E', 10, 0.5], ['D', 9, 0.5], ['F', 4, 1], ['G', 5, 1], ['C', 8, 0.5], ['B', 7, 0.5], ['D', 2, 1], ['E', 3, 1], ['B', 7, 0.5], ['A', 6, 0.5], ['C', 1, 1], ['E', 3, 1], ['A', 6, 3]], t0 = W(k, 4).e + 0.25; let b = 0; cue(t0, 'gran-vals', 0.95);
  const bar = div('left:26px;top:36px;width:3px;height:132px;border-radius:2px;background:#1FAF55', card); fade(bar, t0 - 0.1, 0.1); tl.fromTo(bar, { x: 0 }, { x: 262, duration: 3.0, ease: 'none', immediateRender: true }, t0);
  N.forEach(([c, s, d], i) => { const x = 26 + b * (262 / 10), y = 146 - s * 8, t = t0 + b * 0.3, h = div('left:' + (x - 8) + 'px;top:' + (y - 6) + 'px;width:17px;height:13px;border-radius:50%;background:#2B1D10;transform:rotate(-18deg)', card), st = div('left:' + (x + (s > 5 ? -7 : 6)) + 'px;top:' + (s > 5 ? y : y - 40) + 'px;width:2px;height:40px;background:#2B1D10', card); [h, st].forEach(q => tl.fromTo(q, { opacity: 0.18 }, { opacity: 1, duration: 0.08, immediateRender: true }, t)); tl.to(h, { backgroundColor: '#1FAF55', scale: 1.5, duration: 0.08 }, t); tl.to(h, { backgroundColor: '#2B1D10', scale: 1, duration: 0.3 }, t + 0.16); b += d; });
  say(k, 0, 2, { y: 122, size: 31, hero: { 1: 37, 2: 37 } }); say(k, 3, 4, { y: 440, size: 34, hero: { 3: 46 } }); end(k, g, 'whip');
}
// ===== 4 · 1992: Nokia wants calm music for an ad =====
{
  const k = 4, g = G(k); tg(k); const p = pic('n1011', 130, 200, 112, g); enter(p, T0(k) + 0.05, { y: 70, opacity: 0 }, 0.5); const l = im('logo', 28, 0, 0, g); l.remove(); const n = div('left:18px;top:270px;width:104px;text-align:center;direction:ltr;font-weight:800;font-size:40px;line-height:46px;color:' + YEL, g, '1992'); enter(n, W(k, 1).s, { scale: 1.8, opacity: 0 }, 0.4, 'back.out(1.6)'); cue(W(k, 1).s, 'impact', 0.4);
  ['♪', '♫', '♪'].forEach((c, i) => { const q = div('left:' + (262 + i * 22) + 'px;top:' + (330 - i * 38) + 'px;font-size:' + (34 + i * 6) + 'px;line-height:44px;color:#9BFFC2', g, c); enter(q, W(k, 5).s + i * 0.18, { y: 40, opacity: 0, rotation: -20 }, 0.5); });
  say(k, 0, 3, { y: 118, size: 28, hero: { 1: 34, 3: 36 } }); say(k, 4, 7, { y: 438, size: 28, hero: { 5: 35, 6: 35 } }); end(k, g, 'flash');
}
// ===== 5 · Public domain =====
{
  const k = 5, g = G(k); tg(k); const p = pic('cover', 106, 204, 148, g); enter(p, T0(k) + 0.02, { rotation: -10, scale: 0.8, opacity: 0 }, 0.5); const s = div('left:62px;top:270px;width:236px;height:64px;border:6px solid #1FAF55;border-radius:14px;color:#0E7A38;background:rgba(247,241,227,0.94);font-weight:800;font-size:36px;line-height:50px;text-align:center', g, 'حقوق مفتوحة'); tl.fromTo(s, { scale: 2.4, opacity: 0, rotation: -18 }, { scale: 1, opacity: 1, rotation: -7, duration: 0.32, ease: 'power4.in', immediateRender: true }, W(k, 2).s - 0.15); cue(W(k, 2).s + 0.15, 'impact', 0.6);
  say(k, 0, 2, { y: 120, size: 27, hero: { 2: 33 } }); say(k, 3, 7, { y: 440, size: 28, hero: { 5: 35 } }); end(k, g, 'whip');
}
// ===== 6 · 1994: "Type 7" in the menu =====
{
  const k = 6, g = G(k); tg(k); const p = pic('n2110', 216, 204, 118, g); enter(p, T0(k) + 0.05, { x: 80, opacity: 0 }, 0.5); const m = div('left:24px;top:218px;width:180px;height:172px;border-radius:14px;background:' + LCD + ';border:7px solid #23282B;box-sizing:border-box;direction:ltr;text-align:left;overflow:hidden;color:' + INK + ';font-family:monospace;font-weight:700', g, '<div style="font-size:16px;padding:8px 10px 6px;border-bottom:2px solid ' + INK + '">Ringing tone</div>'); enter(m, T0(k) + 0.2, { x: -80, opacity: 0 }, 0.5);
  const sel = div('left:0;right:0;top:40px;height:36px;background:' + INK, m), rows = ['Type 5', 'Type 6', 'Type 7'].map((s, i) => div('left:12px;top:' + (40 + i * 38) + 'px;font-size:23px;line-height:36px', m, s)); tl.set(rows[0], { color: LCD }, 0); [1, 2].forEach(i => { const t = i === 1 ? W(k, 5).s - 0.1 : W(k, 6).s; tl.set(sel, { y: i * 38 }, t); tl.set(rows[i - 1], { color: INK }, t); tl.set(rows[i], { color: LCD }, t); cue(t, 'click', 0.5); });
  say(k, 0, 4, { y: 112, size: 25, hero: { 0: 29, 1: 29 } }); say(k, 5, 7, { y: 434, size: 30, hero: { 6: 37, 7: 37 } }); end(k, g, 'flash');
}
// ===== 7 · Renamed "Nokia tune" =====
{
  const k = 7, g = G(k); tg(k); const m = div('left:40px;top:216px;width:280px;height:168px;border-radius:18px;background:' + LCD + ';border:9px solid #23282B;box-sizing:border-box;direction:ltr;text-align:center;color:' + INK + ';font-family:monospace;font-weight:700;box-shadow:0 20px 40px rgba(0,0,0,0.5)', g), a = div('left:0;right:0;top:46px;font-size:44px;line-height:58px', m, 'Type 7'), b = div('left:0;right:0;top:46px;font-size:38px;line-height:58px', m, 'Nokia tune'); enter(m, T0(k) + 0.02, { scale: 0.85, opacity: 0 }, 0.4); const t = W(k, 5).s - 0.1; tl.to(a, { y: -60, opacity: 0, duration: 0.25 }, t); tl.fromTo(b, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'back.out(1.5)', immediateRender: true }, t + 0.1); cue(t + 0.1, 'pop', 0.5);
  say(k, 0, 2, { y: 122, size: 32, hero: { 2: 40 } }); say(k, 3, 6, { y: 438, size: 30, hero: { 5: 37, 6: 37 } }); end(k, g, 'whip');
}
// ===== 8 · 20,000 times a second =====
{
  const k = 8, g = G(k); tg(k); for (let i = 0; i < 14; i++) { const p = im('phone', 16 + (i % 7) * 48, 212 + Math.floor(i / 7) * 106, 40, g); enter(p, T0(k) + 0.05 + i * 0.04, { scale: 0.4, opacity: 0 }, 0.35); tl.to(p, { opacity: 0.4, duration: 0.3 }, W(k, 5).s - 0.2); for (let j = 0; j < 16; j++) tl.to(p, { rotation: j % 2 ? 5 : -5, duration: 0.06 }, W(k, 3).s + (i % 4) * 0.03 + j * 0.14); }
  const n = big('0', 268, W(k, 5).s - 0.1, 62, g); pill(n); count(n, 0, 20000, W(k, 5).s - 0.05, 1.0, v => Math.round(v).toLocaleString('en-US')); cue(W(k, 7).s, 'impact', 0.6);
  say(k, 0, 2, { y: 118, size: 28, hero: { 1: 34, 2: 34 } }); say(k, 3, 9, { y: 440, size: 27, hero: { 5: 33, 6: 33, 9: 36 } }); end(k, g, 'flash');
}
// ===== 9-10 · The SMS tone is Morse =====
const mor = [[0, 1], [2, 1], [4, 1], [8, 3], [12, 3], [18, 1], [20, 1], [22, 1]];
{
  const k = 9, g = G(k); tg(k); const p = im('phone', 128, 204, 96, g); enter(p, T0(k) + 0.05, { y: 60, opacity: 0 }, 0.5); const e = div('left:234px;top:210px;width:66px;height:46px;border-radius:8px;background:#EFF7F1', g, '<svg width="66" height="46" viewBox="0 0 66 46"><path d="M4 5L33 27L62 5" fill="none" stroke="#1B6B41" stroke-width="5" stroke-linejoin="round"/></svg>'); enter(e, W(k, 4).s - 0.05, { scale: 0, opacity: 0 }, 0.45, 'back.out(1.9)');
  const t0 = W(k, 5).e + 0.3; cue(t0, 'morse-sms', 0.6); mor.forEach(([a, d]) => { tl.to(e, { scale: 1.22, backgroundColor: '#FFD84A', duration: 0.04 }, t0 + a * 0.1); tl.to(e, { scale: 1, backgroundColor: '#EFF7F1', duration: 0.05 }, t0 + (a + d) * 0.1); }); buzz(p, t0, 2.4);
  mor.forEach(([a, d], i) => { const x = 62 + a * 10.6, q = div('left:' + x + 'px;top:424px;width:' + d * 10.6 + 'px;height:10.6px;border-radius:6px;background:#FFD84A', g); fade(q, t0 + a * 0.1, 0.05); });
  say(k, 0, 2, { y: 122, size: 32, hero: { 1: 40 } }); say(k, 3, 5, { y: 458, size: 31, hero: { 5: 42 } }); end(k, g, 'whip');
}
{
  const k = 10, g = G(k); tg(k); const bx = (x, s, c, i) => { const n = div('left:' + x + 'px;top:216px;width:96px;height:180px;border-radius:18px;background:rgba(255,255,255,0.07);border:1.5px solid rgba(155,255,194,0.28);box-sizing:border-box', g); let w = 0; const L = [...s].map(q => q === '.' ? 14 : 34), tot = L.reduce((a, b) => a + b, 0) + (L.length - 1) * 8; let y = (94 - tot) / 2; L.forEach((l, j) => { const d = div('left:' + y + 'px;top:40px;width:' + l + 'px;height:14px;border-radius:8px;background:' + YEL, n); fade(d, W(k, 1).s + i * 0.25 + j * 0.08, 0.1); y += l + 8; }); const t = div('left:0;right:0;top:84px;text-align:center;font-weight:800;font-size:66px;line-height:76px;color:#2EE86B', n, c); enter(t, W(k, 4 + i).s - 0.05, { scale: 0.2, opacity: 0, rotation: -20 }, 0.4, 'back.out(1.8)'); cue(W(k, 4 + i).s, 'pop', 0.45); enter(n, T0(k) + 0.03 + i * 0.08, { y: 40, opacity: 0 }, 0.35); };
  bx(26, '...', 'S', 0); bx(132, '--', 'M', 1); bx(238, '...', 'S', 2); say(k, 0, 2, { y: 122, size: 31, hero: { 1: 37, 2: 37 } }); say(k, 3, 6, { y: 440, size: 31, hero: { 4: 40, 5: 40, 6: 40 } }); end(k, g, 'flash');
}
// ===== 11 · PAYOFF =====
{
  const k = 11; tg(k); cue(T0(k), 'riser', 0.3); const f = shot('tarrega', k, { x: 0.45, y: 0.4, z: 1.0, shade: 0.45 }, { x: 0.42, y: 0.28, z: 1.3 }); plate(k, 0, 4, { y: 116, size: 26, hero: { 1: 32, 2: 32 } }, [2]); plate(k, 5, 8, { y: 434, size: 29, hero: { 7: 35, 8: 37 } }, [1]); cue(W(k, 8).s, 'impact', 0.45); cut(f, T1(k) - 0.1);
}
// ===== 12 · Nokia or Sony Ericsson? =====
{
  const k = 12, g = G(k); tg(k); const bx = (x, c) => div('left:' + x + 'px;top:206px;width:142px;height:200px;border-radius:18px;overflow:hidden;background:linear-gradient(180deg,' + c + ');box-shadow:0 20px 40px rgba(0,0,0,0.45)', g), a = bx(192, '#1C4FA0,#0B2450'), b = pic('se', 26, 206, 142, g, { h: 200 }); im('phone', 31, 10, 80, a); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5); [[a, 3], [b, 5]].forEach(([n, i]) => { tl.to(n, { scale: 1.04, duration: 0.25, yoyo: true, repeat: 1 }, W(k, i).s); cue(W(k, i).s, 'pop', 0.35); });
  word('نوكيا', 0, 422, 32, W(k, 3).s, { kash: false, hero: false, css: 'left:192px;width:142px;text-align:center;color:#7FB2FF', from: 1.3 }); word('سوني إريكسون', 0, 426, 24, W(k, 5).s, { kash: false, hero: false, css: 'left:16px;width:162px;text-align:center;color:#FF9A4A', from: 1.2 }); say(k, 0, 6, { y: 112, size: 25 }); lastOut(k, g);
}
endCard();
