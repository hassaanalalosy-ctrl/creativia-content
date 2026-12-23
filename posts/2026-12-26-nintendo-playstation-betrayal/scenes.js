// The Nintendo PlayStation: Sony made the SNES CD add-on "Play Station"; Nintendo dumped Sony for Philips a day after CES 1991;
// Sony went alone and PlayStation beat everyone. Engine 6, 23 Dec 2026.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = 16;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const RED = '#FF5A5A', PSB = '#2F7BEA', NRED = '#E60012';
const year = (text, y, t, size, o) => word(text, 0, y, size || 58, t, Object.assign({ ltr: true, kash: false, css: 'left:0;right:0;text-align:center' }, o || {}));
const svgBox = (inner, x, y, w, h, parent, vb) => el('div', '', '<svg width="' + w + '" height="' + h + '" viewBox="' + (vb || ('0 0 ' + w + ' ' + h)) + '" style="overflow:visible">' + inner + '</svg>', 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent);
const end = (k, g, how, color) => { tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); if (how === 'flash') flash(T1(k) - 0.1, color); else whip(T1(k) - 0.1); };
const cut = (f, t) => { fadeOut(f.L, t, 0.3); whip(t); };
const plate = (k, a, b, o, br) => { const d = say(k, a, b, Object.assign({ bg: true }, o)); d.style.whiteSpace = 'nowrap'; const w = [...d.children]; (br || []).forEach(i => w[i] && w[i].after(document.createElement('br'))); return d; };
const marks = g => { const v = svgLayer(g); v.parentElement.style.zIndex = 5; v.parentElement.style.transform = 'translateZ(1px)'; return v; };
const white = (p, pad) => { p.style.background = '#F4F7FA'; const i = p.querySelector('img'); i.style.padding = pad || '10px 14px'; i.style.boxSizing = 'border-box'; return p; };
// a compact disc (viewBox 100x100)
const DISC = '<defs><radialGradient id="dg" cx="35%" cy="30%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.45" stop-color="#C9D6E3"/><stop offset="0.7" stop-color="#B8F0FF"/><stop offset="1" stop-color="#D8C4FF"/></radialGradient></defs><circle cx="50" cy="50" r="48" fill="url(#dg)" stroke="#8FA3B5" stroke-width="1.5"/><circle cx="50" cy="50" r="16" fill="#0B1410" stroke="#8FA3B5" stroke-width="1.5"/><circle cx="50" cy="50" r="6" fill="#0B1410"/><path d="M50 8 A42 42 0 0 1 88 34" stroke="rgba(255,255,255,0.8)" stroke-width="4" fill="none" stroke-linecap="round"/>';
// a chip (viewBox 120x80)
const CHIP = (() => { let s = '<rect x="14" y="10" width="92" height="60" rx="6" fill="#1C2326" stroke="#9BFFC2" stroke-width="2"/>'; for (let i = 0; i < 8; i++) { const x = 22 + i * 10.5; s += '<rect x="' + x + '" y="0" width="5" height="10" fill="#C9D6E3"/><rect x="' + x + '" y="70" width="5" height="10" fill="#C9D6E3"/>'; } return s + '<text x="60" y="47" text-anchor="middle" font-family="Rubik" font-weight="800" font-size="19" fill="#9BFFC2">SPC700</text>'; })();
// a contract page (viewBox 120x150)
const DOC = '<rect x="1" y="1" width="118" height="148" rx="6" fill="#F4F7FA"/><rect x="16" y="20" width="88" height="8" rx="3" fill="#23282B"/>' + [44, 58, 72, 86, 100].map(y => '<rect x="16" y="' + y + '" width="' + (y === 100 ? 54 : 88) + '" height="5" rx="2" fill="#B9C4CC"/>').join('') + '<path d="M18 132 C30 118 40 140 52 126 S70 132 80 124" stroke="#2F7BEA" stroke-width="3" fill="none" stroke-linecap="round"/>';
// newspaper (viewBox 150x110)
const NEWS = '<rect x="1" y="1" width="148" height="108" rx="4" fill="#ECE6D6"/><rect x="10" y="10" width="130" height="16" fill="#23282B"/><rect x="10" y="34" width="62" height="66" fill="#C9C0AA"/>' + [36, 48, 60, 72, 84, 96].map(y => '<rect x="80" y="' + y + '" width="60" height="5" rx="2" fill="#9C9480"/>').join('');

