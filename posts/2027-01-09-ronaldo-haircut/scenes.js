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
// Ronaldo's 2002 haircut was a decoy. Engine 6. The head is a faceless illustration (no real photo of the haircut is free to use), papers and flags are drawn.
let HN = 0;
const HEAD = (x, y, w, p, o) => { o = o || {}; const id = 'hc' + (HN++); const n = svgBox('<defs><clipPath id="' + id + '"><rect class="cr" x="0" y="0" width="200" height="130"/></clipPath><linearGradient id="' + id + 's" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C98A5E"/><stop offset="1" stop-color="#9A6240"/></linearGradient></defs><path d="M20 268Q24 226 76 214L124 214Q176 226 180 268Z" fill="#F8D12E"/><path d="M76 214Q100 240 124 214L118 208H82Z" fill="#1E8A46"/><path d="M80 172H120V214Q100 232 80 214Z" fill="#8C5738"/><ellipse cx="38" cy="116" rx="11" ry="19" fill="#A56B47"/><ellipse cx="162" cy="116" rx="11" ry="19" fill="#A56B47"/><path d="M42 96Q40 22 100 20Q160 22 158 96Q158 150 134 178Q116 196 100 196Q84 196 66 178Q42 150 42 96Z" fill="url(#' + id + 's)"/><g clip-path="url(#' + id + ')"><path class="cap" d="M41 100Q34 16 100 14Q166 16 159 100Q150 66 128 62Q100 56 72 62Q50 66 41 100Z" fill="#241811"/></g><path class="tuft" d="M58 82Q60 36 100 32Q140 36 142 82Q100 66 58 82Z" fill="#241811"/><path d="M70 104Q78 99 86 103M114 103Q122 99 130 104" stroke="#3A2415" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="79" cy="116" r="5.5" fill="#1B120B"/><circle cx="121" cy="116" r="5.5" fill="#1B120B"/><path d="M96 134Q100 139 105 134" stroke="#7A4A2D" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M80 154Q100 172 120 154Q100 160 80 154Z" fill="#fff" stroke="#5A2F1B" stroke-width="3" stroke-linejoin="round"/><path d="M62 40Q76 27 92 24" stroke="rgba(255,255,255,0.25)" stroke-width="6" fill="none" stroke-linecap="round"/>', x, y, w, w * 1.34, p, '0 0 200 268'); n.cap = n.querySelector('.cap'); n.tuft = n.querySelector('.tuft'); n.cr = n.querySelector('.cr'); if (o.shaved) n.cap.style.display = 'none'; if (o.tuft === false) n.tuft.style.display = 'none'; n.style.filter = 'drop-shadow(0 18px 28px rgba(0,0,0,0.5))'; return n; };
const newsp = (x, y, w, p, title, o) => { o = o || {}; const h = w * 1.18, n = div('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;background:#F4EFE2;border-radius:5px;box-shadow:0 14px 28px rgba(0,0,0,0.5);color:#1B1712;text-align:center', p); n.t = div('left:4%;right:4%;top:7%;font-weight:800;font-size:' + w * (o.fs || 0.2) + 'px;line-height:1.15;border-bottom:2px solid #1B1712;padding-bottom:4%;color:' + (o.c || '#B3201A'), n, title); for (let i = 0; i < 5; i++) div('left:' + (i % 2 ? 53 : 7) + '%;width:40%;height:3%;top:' + (48 + Math.floor(i / 2) * 9) + '%;background:#C7BEAA', n); return n; };
const YB = '#F8D12E';
// ===== 0 · HOOK =====
{
  const k = 0, g = G(k); tg(k, 0.0); const gl = div('left:10px;top:150px;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,rgba(248,209,46,0.42),rgba(0,0,0,0) 68%)', g); const h = HEAD(96, 212, 168, g, { shaved: 1 }); tl.fromTo(h, { scale: 0.8, y: 40 }, { scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)', immediateRender: true }, 0); cue(0.1, 'whoosh', 0.4);
  const sv = marks(g); path(sv, 'M236 264A56 37 0 1 1 235.9 263', W(k, 1).s, 0.55, { color: '#2EE86B', width: 6 }); cue(W(k, 1).s + 0.1, 'pop', 0.45); tl.to(h.tuft, { scale: 1.12, transformOrigin: '50% 60%', duration: 0.25, yoyo: true, repeat: 3 }, W(k, 4).s);
  say(k, 0, 4, { y: 108, size: 26, hero: { 1: 31, 2: 31 } }); say(k, 5, 8, { y: 460, size: 30, hero: { 8: 44 } }); cue(W(k, 8).s, 'impact', 0.55); end(k, g, 'whip');
}
// ===== 1 · 2002: can he even play? =====
{
  const k = 1; tg(k); const f = shot('young', k, { x: 0.5, y: 0.35, z: 1.0, shade: 0.45 }, { z: 1.18 }); plate(k, 0, 2, { y: 118, size: 27, hero: { 1: 34, 2: 34 } }); plate(k, 3, 7, { y: 440, size: 25, hero: { 5: 30, 7: 34 } }, [1]); cue(W(k, 7).s, 'impact', 0.45); cut(f, T1(k) - 0.1);
}
// ===== 2 · The knee, ten league games =====
{
  const k = 2, g = G(k); tg(k); const l = svgBox('<path d="M34 0H96L92 92Q104 118 94 146L84 206H44L38 146Q24 118 34 92Z" fill="#A56B47"/><path d="M30 78H98L100 146H30Z" fill="#F1F4F6"/><path d="M30 90L98 104M32 112L99 126M31 134L99 144" stroke="#C6CED3" stroke-width="4"/><path d="M42 160H88L84 206H44Z" fill="#fff"/>', 212, 210, 126, 200, g, '0 0 126 206'); enter(l, T0(k) + 0.05, { x: 80, opacity: 0 }, 0.5); const pn = div('left:222px;top:274px;width:92px;height:92px;border-radius:50%;border:5px solid ' + RED + ';box-sizing:border-box', g); tl.fromTo(pn, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, immediateRender: true }, W(k, 1).s); tl.to(pn, { scale: 1.2, opacity: 0.4, duration: 0.35, yoyo: true, repeat: 7 }, W(k, 1).s + 0.3); cue(W(k, 2).s, 'impact', 0.45);
  const n = div('left:24px;width:176px;top:216px;text-align:center;direction:ltr;font-weight:800;font-size:104px;line-height:110px;color:' + YEL, g, '0'); fade(n, W(k, 4).s - 0.1); count(n, 0, 10, W(k, 4).s, 0.9); for (let i = 0; i < 10; i++) { const b = div('left:' + (30 + (i % 5) * 34) + 'px;top:' + (340 + Math.floor(i / 5) * 34) + 'px;width:28px;height:28px;font-size:25px;line-height:28px;text-align:center', g, '⚽'); enter(b, W(k, 4).s + i * 0.09, { scale: 0, opacity: 0 }, 0.25, 'back.out(1.8)'); } cue(W(k, 5).s, 'pop', 0.45);
  say(k, 0, 2, { y: 122, size: 31, hero: { 1: 38, 2: 38 } }); say(k, 3, 8, { y: 440, size: 27, hero: { 5: 34, 6: 34 } }); end(k, g, 'flash', RED);
}
// ===== 3 · The press only talks about the injury =====
{
  const k = 3, g = G(k); tg(k); [['الإصابة؟', 202, 212, 6], ['يلعب لو لا؟', 28, 214, -7], ['رجله توجعه!', 114, 274, 2]].forEach(([s, x, y, r], i) => { const p = newsp(x, y, 130, g, s, { fs: 0.17 }), t = i ? W(k, 3 + i * 2 - 1).s : T0(k) + 0.1; tl.fromTo(p, { y: 260, rotation: r * 6, opacity: 0 }, { y: 0, rotation: r, opacity: 1, duration: 0.45, ease: 'back.out(1.2)', immediateRender: true }, t); cue(t + 0.1, 'whoosh-soft', 0.35); });
  say(k, 0, 4, { y: 106, size: 25, hero: { 3: 29, 4: 29 } }); say(k, 5, 9, { y: 452, size: 27, hero: { 5: 33, 9: 36 } }); cue(W(k, 9).s, 'impact', 0.45); end(k, g, 'whip');
}
// ===== 4 · He takes the clipper =====
{
  const k = 4, g = G(k); tg(k); const h = HEAD(94, 214, 154, g); enter(h, T0(k) + 0.02, { y: 40, opacity: 0 }, 0.45); const c = svgBox('<rect x="18" y="26" width="46" height="112" rx="16" fill="#23282B"/><rect x="24" y="34" width="34" height="42" rx="8" fill="#3A4449"/><circle cx="41" cy="98" r="7" fill="#2EE86B"/><path d="M14 26H68V12H14Z" fill="#C9D3D8"/><path d="M16 12V2M24 12V2M32 12V2M40 12V2M48 12V2M56 12V2M66 12V2" stroke="#C9D3D8" stroke-width="4"/>', 0, 0, 62, 106, g, '0 0 82 140'); const t = W(k, 2).s - 0.1, D = Math.max(0.8, W(k, 4).e - W(k, 2).s);
  tl.set(c, { rotation: 160 }, 0); tl.fromTo(c, { x: 320, y: 230, opacity: 0 }, { x: 250, y: 212, opacity: 1, duration: 0.4, immediateRender: true }, W(k, 1).s - 0.1); tl.to(c, { x: 60, duration: D, ease: 'power1.inOut' }, t); tl.to(c, { y: 196, duration: D / 2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, t); tl.fromTo(h.cr, { attr: { width: 200 } }, { attr: { width: 0 }, duration: D * 0.86, ease: 'power1.inOut', immediateRender: false }, t + D * 0.08); cue(t, 'riser', 0.25); tl.to(c, { x: -90, opacity: 0, duration: 0.35 }, t + D);
  const sv = marks(g); path(sv, 'M222 262A51 34 0 1 1 221.9 261', W(k, 6).s, 0.45, { color: YEL, width: 6 }); cue(W(k, 6).s, 'impact', 0.5);
  say(k, 0, 1, { y: 116, size: 30, hero: { 1: 38 } }); say(k, 2, 6, { y: 446, size: 28, hero: { 3: 33, 4: 33, 6: 40 } }); end(k, g, 'flash');
}
// ===== 5 · He walks into training =====
{
  const k = 5; tg(k); const f = shot('stadium', k, { x: 0.5, y: 0.6, z: 1.0, shade: 0.55 }, { z: 1.2 }); const g = GT(k), h = HEAD(112, 216, 132, g, { shaved: 1 }); enter(h, T0(k) + 0.1, { y: 260 }, 0.7, 'back.out(1.1)'); ['😳', '😱', '🤨', '😂'].forEach((e, i) => { const q = div('left:' + [26, 276, 44, 262][i] + 'px;top:' + [226, 238, 330, 336][i] + 'px;font-size:44px;line-height:54px;width:58px;text-align:center', g, e); enter(q, W(k, 2).s + i * 0.14, { scale: 0, opacity: 0 }, 0.4, 'back.out(2)'); cue(W(k, 2).s + i * 0.14, 'pop', 0.3); });
  plate(k, 0, 1, { y: 118, size: 30, hero: { 1: 38 } }); plate(k, 2, 5, { y: 440, size: 28, hero: { 3: 36 } }, [1]); fadeOut(g, T1(k) - 0.3, 0.25); cut(f, T1(k) - 0.1);
}
// ===== 6 · Every headline flips to the hair =====
{
  const k = 6, g = G(k); tg(k); const P = [['الإصابة؟', 'الشعر؟!', 202, 212, 6], ['يلعب لو لا؟', 'منو حلقله؟', 28, 214, -7], ['رجله توجعه!', 'أغرب حلاقة!', 114, 274, 2]].map(([a, b, x, y, r], i) => { const p = newsp(x, y, 130, g, a, { fs: 0.17 }); tl.set(p, { rotation: r }, 0); const t = W(k, 5).s - 0.15 + i * 0.22, s = { v: 0 }; tl.to(p, { scaleX: 0, duration: 0.14, ease: 'power2.in' }, t); tl.to(s, { v: 1, duration: 0.02, onUpdate: () => { p.t.textContent = s.v > 0.5 ? b : a; p.t.style.color = s.v > 0.5 ? '#0E7A38' : '#B3201A'; } }, t + 0.13); tl.to(p, { scaleX: 1, duration: 0.22, ease: 'back.out(1.6)' }, t + 0.16); cue(t + 0.14, 'pop', 0.4); return p; });
  say(k, 0, 4, { y: 106, size: 25, hero: { 4: 30 } }); say(k, 5, 8, { y: 452, size: 29, hero: { 8: 42 } }); cue(W(k, 8).s, 'impact', 0.5); end(k, g, 'flash');
}
// ===== 7 · He relaxed and focused =====
{
  const k = 7; tg(k); const f = shot('ball', k, { x: 0.5, y: 0.5, z: 1.35, shade: 0.45 }, { z: 1.05 }); plate(k, 0, 1, { y: 118, size: 31, hero: { 1: 42 } }); plate(k, 2, 4, { y: 440, size: 31, hero: { 2: 40, 4: 40 } }); cue(W(k, 2).s, 'shimmer', 0.4); cut(f, T1(k) - 0.1);
}
// ===== 8 · One vs Turkey, two vs Germany =====
{
  const k = 8, g = G(k); tg(k); const fl = (x, s) => { const n = div('left:' + x + 'px;top:214px;width:140px;height:94px;border-radius:12px;overflow:hidden;box-shadow:0 14px 28px rgba(0,0,0,0.5)', g, '<svg width="140" height="94" viewBox="0 0 150 100" preserveAspectRatio="none">' + s + '</svg>'); return n; };
  const a = fl(196, '<rect width="150" height="100" fill="#E30A17"/><circle cx="56" cy="50" r="25" fill="#fff"/><circle cx="62.5" cy="50" r="20" fill="#E30A17"/><path d="M80 50L103.6 57.7L89 37.6V62.4L103.6 42.3Z" fill="#fff"/>'), b = fl(24, '<rect width="150" height="34" fill="#111"/><rect y="33.3" width="150" height="34" fill="#D00"/><rect y="66.6" width="150" height="34" fill="#FFCE00"/>'); enter(a, T0(k) + 0.05, { x: 70, opacity: 0 }, 0.45); enter(b, W(k, 5).s - 0.12, { x: -70, opacity: 0 }, 0.45);
  const goal = (x, t) => { const q = div('left:' + x + 'px;top:332px;width:60px;height:60px;font-size:52px;line-height:60px;text-align:center', g, '⚽'); tl.fromTo(q, { x: 60, y: 160, rotation: 0, opacity: 0 }, { x: 0, y: 0, rotation: 500, opacity: 1, duration: 0.45, ease: 'power3.out', immediateRender: true }, t); cue(t + 0.3, 'impact', 0.5); }; goal(236, W(k, 0).s + 0.1); goal(30, W(k, 5).s + 0.1); goal(98, W(k, 5).s + 0.45);
  say(k, 0, 4, { y: 114, size: 27, hero: { 0: 34, 2: 34 } }); say(k, 5, 8, { y: 446, size: 28, hero: { 5: 37, 7: 34 } }); cue(W(k, 8).s, 'applause', 0.35); end(k, g, 'whip');
}
// ===== 9 · Champions, top scorer: 8 =====
{
  const k = 9, g = G(k); tg(k); const c = pic('cup', 186, 204, 152, g), f = pic('flagbr', 24, 212, 144, g); enter(c, T0(k) + 0.05, { y: 70, opacity: 0 }, 0.5); enter(f, T0(k) + 0.2, { x: -70, opacity: 0 }, 0.5); cue(T0(k) + 0.2, 'applause', 0.35); const n = div('left:24px;width:144px;top:318px;text-align:center;direction:ltr;font-weight:800;font-size:86px;line-height:88px;color:' + YEL, g, '0'); fade(n, W(k, 4).s); count(n, 0, 8, W(k, 4).s, 0.9); cue(W(k, 6).s, 'impact', 0.5);
  say(k, 0, 2, { y: 122, size: 29, hero: { 0: 36, 1: 33 } }); say(k, 3, 7, { y: 440, size: 27, hero: { 4: 33, 6: 35 } }); end(k, g, 'flash', YB);
}
// ===== 10 · Kids everywhere copied it =====
{
  const k = 10, g = G(k); tg(k); for (let i = 0; i < 6; i++) { const h = HEAD(26 + (i % 3) * 106, 206 + Math.floor(i / 3) * 106, 96, g, { shaved: 1 }); h.style.height = '128px'; const wrap = h; enter(wrap, T0(k) + 0.1 + i * 0.12, { scale: 0, opacity: 0 }, 0.4, 'back.out(1.7)'); tl.to(wrap, { y: -8, duration: 0.2, yoyo: true, repeat: 5, ease: 'sine.inOut' }, W(k, 4).s + i * 0.05); cue(T0(k) + 0.15 + i * 0.12, 'pop', 0.28); if (i < 3) wrap.style.clipPath = 'inset(0 0 24px 0)'; }
  say(k, 0, 3, { y: 118, size: 28, hero: { 1: 36 } }); say(k, 4, 5, { y: 456, size: 33, hero: { 5: 42 } }); cue(W(k, 5).s, 'impact', 0.45); end(k, g, 'whip');
}
// ===== 11 · Years later: sorry, mothers =====
{
  const k = 11; tg(k); const f = shot('now', k, { x: 0.5, y: 0.32, z: 1.0, shade: 0.4 }, { z: 1.15 }); const g = GT(k), q = div('left:14px;top:458px;width:72px;font-size:58px;line-height:72px;text-align:center', g, '🙏'); enter(q, W(k, 2).s - 0.05, { scale: 0, opacity: 0 }, 0.45, 'back.out(1.9)'); cue(W(k, 2).s, 'pop', 0.45); plate(k, 0, 1, { y: 118, size: 30, hero: { 1: 38 } }); plate(k, 2, 5, { y: 440, size: 29, hero: { 2: 38, 5: 38 } }, [1]); fadeOut(g, T1(k) - 0.3, 0.25); cut(f, T1(k) - 0.1);
}
// ===== 12 · PAYOFF: the spotlight goes where you point it =====
{
  const k = 12, g = G(k); tg(k); cue(T0(k), 'riser', 0.3); const st = div('left:30px;top:200px;width:300px;height:224px;border-radius:18px;overflow:hidden;background:#0A2417', g); enter(st, T0(k) + 0.02, { scale: 0.9, opacity: 0 }, 0.4); const h = HEAD(102, 6, 96, st, { shaved: 1 }); h.style.filter = 'none'; svgBox('<path d="M4 0H92V26H54L52 42V90H8L10 42Z" fill="#1F4FA8"/><path d="M14 40H46V90H14Z" fill="#A56B47"/><path d="M12 52H48V78H12Z" fill="#fff"/>', 108, 132, 84, 92, st, '0 0 96 92');
  const m = div('inset:0', st), s = { x: 137, y: 192 }; const draw = () => { m.style.background = 'radial-gradient(circle 52px at ' + s.x + 'px ' + s.y + 'px,rgba(255,240,170,0.12) 0 44px,rgba(2,8,5,0.86) 54px)'; }; draw(); tl.to(s, { x: 137 + 5, duration: 0.3, yoyo: true, repeat: 3, onUpdate: draw }, T0(k) + 0.5); tl.to(s, { x: 150, y: 44, duration: 0.6, ease: 'power3.inOut', onUpdate: draw }, W(k, 6).s - 0.15); cue(W(k, 6).s, 'whoosh', 0.5); cue(W(k, 8).s, 'impact', 0.5);
  say(k, 0, 5, { y: 112, size: 25, hero: { 4: 29, 5: 29 } }); say(k, 6, 9, { y: 448, size: 30, hero: { 8: 42 } }); end(k, g, 'flash');
}
// ===== 13 · R9 or CR7? =====
{
  const k = 13, g = G(k); tg(k); const a = pic('young', 192, 204, 144, g, { h: 200 }), b = pic('cr', 24, 204, 144, g, { h: 200, pos: '50% 12%' }); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5); [[a, 1], [b, 4]].forEach(([n, i]) => { tl.fromTo(n, { filter: 'brightness(1)' }, { filter: 'brightness(1.25)', duration: 0.25, yoyo: true, repeat: 1, immediateRender: false }, W(k, i).s); cue(W(k, i).s, 'pop', 0.35); });
  word('البرازيلي', 0, 430, 28, W(k, 2).s, { kash: false, hero: false, css: 'left:192px;width:144px;text-align:center;color:' + YB, from: 1.2 }); word('كريستيانو', 0, 430, 28, W(k, 4).s, { kash: false, hero: false, css: 'left:24px;width:144px;text-align:center;color:#FF7A7A', from: 1.2 }); say(k, 0, 4, { y: 110, size: 25 }); lastOut(k, g);
}
endCard();
