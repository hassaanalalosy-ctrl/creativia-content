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
// Captain Majid on the water tankers of Samawah (2004). Engine 6, extra reel. The tanker is an illustration drawn here.
const IMGT = (n, css) => '<img src="' + IMG[n].src + '" style="position:absolute;' + css + '">';
// a water tanker, drawn at 320x150 (cab on the left, drives right to left); returns {n, st: sticker, wheels}
function truck(x, y, w, parent, img, o) {
  o = o || {}; const s = w / 320, n = div('left:' + x + 'px;top:' + y + 'px;width:320px;height:150px;transform-origin:0 0', parent), id = 'tk' + Math.random().toString(36).slice(2, 7);
  const box = div('inset:0;transform-origin:0 0;transform:scale(' + s + ')', n);
  const wheel = cx => '<g class="wh"><circle cx="' + cx + '" cy="126" r="19" fill="#14181A"/><circle cx="' + cx + '" cy="126" r="9" fill="#C9D3D8"/><path d="M' + (cx - 9) + ' 126H' + (cx + 9) + 'M' + cx + ' 117V135" stroke="#59666C" stroke-width="3"/></g>';
  div('inset:0', box, '<svg width="320" height="150" viewBox="0 0 320 150" style="overflow:visible"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.6" stop-color="#E4ECF0"/><stop offset="1" stop-color="#AEBCC3"/></linearGradient></defs>' +
    '<ellipse cx="165" cy="146" rx="160" ry="7" fill="rgba(0,0,0,0.45)"/><rect x="20" y="104" width="294" height="12" rx="3" fill="#2B3337"/>' +
    '<rect x="88" y="8" width="226" height="94" rx="26" fill="url(#' + id + ')" stroke="#90A1A9" stroke-width="2"/><rect x="180" y="0" width="38" height="10" rx="4" fill="#90A1A9"/>' +
    '<path d="M10 116V62Q12 40 34 36H74Q80 36 80 42V116Z" fill="#2C7FD0" stroke="#1D5C9C" stroke-width="2"/><path d="M18 66Q20 48 36 46H56V72H18Z" fill="#BFE6F5"/><rect x="60" y="46" width="14" height="26" rx="2" fill="#BFE6F5"/><rect x="28" y="82" width="30" height="20" rx="2" fill="#fff"/><circle cx="43" cy="92" r="6" fill="#D7263D"/><rect x="4" y="100" width="14" height="10" rx="3" fill="#FFE9A8"/>' + wheel(48) + wheel(222) + wheel(270) + '</svg>');
  const st = div('left:124px;top:14px;width:154px;height:82px;border-radius:6px;overflow:hidden;background:#fff;box-shadow:0 0 0 2px #fff', box, img ? IMGT(img, 'inset:0;width:100%;height:100%;object-fit:cover;object-position:' + (o.pos || '50% 40%')) : '');
  const drive = (t0, t1, turns) => n.querySelectorAll('.wh').forEach((g, i) => { const cx = [48, 222, 270][i]; tl.fromTo(g, { rotation: 0, svgOrigin: cx + ' 126' }, { rotation: -360 * (turns || 1), svgOrigin: cx + ' 126', duration: t1 - t0, ease: 'power2.out', immediateRender: false }, t0); });
  return { n, box, st, drive };
}
const road = (y, p) => div('left:-40px;width:440px;top:' + y + 'px;height:5px;border-radius:3px;background:rgba(155,255,194,0.28)', p);