// ===== 0 · HOOK — the prototype: zoom on SONY, then on the Nintendo cartridge =====
{
  const k = 0; tg(k, 0.0);
  const f = full('proto', 0, T1(k) + 0.3, { x: 0.13, y: 0.55, z: 2.4, cx: 180, cy: 300, shade: 0.35 });
  camTo(f, 0, { z: 2.6 }, W(k, 5).s, 'power1.out');
  camTo(f, W(k, 5).s - 0.1, { x: 0.6, y: 0.14, z: 2.4 }, 0.8, 'power3.inOut'); cue(W(k, 6).s, 'whoosh-soft', 0.35);
  camTo(f, W(k, 9).s + 0.2, { x: 0.5, y: 0.45, z: 1.05, shade: 0.55 }, T1(k) - W(k, 9).s, 'power2.inOut');
  plate(k, 0, 2, { y: 124, size: 32, hero: { 2: 40 } });
  plate(k, 3, 5, { y: 432, size: 27, hero: { 5: 36 }, out: W(k, 6).s - 0.34 });
  plate(k, 6, 9, { y: 432, size: 27, hero: { 9: 36 } });
  cue(W(k, 9).s, 'impact', 0.45);
  cut(f, T1(k) - 0.1);
}
// ===== 1 · 1988: Nintendo + Sony = partners =====
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const n = year('1988', 140, T0(k) + 0.1, 64); count(n, 1980, 1988, T0(k) + 0.2, 1.1);
  const a = white(pic('nlogo', 196, 250, 140, g, { fit: 'contain', h: 60 })); enter(a, W(k, 5).s - 0.1, { x: 70, opacity: 0 }, 0.5); cue(W(k, 5).s, 'pop', 0.35);
  const b = white(pic('sonylogo', 24, 250, 140, g, { fit: 'contain', h: 60 })); enter(b, W(k, 6).s - 0.1, { x: -70, opacity: 0 }, 0.5); cue(W(k, 6).s, 'pop', 0.35);
  const pl = el('div', 'solo hero', '<span class="wi" dir="ltr">+</span>', 'left:0;right:0;text-align:center;top:252px;font-size:40px', g);
  enter(pl, W(k, 8).s - 0.1, { scale: 2.2, opacity: 0 }, 0.4, 'back.out(1.8)'); cue(W(k, 8).s, 'impact', 0.35);
  tl.to(a, { x: -8, duration: 0.5, ease: 'power2.out' }, W(k, 8).s); tl.to(b, { x: 8, duration: 0.5, ease: 'power2.out' }, W(k, 8).s);
  say(k, 0, 4, { y: 432, size: 23, out: W(k, 5).s - 0.3 });
  say(k, 5, 8, { y: 432, size: 27, hero: { 8: 34 } });
  end(k, g, 'whip');
}
// ===== 2 · Sony made the SNES sound chip =====
{
  const k = 2, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const p = pic('snes', 150, 214, 190, g, { flat: true }); enter(p, W(k, 5).s - 0.2, { x: 80, opacity: 0, rotation: 4 }, 0.6);
  const c = svgBox(CHIP, 24, 250, 120, 80, g, '0 0 120 80'); enter(c, W(k, 3).s - 0.1, { scale: 0.4, opacity: 0, rotation: -12 }, 0.55, 'back.out(1.6)'); cue(W(k, 3).s, 'pop', 0.4);
  tl.to(c, { x: 150, y: 20, scale: 0.6, duration: 0.6, ease: 'power3.inOut' }, W(k, 6).s);
  [0, 1, 2].forEach(i => { const w = svgBox('<path d="M0 10 Q8 0 16 10 T32 10" stroke="#9BFFC2" stroke-width="2.5" fill="none"/>', 60 + i * 10, 218 - i * 12, 32, 20, g); tl.fromTo(w, { opacity: 0, y: 10 }, { opacity: 0.9, y: -6, duration: 0.5, repeat: 2, yoyo: true, ease: 'sine.inOut', immediateRender: true }, W(k, 4).s + i * 0.15); });
  say(k, 0, 4, { y: 124, size: 27, hero: { 3: 33, 4: 33 } });
  say(k, 5, 7, { y: 432, size: 26 });
  end(k, g, 'flash');
}
// ===== 3 · The deal: a CD drive for the SNES called "Play Station" =====
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const p = pic('snes', 150, 236, 190, g, { flat: true }); enter(p, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const d = svgBox(DISC, 40, 236, 110, 110, g, '0 0 100 100'); enter(d, W(k, 3).s - 0.15, { x: -120, opacity: 0, rotation: -180 }, 0.7); cue(W(k, 3).s, 'whoosh-soft', 0.35);
  tl.to(d, { rotation: 360, duration: 3, ease: 'none' }, W(k, 3).s + 0.55);
  tl.to(d, { x: 140, scale: 0.55, opacity: 0, duration: 0.5, ease: 'power3.in' }, W(k, 6).s - 0.5);
  const nm = el('div', 'solo hero', '<span class="wi" dir="ltr">Play Station</span>', 'left:0;right:0;text-align:center;top:360px;font-size:36px', g);
  enter(nm, W(k, 7).s - 0.08, { x: 60, opacity: 0, filter: 'blur(10px)' }, 0.5); cue(W(k, 7).s, 'pop', 0.4);
  say(k, 0, 5, { y: 124, size: 24, hero: { 4: 30 } });
  end(k, g, 'whip');
}
// ===== 4 · The contract: Sony controls the disc profits =====
{
  const k = 4, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const doc = svgBox(DOC, 216, 210, 110, 138, g, '0 0 120 150'); enter(doc, T0(k) + 0.05, { y: 50, opacity: 0, rotation: 6 }, 0.55, 'back.out(1.3)'); cue(T0(k) + 0.2, 'pop', 0.3);
  const s = white(pic('sonylogo', 24, 252, 130, g, { fit: 'contain', h: 48 })); enter(s, W(k, 3).s - 0.1, { x: -60, opacity: 0 }, 0.5); cue(W(k, 3).s, 'pop', 0.35);
  path(sv, 'M206 280 L170 280', W(k, 4).s, 0.35, { width: 4, color: MINT });
  const coins = ['$', '$', '$'].map((c, i) => { const n = el('div', 'solo hero', '<span class="wi" dir="ltr">$</span>', 'left:' + (40 + i * 40) + 'px;top:320px;font-size:30px', g); const t = W(k, 5).s + i * 0.15; enter(n, t, { y: -40, opacity: 0 }, 0.45, 'back.out(1.8)'); cue(t, 'tick', 0.3); return n; });
  say(k, 0, 2, { y: 124, size: 30, hero: { 1: 36 } });
  say(k, 3, 7, { y: 432, size: 25, hero: { 5: 30 } });
  end(k, g, 'flash');
}
// ===== 5 · Nintendo's boss secretly talks to Philips =====
{
  const k = 5, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const a = white(pic('nlogo', 196, 236, 140, g, { fit: 'contain', h: 60 })); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const b = white(pic('philipslogo', 24, 236, 140, g, { fit: 'contain', h: 60 })); enter(b, W(k, 9).s - 0.12, { x: -60, opacity: 0, filter: 'blur(10px)' }, 0.55); cue(W(k, 9).s, 'pop', 0.4);
  path(sv, 'M190 266 L170 266', W(k, 6).s, 0.4, { width: 3, color: MINT, dash: '4 4' });
  const sh = el('div', 'solo', '<span class="wi">🤫</span>', 'left:0;right:0;text-align:center;top:316px;font-size:40px', g); enter(sh, W(k, 7).s - 0.1, { scale: 0.3, opacity: 0 }, 0.45, 'back.out(2)'); cue(W(k, 7).s, 'pop', 0.3);
  say(k, 0, 4, { y: 124, size: 27, hero: { 3: 32 } });
  say(k, 5, 9, { y: 432, size: 25, hero: { 7: 31 } });
  end(k, g, 'whip');
}
// ===== 6 · CES 1991: Sony proudly unveils the Play Station (the real prototype, full screen) =====
{
  const k = 6; tg(k);
  const f = full('protow', T0(k) - 0.25, T1(k) + 0.3, { x: 0.55, y: 0.55, z: 1.0, cx: 180, cy: 300, shade: 0.6 });
  iris(f, T0(k) - 0.25, 180, 300, 0.75);
  camTo(f, W(k, 8).s - 0.2, { x: 0.52, y: 0.6, z: 1.6, shade: 0.4 }, T1(k) - W(k, 8).s + 0.2, 'power2.inOut');
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX);
  year('1991', 200, T0(k) + 0.05, 56, { parent: H, out: W(k, 5).s - 0.3 });
  plate(k, 0, 4, { y: 124, size: 24 });
  plate(k, 5, 7, { y: 432, size: 25, out: W(k, 8).s - 0.34 });
  plate(k, 8, 12, { y: 432, size: 26, hero: { 12: 34 } });
  cue(W(k, 12).s, 'applause', 0.3);
  cut(f, T1(k) - 0.1);
}
// ===== 7 · Next day: Nintendo — our new partner is Philips (Sony crossed out) =====
{
  const k = 7, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const s = white(pic('sonylogo', 110, 210, 140, g, { fit: 'contain', h: 52 })); enter(s, T0(k) + 0.05, { y: 30, opacity: 0 }, 0.45);
  const n = white(pic('nlogo', 196, 290, 140, g, { fit: 'contain', h: 58 })); enter(n, W(k, 3).s - 0.1, { x: 60, opacity: 0 }, 0.5); cue(W(k, 3).s, 'pop', 0.3);
  const p = white(pic('philipslogo', 24, 290, 140, g, { fit: 'contain', h: 58 })); enter(p, W(k, 7).s - 0.12, { x: -60, opacity: 0, scale: 1.3 }, 0.5, 'back.out(1.6)');
  path(sv, 'M104 206 L256 266', W(k, 7).s - 0.05, 0.3, { width: 6, color: RED }); cue(W(k, 7).s, 'impact', 0.5);
  tl.to(s, { opacity: 0.4, duration: 0.3 }, W(k, 7).s + 0.2);
  say(k, 0, 2, { y: 124, size: 30, hero: { 2: 36 } });
  say(k, 3, 7, { y: 432, size: 25, hero: { 7: 32 } });
  end(k, g, 'flash', RED);
}
// ===== 8 · The press: the biggest betrayal in games history =====
{
  const k = 8, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  setBG(T0(k) - 0.2, 1, 0.45); setBG(T1(k) - 0.2, 0, 0.3);
  [[30, 214, -8], [196, 226, 7], [112, 290, -2]].forEach(([x, y, r], i) => { const n = svgBox(NEWS, x, y, 134, 98, g, '0 0 150 110'); const t = T0(k) + 0.1 + i * 0.18; tl.fromTo(n, { y: -120, opacity: 0, rotation: r * 3 }, { y: 0, opacity: 1, rotation: r, duration: 0.5, ease: 'back.out(1.3)', immediateRender: true }, t); cue(t + 0.3, 'tick', 0.3); });
  say(k, 0, 1, { y: 124, size: 28, dark: true });
  say(k, 2, 5, { y: 432, size: 26, dark: true, hero: { 2: 34, 3: 40 } });
  cue(W(k, 3).s, 'impact', 0.5);
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, RED);
}
// ===== 9 · Sony, furious, goes alone =====
{
  const k = 9, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const s = white(pic('sonylogo', 70, 236, 220, g, { fit: 'contain', h: 76 }), '14px 22px'); enter(s, T0(k) + 0.05, { scale: 0.6, opacity: 0 }, 0.5);
  tl.to(s, { x: 5, duration: 0.05, yoyo: true, repeat: 7 }, W(k, 1).s); cue(W(k, 1).s, 'impact', 0.4);
  tl.to(s, { y: -40, scale: 0.7, duration: 0.5, ease: 'power3.inOut' }, W(k, 3).s);
  const ps = white(pic('pslogo', 130, 300, 100, g, { fit: 'contain', h: 78 })); enter(ps, W(k, 4).s - 0.1, { scale: 0.2, opacity: 0, rotation: -20 }, 0.6, 'back.out(1.7)'); cue(W(k, 4).s, 'pop', 0.4);
  say(k, 0, 1, { y: 124, size: 32, hero: { 1: 40 } });
  say(k, 2, 5, { y: 432, size: 27, hero: { 5: 34 } });
  end(k, g, 'whip');
}
// ===== 10 · 1994: PlayStation — without Nintendo =====
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const n = year('1994', 200, W(k, 1).s - 0.05, 50, { out: W(k, 5).s - 0.2 });
  const p = pic('ps1', 30, 250, 300, g, { flat: true }); enter(p, W(k, 5).s - 0.15, { x: 80, opacity: 0, rotation: 3 }, 0.6); cue(W(k, 5).s, 'pop', 0.4); sweep(p, W(k, 6).s);
  const nl = white(pic('nlogo', 250, 388, 80, g, { fit: 'contain', h: 30 }), '4px 8px'); enter(nl, W(k, 7).s - 0.1, { y: 20, opacity: 0 }, 0.4);
  path(sv, 'M246 384 L334 422 M334 384 L246 422', W(k, 8).s - 0.05, 0.3, { width: 5, color: RED }); cue(W(k, 8).s, 'impact', 0.4);
  say(k, 0, 4, { y: 124, size: 24, out: W(k, 5).s - 0.3 });
  say(k, 5, 8, { y: 124, size: 27, hero: { 6: 34 } });
  end(k, g, 'flash');
}
// ===== 11 · First home console to sell 100 million =====
{
  const k = 11, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const p = pic('ps1', 90, 316, 180, g, { flat: true }); enter(p, T0(k) + 0.05, { y: 40, opacity: 0 }, 0.5);
  const num = el('div', 'solo hero', '<span class="wi" dir="ltr">0</span>', 'left:0;right:0;text-align:center;top:206px;font-size:72px', g);
  enter(num, W(k, 6).s - 0.1, { scale: 1.6, opacity: 0, filter: 'blur(10px)' }, 0.4); count(num, 0, 100, W(k, 6).s, 1.3, v => Math.round(v) + 'M+'); cue(W(k, 8).s, 'impact', 0.45);
  say(k, 0, 5, { y: 124, size: 24, hero: { 1: 30 } });
  say(k, 6, 9, { y: 432, size: 28, hero: { 8: 36, 9: 36 } });
  end(k, g, 'whip');
}
// ===== 12 · Philips? The CD-i flopped, its Nintendo games were bad =====
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const c = pic('cdi', 150, 214, 190, g, { flat: true }); enter(c, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  path(sv, 'M170 220 L330 310 M330 220 L170 310', W(k, 2).s - 0.05, 0.3, { width: 6, color: RED }); cue(W(k, 2).s, 'impact', 0.45);
  const l = pic('link', 24, 236, 120, g); enter(l, W(k, 3).s - 0.1, { x: -60, opacity: 0, rotation: -6 }, 0.5); cue(W(k, 3).s, 'pop', 0.3);
  tl.to(l, { rotation: -4, duration: 1.2, ease: 'sine.inOut' }, W(k, 4).s);
  tag('👎', 0, 340, W(k, 8).s - 0.05, g, { css: 'left:68px;font-size:22px' });
  say(k, 0, 2, { y: 124, size: 28, hero: { 2: 36 } });
  say(k, 3, 8, { y: 432, size: 24, hero: { 8: 31 } });
  end(k, g, 'flash');
}
// ===== 13 · One copy survived — found in an attic in 2015 (the prototype, full screen) =====
{
  const k = 13; tg(k);
  const f = full('proto', T0(k) - 0.25, T1(k) + 0.3, { x: 0.45, y: 0.5, z: 1.0, cx: 180, cy: 300, shade: 0.6 });
  iris(f, T0(k) - 0.25, 180, 300, 0.75);
  camTo(f, T0(k), { x: 0.42, y: 0.55, z: 1.5, shade: 0.45 }, T1(k) - T0(k), 'power1.inOut');
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX);
  year('2015', 250, W(k, 9).s - 0.05, 56, { parent: H });
  plate(k, 0, 5, { y: 124, size: 24, hero: { 5: 30 } }, [2]);
  plate(k, 6, 8, { y: 432, size: 27, out: W(k, 9).s - 0.34 });
  plate(k, 9, 11, { y: 432, size: 26 });
  cut(f, T1(k) - 0.1);
}
// ===== 14 · Sold at auction for $360,000 =====
{
  const k = 14, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const p = pic('protoback', 60, 300, 240, g); enter(p, T0(k) + 0.05, { y: 50, opacity: 0, rotation: -3 }, 0.55, 'back.out(1.3)'); sweep(p, W(k, 1).s);
  const num = el('div', 'solo hero', '<span class="wi" dir="ltr">$0</span>', 'left:0;right:0;text-align:center;top:212px;font-size:56px', g);
  enter(num, W(k, 2).s - 0.1, { scale: 1.5, opacity: 0 }, 0.4); count(num, 0, 360000, W(k, 2).s, 1.5, v => '$' + Math.round(v).toLocaleString('en-US')); cue(W(k, 5).s, 'impact', 0.5);
  say(k, 0, 1, { y: 124, size: 30 });
  end(k, g, 'whip');
}
// ===== 15 · PAYOFF — one betrayal made Nintendo its own biggest rival =====
{
  const k = 15; tg(k);
  const f = full('proto', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.45, z: 1.0, cx: 180, cy: 300, shade: 0.6 });
  iris(f, T0(k) - 0.25, 180, 300, 0.8); camTo(f, T0(k), { x: 0.13, y: 0.55, z: 2.6, shade: 0.4 }, T1(k) - T0(k), 'power1.inOut'); cue(T0(k), 'riser', 0.3);
  plate(k, 0, 3, { y: 124, size: 26, hero: { 2: 32 } });
  plate(k, 4, 7, { y: 432, size: 27, hero: { 6: 36 } });
  cue(W(k, 6).s, 'impact', 0.5);
  cut(f, T1(k) - 0.1);
}
// ===== 16 · YOUR CALL — Nintendo or PlayStation? =====
{
  const k = 16, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const a = white(pic('nlogo', 196, 256, 140, g, { fit: 'contain', h: 70 })); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const b = white(pic('pslogo', 24, 248, 140, g, { fit: 'contain', h: 86 })); enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  word('نينتندو', 0, 352, 26, W(k, 2).s, { kash: false, hero: false, css: 'left:196px;width:140px;text-align:center;color:#FF6B6B', from: 1.3 });
  word('بلايستيشن', 0, 352, 26, W(k, 5).s, { kash: false, hero: false, css: 'left:24px;width:140px;text-align:center;color:#5B9BFF', from: 1.3 });
  tl.to(a, { scale: 1.08, duration: 0.3, ease: 'back.out(2)' }, W(k, 2).s); tl.to(a, { scale: 1, duration: 0.3 }, W(k, 4).s); tl.to(b, { scale: 1.08, duration: 0.3, ease: 'back.out(2)' }, W(k, 5).s);
  cue(W(k, 2).s, 'pop', 0.3); cue(W(k, 5).s, 'pop', 0.3);
  say(k, 0, 5, { y: 124, size: 25 });
  tl.to(TX, { opacity: 0, filter: 'blur(6px)', duration: 0.35, ease: 'power2.in' }, T1(k) - 0.4);
  tl.to(g, { opacity: 0, duration: 0.35 }, T1(k) - 0.35);
}
// ================= 17 · END CARD =================
{
  const k = 17, g = group(T0(k) - 0.05, null);
  const b = el('div', 'endb', '<div class="ks">' + D.kreti.wave.replace(/width="\d+" height="\d+"/, 'width="170" height="170"') + '</div><div class="p">تابع كريتيفيا</div><div class="h2" dir="ltr">@creativia.mag</div><div class="n">كل يوم شي مبدع، الساعة 9 بالليل</div>', '', g);
  enter(b.querySelector('.ks'), T0(k), { scale: 0.2, opacity: 0, rotation: -12 }, 0.9, 'elastic.out(1,0.55)');
  tl.fromTo(b.querySelector('.ks'), { y: 0 }, { y: -5, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, T0(k) + 0.9);
  enter(b.querySelector('.p'), T0(k) + 0.4, { scaleX: 0.2, opacity: 0 }, 0.6); cue(T0(k) + 0.45, 'shimmer', 0.4);
  enter(b.querySelector('.h2'), T0(k) + 0.7, { y: 10, opacity: 0 }, 0.5);
  enter(b.querySelector('.n'), T0(k) + 1.0, { y: 10, opacity: 0 }, 0.5);
}