// ===== 0 · HOOK — a tanker drives in with a hidden picture… it is Captain Majid =====
{
  const k = 0; tg(k, 0.0); const f = full('city', 0, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.15, cx: 180, cy: 300, shade: 0.85 }); camTo(f, 0, { z: 1.3 }, T1(k), 'none');
  const g = GT(k), tr = truck(20, 236, 320, g, null), q = div('left:0;right:0;top:4px;text-align:center;font-weight:800;font-size:58px;line-height:74px;color:#0F7A3A', tr.st, '؟');
  tl.fromTo(tr.n, { x: 230 }, { x: 0, duration: 1.3, ease: 'power3.out', immediateRender: true }, 0); tr.drive(0, 1.3, 1.6); tl.to(tr.st, { scale: 1.06, duration: 0.35, yoyo: true, repeat: 1 }, W(k, 3).s);
  const t = W(k, 5).s - 0.15, p = full('peace', t, T1(k) + 0.3, { x: 0.36, y: 0.36, z: 1.15, cx: 180, cy: 290, shade: 0.35 });
  clipIn(p, t, [144, 250, 154, 82, 6], 0.6); camTo(p, t + 0.5, { x: 0.44, z: 1.0 }, T1(k) - t, 'power1.out'); fadeOut(g, t + 0.02, 0.18); cue(t + 0.2, 'whoosh', 0.45);
  plate(k, 0, 4, { y: 124, size: 28, hero: { 4: 36 }, out: t - 0.2 }, [1]);
  plate(k, 5, 6, { y: 400, size: 34, hero: { 6: 46 } }); plate(k, 7, 7, { y: 476, size: 22 });
  cue(W(k, 6).s, 'impact', 0.45); fadeOut(p.L, T1(k) - 0.1, 0.3); fadeOut(f.L, T1(k) - 0.2, 0.1); whip(T1(k) - 0.1);
}
// ===== 1 · 2004, Samawah: the Japanese force hands out water =====
{
  const k = 1; tg(k); const f = shot('city', k, { x: 0.7, y: 0.5, z: 1.0 }, { x: 0.35, z: 1.25 });
  const H = holder(), n = big('2004', 236, T0(k) + 0.1, 66, H); count(n, 1990, 2004, T0(k) + 0.15, 1);
  plate(k, 3, 6, { y: 124, size: 26, hero: { 6: 32 } }, [1]); plate(k, 7, 10, { y: 432, size: 27, hero: { 8: 36 } });
  tag('السماوة', 24, 330, T0(k) + 0.5, H); cut(f, T1(k) - 0.1);
}
// ===== 2 · Ebata sees the kids run after the cars =====
{
  const k = 2; tg(k); const f = shot('kids', k, { x: 0.3, y: 0.5, z: 1.05 }, { x: 0.55, z: 1.2 }, { ix: 300 });
  plate(k, 0, 3, { y: 124, size: 26, hero: { 3: 36 } }, [1]); plate(k, 4, 9, { y: 414, size: 25, hero: { 5: 30 } }, [1, 3]);
  const H = holder(); tag('صورة أرشيفية · العراق 2005', 24, 366, T0(k) + 0.4, H); cut(f, T1(k) - 0.1);
}
// ===== 3 · A chat about football: "Captain Majid!" =====
{
  const k = 3, g = G(k); tg(k); setBG(T0(k) - 0.2, 1, 0.45); setBG(T1(k) - 0.2, 0, 0.3);
  const bub = (x, w, flip, c) => svgBox('<path d="M14 0H' + (w - 14) + 'Q' + w + ' 0 ' + w + ' 14V66Q' + w + ' 80 ' + (w - 14) + ' 80H' + (flip ? w - 24 : 44) + 'L' + (flip ? w - 20 : 20) + ' 100L' + (flip ? w - 50 : 22) + ' 80H14Q0 80 0 66V14Q0 0 14 0Z" fill="' + c + '"/>', x, 0, w, 100, g);
  const a = bub(196, 134, true, '#123C2B'), b = bub(30, 134, false, '#2C7FD0'); a.style.top = '216px'; b.style.top = '216px';
  enter(a, W(k, 2).s - 0.1, { scale: 0.3, opacity: 0 }, 0.45, 'back.out(1.6)'); enter(b, W(k, 4).s - 0.1, { scale: 0.3, opacity: 0 }, 0.45, 'back.out(1.6)'); cue(W(k, 2).s, 'pop', 0.3); cue(W(k, 4).s, 'pop', 0.3);
  const ball = '<circle cx="24" cy="24" r="22" fill="#fff" stroke="#14181A" stroke-width="2.5"/><path d="M24 13L33 20L30 31H18L15 20Z" fill="#14181A"/><path d="M24 13V3M33 20L44 16M30 31L36 41M18 31L12 41M15 20L4 16" stroke="#14181A" stroke-width="2.5"/>';
  const bl = svgBox(ball, 239, 232, 48, 48, g, '0 0 48 48'); fade(bl, W(k, 5).s - 0.1, 0.2);
  tl.to(bl, { x: -166, rotation: -360, duration: 0.8, ease: 'power1.inOut' }, W(k, 6).s); tl.to(bl, { y: -26, duration: 0.4, yoyo: true, repeat: 1, ease: 'power2.out' }, W(k, 6).s);
  const t = W(k, 9).s - 0.1; [a, b, bl].forEach(n => fadeOut(n, t, 0.2));
  const p = pic('shot', 60, 200, 240, g); enter(p, t, { scale: 0.4, opacity: 0, rotation: -8 }, 0.55, 'back.out(1.5)'); cue(t + 0.1, 'impact', 0.45);
  say(k, 0, 6, { y: 124, size: 25, dark: true, out: t - 0.1 }); say(k, 7, 8, { y: 350, size: 24, dark: true, out: t - 0.32 }); say(k, 9, 10, { y: 432, size: 36, dark: true, hero: { 9: 40, 10: 46 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}
// ===== 4 · They think Majid is Arab — he is Tsubasa, from Japan =====
{
  const k = 4, g = G(k); tg(k);
  const sun = div('left:80px;top:222px;width:200px;height:200px;border-radius:50%;background:#D7263D', g); tl.fromTo(sun, { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(1.4)', immediateRender: true }, W(k, 6).s - 0.1); cue(W(k, 6).s, 'impact', 0.45);
  const p = flatPic('japan', 82, 226, 196, g); enter(p, T0(k) + 0.05, { y: 50, opacity: 0 }, 0.5);
  const l = flatPic('jlogo', 110, 384, 140, g); enter(l, W(k, 8).s - 0.1, { scale: 0.5, opacity: 0 }, 0.5, 'back.out(1.6)');
  say(k, 0, 0, { y: 124, size: 38, hero: { 0: 46 }, out: W(k, 1).s - 0.25 }); say(k, 1, 4, { y: 122, size: 25, hero: { 4: 32 } });
  say(k, 5, 8, { y: 456, size: 24, hero: { 8: 32 } }); end(k, g, 'whip');
}
// ===== 5 · The idea: put Majid on the water tankers =====
{
  const k = 5, g = G(k); tg(k); road(384, g);
  const tr = truck(28, 240, 304, g, 'team', { pos: '50% 50%' }); tl.fromTo(tr.n, { x: 340 }, { x: 0, duration: 0.9, ease: 'power3.out', immediateRender: true }, T0(k) + 0.05); tr.drive(T0(k) + 0.05, T0(k) + 0.95, 1.4);
  tl.fromTo(tr.st, { y: -150, scale: 1.7, rotation: 14, opacity: 0 }, { y: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.65, ease: 'power4.in', immediateRender: true }, W(k, 5).s - 0.5); cue(W(k, 5).s + 0.12, 'impact', 0.5);
  tl.to(tr.n, { y: 4, duration: 0.08, yoyo: true, repeat: 1 }, W(k, 5).s + 0.15);
  say(k, 0, 1, { y: 124, size: 32, hero: { 1: 42 }, out: W(k, 5).s - 0.75 }); say(k, 2, 8, { y: 420, size: 26, hero: { 5: 34 } }); end(k, g, 'flash');
}
// ===== 6 · The publisher hesitates a week, then says yes =====
{
  const k = 6; tg(k); const f = shot('manga', k, { x: 0.75, y: 0.5, z: 1.0, shade: 0.8 }, { x: 0.3, z: 1.15 }); const g = GT(k);
  const card = div('left:30px;top:226px;width:300px;height:96px;border-radius:20px;background:rgba(6,16,11,0.94);border:1.5px solid rgba(155,255,194,0.3)', g); enter(card, T0(k) + 0.1, { y: 40, opacity: 0 }, 0.5);
  for (let i = 0; i < 7; i++) { const d = div('left:' + (260 - i * 40) + 'px;top:32px;width:30px;height:30px;border-radius:9px;background:rgba(255,255,255,0.12)', card), c = div('inset:0;border-radius:9px;background:' + YEL, d), t = W(k, 3).s + i * 0.16; tl.fromTo(c, { scale: 0 }, { scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: true }, t); cue(t, 'tick', 0.25); tl.to(c, { backgroundColor: GREEN, duration: 0.25 }, W(k, 6).s + i * 0.03); }
  const ok = svgBox('<circle cx="40" cy="40" r="38" fill="#2EE86B"/><path d="M22 41L35 54L59 28" fill="none" stroke="#06140C" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>', 140, 330, 80, 80, g, '0 0 80 80'); enter(ok, W(k, 6).s - 0.1, { scale: 2.4, opacity: 0, rotation: -30 }, 0.45, 'back.out(1.6)'); cue(W(k, 6).s, 'impact', 0.45);
  plate(k, 0, 4, { y: 124, size: 25, hero: { 4: 32 } }, [2]); plate(k, 5, 8, { y: 432, size: 26, hero: { 6: 34 } }, [1]); cut(f, T1(k) - 0.1);
}
// ===== 7 · 50°C in the shade =====
{
  const k = 7, g = G(k); tg(k);
  const heat = div('inset:0;background:radial-gradient(circle at 50% 50%,rgba(255,120,40,0.55),rgba(255,80,20,0.12) 60%,rgba(0,0,0,0) 80%)', g); fade(heat, W(k, 4).s, 0.8);
  const th = svgBox('<rect x="26" y="4" width="28" height="150" rx="14" fill="rgba(255,255,255,0.14)" stroke="#EFF7F1" stroke-width="3"/><circle cx="40" cy="170" r="24" fill="#FF5A3C" stroke="#EFF7F1" stroke-width="3"/><rect class="mc" x="33" y="18" width="14" height="150" rx="7" fill="#FF5A3C"/>', 246, 206, 80, 200, g, '0 0 80 200'); enter(th, T0(k) + 0.05, { y: 40, opacity: 0 }, 0.5);
  tl.fromTo(th.querySelector('.mc'), { scaleY: 0.25, svgOrigin: '40 168' }, { scaleY: 1, svgOrigin: '40 168', duration: 1.5, ease: 'power2.inOut', immediateRender: true }, W(k, 4).s - 0.2); cue(W(k, 4).s, 'riser', 0.25);
  const n = el('div', 'solo hero', '<span class="wi" dir="ltr">20°</span>', 'left:40px;width:196px;text-align:center;top:256px;font-size:88px', g); fade(n, T0(k) + 0.2); tl.to(n.querySelector('.wi'), { color: '#FF7A4A', duration: 1.2 }, W(k, 4).s); count(n, 20, 50, W(k, 4).s - 0.2, 1.5, v => Math.round(v) + '°+'); cue(W(k, 7).s, 'impact', 0.4);
  say(k, 0, 3, { y: 124, size: 29, hero: { 3: 38 } }); say(k, 4, 7, { y: 432, size: 26, hero: { 7: 34 } }); end(k, g, 'flash', '#FF8A4A');
}
// ===== 8 · The solution: a giant sticker, like Tokyo's wrapped trains =====
{
  const k = 8, g = G(k); tg(k);
  const st = pic('team', 60, 222, 240, g); tl.fromTo(st, { rotationY: -100, opacity: 0, transformOrigin: '100% 50%' }, { rotationY: 0, opacity: 1, duration: 0.7, ease: 'power3.out', immediateRender: true }, W(k, 1).s - 0.15); cue(W(k, 1).s, 'whoosh-soft', 0.4); sweep(st, W(k, 2).s);
  const t = W(k, 3).s - 0.15; tl.to(st, { scale: 0.5, y: 30, opacity: 0, duration: 0.45, ease: 'power3.in' }, t);
  const tr = div('left:0;top:240px;width:760px;height:120px', g); let s = '<rect x="0" y="0" width="760" height="104" rx="16" fill="#D8E0E3"/><rect x="0" y="86" width="760" height="10" fill="#6FBF3A"/>'; for (let c = 0; c < 2; c++) for (let i = 0; i < 4; i++) s += '<rect x="' + (18 + c * 380 + i * 90) + '" y="16" width="70" height="34" rx="6" fill="#22343C"/>'; for (let i = 0; i < 6; i++) s += '<circle cx="' + (60 + i * 128) + '" cy="110" r="11" fill="#14181A"/>';
  div('inset:0', tr, '<svg width="760" height="124" style="overflow:visible">' + s + '<rect x="376" y="0" width="8" height="104" fill="#14181A"/></svg>');
  [20, 400].forEach((x, i) => { const w = div('left:' + x + 'px;top:4px;width:336px;height:80px;overflow:hidden;border-radius:10px', tr, IMGT(i ? 'rival' : 'shot3', 'inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%')); });
  tl.fromTo(tr, { x: 420 }, { x: -330, duration: Math.max(1.6, T1(k) - t), ease: 'power1.out', immediateRender: true }, t); cue(t, 'whoosh', 0.45);
  say(k, 0, 2, { y: 124, size: 30, hero: { 1: 42, 2: 38 } }); say(k, 3, 7, { y: 432, size: 27, hero: { 6: 32, 7: 32 } }); end(k, g, 'whip');
}
// ===== 9-11 · The unveiling: one tanker under stapled bedsheets, 3, 2, 1… Majid! =====
{
  const g = group(T0(9) - 0.1, T1(11) + 0.1); road(392, g);
  const tr = truck(24, 246, 312, g, 'team', { pos: '50% 50%' }); enter(tr.n, T0(9) + 0.02, { x: 120, opacity: 0 }, 0.6);
  const sh = div('left:18px;top:228px;width:324px;height:158px;transform-origin:50% 0', g), D1 = 'M6 22Q80 -4 162 8T318 20L324 146Q296 158 268 146T212 148T156 146T100 148T44 146L2 150Z', D2 = 'M6 18Q80 6 162 2T318 16L318 150Q292 142 266 152T208 142T154 152T96 142T40 152L8 144Z';
  div('inset:0', sh, '<svg width="324" height="158" style="overflow:visible"><path class="cl" d="' + D1 + '" fill="#F1F4F2" stroke="#B9C6BF" stroke-width="2"/><path d="M110 8V148M216 8V148" stroke="#C6D1CB" stroke-width="2" stroke-dasharray="7 5"/><path class="rp" d="M0 70Q160 96 324 64M0 112Q160 132 324 108" fill="none" stroke="#B98A4A" stroke-width="4"/></svg>');
  tl.fromTo(sh, { y: -190, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'bounce.out', immediateRender: true }, W(9, 2).s - 0.1); cue(W(9, 2).s + 0.2, 'whoosh-soft', 0.4);
  tl.to(sh.querySelector('.cl'), { morphSVG: D2, duration: 0.28, yoyo: true, repeat: Math.ceil((T0(11) - W(9, 6).s) / 0.28), ease: 'sine.inOut' }, W(9, 6).s);
  tl.fromTo(sh.querySelector('.rp'), { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: true }, W(9, 6).s - 0.05); cue(W(9, 6).s, 'tick', 0.3);
  for (let i = 0; i < 6; i++) { const w = div('left:0;top:' + (212 + i * 32) + 'px;width:90px;height:2px;border-radius:2px;background:rgba(239,247,241,0.5)', g); tl.fromTo(w, { x: 380, opacity: 0 }, { x: -120, opacity: 0.8, duration: 0.7, ease: 'none', repeat: 3, repeatDelay: 0.1, immediateRender: true }, W(9, 8).s - 0.2 + i * 0.09); tl.to(w, { opacity: 0, duration: 0.1 }, T1(9)); }
  tg(9); say(9, 0, 1, { y: 124, size: 28, hero: { 1: 36 }, out: W(9, 2).s - 0.25 }); say(9, 2, 5, { y: 124, size: 26 }); say(9, 6, 9, { y: 424, size: 26, hero: { 8: 32 } });
  // 10 · countdown
  tg(10); say(10, 0, 3, { y: 124, size: 27, hero: { 3: 36 } }); say(10, 4, 4, { y: 424, size: 26, out: W(10, 5).s - 0.05 });
  const H = holder(); [['3', 5], ['2', 6], ['1', 7]].forEach(([c, i]) => { const t = W(10, i).s - 0.08; big(c, 236, t, 130, H, { out: i < 7 ? W(10, i + 1).s - 0.26 : T1(10) - 0.35, css: 'filter:saturate(1.1) brightness(0.62);' }); cue(t + 0.05, 'impact', 0.35); });
  tl.to(sh, { scale: 1.02, duration: 0.2, yoyo: true, repeat: 1 }, W(10, 7).s);
  // 11 · the sheet falls
  const t = W(11, 0).s - 0.05; tl.to(sh, { y: 210, rotation: 8, opacity: 0, duration: 0.75, ease: 'power2.in' }, t); cue(t + 0.1, 'whoosh', 0.5);
  tl.to(CAM, { s: 1.12, duration: 0.8, ease: 'power2.inOut' }, W(11, 2).s - 0.2); tl.to(CAM, { s: 1, duration: 0.4 }, T1(11)); cue(W(11, 3).s, 'applause', 0.45);
  for (let i = 0; i < 34; i++) { const c = div('left:' + (170 + (i * 37) % 40) + 'px;top:300px;width:' + (6 + i % 5) + 'px;height:' + (9 + i % 4) + 'px;border-radius:2px;background:' + ['#2EE86B', '#FFD84A', '#FF5A5A', '#5B9BFF', '#fff'][i % 5], g), a = i * 2.4, r = 90 + (i * 29) % 90; tl.set(c, { opacity: 0 }, 0); tl.set(c, { opacity: 1 }, W(11, 3).s - 0.05); tl.to(c, { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.55 - 40, rotation: i * 50, duration: 0.6, ease: 'expo.out' }, W(11, 3).s - 0.05); tl.to(c, { y: '+=60', opacity: 0, duration: 1.1, ease: 'power1.in' }, W(11, 3).s + 0.6); }
  tg(11); say(11, 0, 3, { y: 124, size: 28, hero: { 3: 42 } }); say(11, 4, 7, { y: 428, size: 27, hero: { 7: 34 } }); end(11, g, 'flash');
}
// ===== 12 · The match: 4 - 4 =====
{
  const k = 12; tg(k); const f = shot('shot3', k, { x: 0.75, y: 0.5, z: 1.05, shade: 0.75 }, { x: 0.55, z: 1.2 }); const g = GT(k);
  const b = div('left:30px;top:222px;width:300px;height:134px;border-radius:20px;background:rgba(6,16,11,0.92);border:1.5px solid rgba(155,255,194,0.3)', g); enter(b, T0(k) + 0.1, { y: 40, opacity: 0 }, 0.5);
  div('right:14px;top:14px;width:130px;text-align:center;font-weight:700;font-size:17px;color:#EFF7F1', b, 'أطفال السماوة'); div('left:14px;top:14px;width:130px;text-align:center;font-weight:700;font-size:17px;color:#EFF7F1', b, 'اليابانيين'); div('left:140px;top:56px;width:20px;text-align:center;font-weight:800;font-size:44px;color:#A3B8AB', b, '-');
  [['right:14px', 6], ['left:14px', 7]].forEach(([s, i]) => { const n = div(s + ';top:46px;width:130px;text-align:center;font-weight:800;font-size:66px;line-height:74px;color:#2EE86B', b, '0'); count(n, 0, 4, W(k, 5).s + (i - 6) * 0.2, W(k, i).s - W(k, 5).s + 0.1); tl.fromTo(n, { scale: 1 }, { scale: 1.25, duration: 0.16, yoyo: true, repeat: 1, immediateRender: false }, W(k, i).s + 0.05); cue(W(k, i).s, 'pop', 0.4); });
  plate(k, 0, 4, { y: 124, size: 25, hero: { 2: 32 } }, [2]); plate(k, 5, 7, { y: 432, size: 25, hero: { 6: 29, 7: 29 } }); cut(f, T1(k) - 0.1);
}
// ===== 13 · 26 tankers =====
{
  const k = 13, g = G(k); tg(k);
  for (let i = 0; i < 26; i++) { const c = i % 6, r = Math.floor(i / 6), last = r === 4, x = (last ? 124 : 16) + c * 55, tr = truck(x, 226 + r * 38, 50, g, 'team'); const t = W(k, 1).s - 0.1 + i * 0.045; tl.fromTo(tr.n, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: 'power3.out', immediateRender: true }, t); if (i % 3 === 0) cue(t, 'tick', 0.2); }
  const n = el('div', 'solo hero', '<span class="wi" dir="ltr">0</span>', 'left:24px;top:138px;width:110px;text-align:center;font-size:72px', g); fade(n, W(k, 1).s - 0.15, 0.2); count(n, 0, 26, W(k, 1).s - 0.1, 1.25); cue(W(k, 3).s, 'impact', 0.4);
  say(k, 0, 3, { x: 150, w: 186, y: 134, size: 25, hero: { 3: 34 } }); say(k, 4, 6, { y: 432, size: 28, hero: { 6: 34 } }); end(k, g, 'whip');
}
// ===== 14 · PAYOFF =====
{
  const k = 14; tg(k); const f = shot('trophy', k, { x: 0.5, y: 0.6, z: 1.0, shade: 0.6 }, { x: 0.5, y: 0.7, z: 1.3 }); cue(T0(k), 'riser', 0.3);
  plate(k, 0, 2, { y: 124, size: 29, hero: { 1: 36, 2: 36 } }); plate(k, 3, 8, { y: 416, size: 26, hero: { 4: 34 } }, [1, 3]); cue(W(k, 4).s, 'impact', 0.5); cut(f, T1(k) - 0.1);
}
// ===== 15 · Majid or Bassam? =====
{
  const k = 15, g = G(k); tg(k); const p = flatPic('duo', 88, 206, 184, g); enter(p, T0(k) + 0.05, { y: 50, opacity: 0 }, 0.55, 'back.out(1.3)');
  word('ماجد', 0, 438, 32, W(k, 3).s, { kash: false, hero: false, css: 'left:186px;width:130px;text-align:center;color:#5B9BFF', from: 1.4 }); word('بسام', 0, 438, 32, W(k, 6).s, { kash: false, hero: false, css: 'left:44px;width:130px;text-align:center;color:#FF6B6B', from: 1.4 });
  cue(W(k, 3).s, 'pop', 0.35); cue(W(k, 6).s, 'pop', 0.35); say(k, 0, 6, { y: 118, size: 25 }); lastOut(k, g);
}
endCard();
