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
// Toyota: is the whole name hidden in the emblem? Engine 6, extra reel. The emblem is the real file (white); only the highlights are drawn here.
const LOGO = (x, y, w, p) => { const n = div('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + w * 0.65 + 'px', p, '<img src="' + IMG.logo.src + '" style="width:100%;height:100%;display:block"><svg viewBox="0 0 100 65" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"></svg>'); n.style.filter = 'drop-shadow(0 14px 26px rgba(0,0,0,0.5))'; return n; };
const RING = 'M50 2.4A46.2 30.1 0 1 1 49.9 2.4Z', VERT = 'M50 8A9.6 24 0 1 1 49.9 8Z', HORZ = 'M16.5 13.5C17 23 32 29 50 29S83 23 83.5 13.5C82 7 66 2.6 50 2.6S18 7 16.5 13.5Z', SMILE = 'M16.5 13.5C17 23 32 29 50 29S83 23 83.5 13.5';
const LET = { T: [HORZ, VERT], O1: [VERT], Y: [SMILE, 'M41 28C40.4 40 43 56 50 56S59.6 40 59 28'], O2: [RING], A: ['M42.4 47C39 34 40 8 50 8S61 34 57.6 47', 'M40.4 28.6Q50 29.4 59.6 28.6'] };
const hl = (n, ds, t, color, tOut, dur) => { const sv = n.querySelector('svg'); ds.forEach((d, i) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); e.setAttribute('fill', 'none'); e.setAttribute('stroke', color || '#2EE86B'); e.setAttribute('stroke-width', 5.4); e.setAttribute('stroke-linecap', 'round'); e.setAttribute('pathLength', 100); e.setAttribute('stroke-dasharray', '100 200'); sv.appendChild(e); tl.set(e, { opacity: 0 }, 0); tl.set(e, { opacity: 1 }, t + i * 0.08); tl.fromTo(e, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: dur || 0.38, ease: 'power2.inOut', immediateRender: true }, t + i * 0.08); if (tOut != null) tl.to(e, { opacity: 0, duration: 0.14 }, tOut); }); };
const six = (g, y, sz, gap) => { const wd = 'TOYOTA', w = 46, x0 = 180 - (6 * w + 5 * gap) / 2; return [...wd].map((c, i) => div('left:' + (x0 + i * (w + gap)) + 'px;top:' + y + 'px;width:' + w + 'px;height:56px;border-radius:12px;background:rgba(255,255,255,0.09);border:1.5px solid rgba(155,255,194,0.28);box-sizing:border-box;text-align:center;font-weight:800;font-size:' + sz + 'px;line-height:53px;color:rgba(239,247,241,0.45)', g, c)); };
// ===== 0 · HOOK: badge on a real car =====
{
  const k = 0; tg(k, 0.0); const f = full('grille', 0, T1(k) + 0.3, { x: 0.52, y: 0.42, z: 1.75, cx: 180, cy: 322, shade: 0.5 }); camTo(f, 0, { z: 1.15 }, T1(k), 'power1.out');
  plate(k, 0, 2, { y: 124, size: 29, hero: { 2: 38 } }); plate(k, 3, 7, { y: 430, size: 28, hero: { 5: 34, 7: 40 } }, [2]); cue(W(k, 2).s, 'pop', 0.45); cue(W(k, 7).s, 'impact', 0.55); cut(f, T1(k) - 0.1);
}
// ===== 1 · Every letter of TOYOTA over the emblem =====
{
  const k = 1, g = G(k); tg(k); const n = LOGO(58, 212, 244, g); enter(n, T0(k) + 0.02, { scale: 0.6, opacity: 0 }, 0.5, 'back.out(1.4)'); const b = six(g, 390, 32, 6), t0 = W(k, 1).s, st = Math.max(0.42, (T1(k) - 0.75 - t0) / 6);
  b.forEach((e, i) => fade(e, T0(k) + 0.1 + i * 0.04)); ['T', 'O1', 'Y', 'O2', 'T', 'A'].forEach((c, i) => { const t = t0 + i * st; hl(n, LET[c], t, i % 2 ? YEL : '#2EE86B', i < 5 ? t + st - 0.08 : null, 0.3); tl.to(b[i], { color: '#04120A', backgroundColor: i % 2 ? YEL : '#2EE86B', scale: 1.08, duration: 0.2 }, t + 0.12); cue(t + 0.1, 'pop', 0.32); });
  say(k, 0, 4, { y: 120, size: 26, hero: { 4: 31 } }); say(k, 5, 7, { y: 470, size: 28, hero: { 7: 35 } }); end(k, g, 'flash');
}
// ===== 2 · On purpose, or a coincidence? =====
{
  const k = 2, g = G(k); tg(k); const n = LOGO(80, 226, 200, g); enter(n, T0(k) + 0.02, { rotation: -20, opacity: 0, scale: 0.8 }, 0.5); tl.to(n, { rotation: -7, duration: 0.35, ease: 'power2.inOut' }, W(k, 0).s + 0.1); tl.to(n, { rotation: 7, duration: 0.35, ease: 'power2.inOut' }, W(k, 2).s); tl.to(n, { rotation: 0, scale: 1.12, duration: 0.5, ease: 'back.out(1.6)' }, W(k, 3).s); cue(W(k, 0).s, 'tick', 0.4); cue(W(k, 2).s, 'tick', 0.4);
  say(k, 0, 2, { y: 122, size: 27, hero: { 0: 32, 2: 32 } }); say(k, 3, 5, { y: 430, size: 31, hero: { 5: 38 } }); end(k, g, 'whip');
}
// ===== 3 · It started with looms =====
{
  const k = 3; tg(k); const f = shot('loom', k, { x: 0.55, y: 0.5, z: 1.0, shade: 0.5 }, { x: 0.45, z: 1.2 }); plate(k, 0, 4, { y: 124, size: 27, hero: { 0: 33, 4: 33 } }, [1]); plate(k, 5, 7, { y: 434, size: 26, hero: { 6: 31, 7: 33 } }); cue(W(k, 7).s, 'impact', 0.5); cut(f, T1(k) - 0.1);
}
// ===== 4 · The family is Toyoda, with a D =====
{
  const k = 4, g = G(k); tg(k); const p = pic('sakichi', 117, 190, 126, g); enter(p, T0(k) + 0.05, { y: 60, opacity: 0 }, 0.5);
  const w = div('left:0;right:0;top:376px;text-align:center;direction:ltr;font-weight:800;font-size:52px;line-height:60px;letter-spacing:3px;white-space:nowrap', g, 'TOYO<b style="color:#2EE86B;display:inline-block">D</b>A'); enter(w, W(k, 3).s - 0.05, { scale: 0.7, opacity: 0 }, 0.45, 'back.out(1.6)'); tl.to(w.querySelector('b'), { scale: 1.35, y: -4, duration: 0.25, yoyo: true, repeat: 1 }, W(k, 4).s); cue(W(k, 4).s, 'pop', 0.5);
  say(k, 0, 2, { y: 118, size: 28, hero: { 1: 33 } }); say(k, 3, 6, { y: 460, size: 28, hero: { 3: 34, 4: 34 } }); end(k, g, 'whip');
}
// ===== 5 · 1936 contest =====
{
  const k = 5; tg(k); const f = shot('aa', k, { x: 0.5, y: 0.5, z: 1.0, shade: 0.7 }, { x: 0.3, y: 0.35, z: 1.25 }); plate(k, 0, 4, { y: 124, size: 26 }, [1]); const g = GT(k); big('1936', 250, W(k, 2).s, 78, g, { css: 'text-shadow:0 6px 30px rgba(0,0,0,0.8);' }); cue(W(k, 2).s, 'impact', 0.45); plate(k, 5, 8, { y: 432, size: 28, hero: { 6: 35, 7: 35 } }, [1]); cue(W(k, 6).s, 'pop', 0.4); fadeOut(g, T1(k) - 0.3, 0.25); cut(f, T1(k) - 0.1);
}
// ===== 6 · 27,000 entries, one letter =====
{
  const k = 6, g = G(k); tg(k); const n = div('left:0;right:0;top:206px;text-align:center;direction:ltr;font-weight:800;font-size:64px;line-height:76px;color:#9BFFC2', g, '0'), o = { v: 0 }; fade(n, T0(k)); tl.to(o, { v: 27000, duration: Math.max(0.6, W(k, 3).e - W(k, 0).s), ease: 'power2.out', onUpdate: () => { n.textContent = Math.round(o.v).toLocaleString('en-US'); } }, W(k, 0).s); cue(W(k, 3).s, 'impact', 0.45);
  for (let i = 0; i < 18; i++) { const c = div('left:' + (18 + (i * 61) % 300) + 'px;top:' + (294 + (i * 37) % 60) + 'px;width:34px;height:44px;border-radius:4px;background:' + ['#EFF7F1', '#CFE9D8', '#9BFFC2'][i % 3], g, '<div style="margin:9px auto 0;width:18px;height:12px;border:2.5px solid #1B6B41;border-radius:' + (i % 2 ? '50%' : '3px') + '"></div>'); enter(c, W(k, 0).s + i * 0.07, { y: -140, rotation: (i % 2 ? 1 : -1) * 50, opacity: 0 }, 0.45); tl.to(c, { y: 200, opacity: 0, rotation: 30, duration: 0.4, ease: 'power2.in' }, W(k, 5).s - 0.35 + (i % 6) * 0.03); }
  const w = div('left:0;right:0;top:300px;text-align:center;direction:ltr;font-weight:800;font-size:58px;line-height:70px;letter-spacing:3px;white-space:nowrap', g, 'TOYO<span style="display:inline-block;position:relative;width:42px;height:70px;vertical-align:top"><b class="d" style="position:absolute;left:0;top:0">D</b><b class="t" style="position:absolute;left:0;top:0;color:#2EE86B">T</b></span>A'); enter(w, W(k, 5).s - 0.05, { scale: 0.7, opacity: 0 }, 0.45); const t = W(k, 7).s; tl.to(w.querySelector('.d'), { y: 60, rotation: 40, opacity: 0, duration: 0.35, ease: 'power2.in' }, t - 0.1); tl.fromTo(w.querySelector('.t'), { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'bounce.out', immediateRender: true }, t + 0.1); cue(t + 0.25, 'impact', 0.55);
  say(k, 0, 4, { y: 114, size: 25, hero: { 1: 28, 2: 28, 3: 28 } }); say(k, 5, 8, { y: 434, size: 29, hero: { 7: 36, 8: 36 } }); end(k, g, 'flash');
}
// ===== 7 · Eight brush strokes =====
{
  const k = 7, g = G(k); tg(k); const card = div('left:26px;top:222px;width:308px;height:136px;border-radius:16px;background:#F7F1E3;box-shadow:0 20px 40px rgba(0,0,0,0.5)', g); enter(card, T0(k) + 0.02, { y: 40, opacity: 0 }, 0.45); const v = svgBox('', 0, 0, 308, 136, card).querySelector('svg');
  const S = ['M40 24V112', 'M41 56L74 76', 'M118 30H184V108', 'M122 68H182', 'M118 106H184', 'M244 20Q236 46 216 62', 'M240 36H284Q276 86 226 116', 'M238 62Q254 68 266 80'], a = W(k, 1).s, sp = (W(k, 5).e - a) / 8, cnt = div('left:130px;top:368px;width:100px;height:64px;text-align:center;direction:ltr;font-weight:800;font-size:52px;line-height:60px;color:#FFD84A', g, '0'); fade(cnt, a - 0.1);
  S.forEach((d, i) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); [['d', d], ['fill', 'none'], ['stroke', '#1A1512'], ['stroke-width', 10], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round'], ['pathLength', 100], ['stroke-dasharray', '100 200']].forEach(z => e.setAttribute(z[0], z[1])); v.appendChild(e); const t = a + i * sp; tl.set(e, { opacity: 0 }, 0); tl.set(e, { opacity: 1 }, t); tl.fromTo(e, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: Math.min(0.3, sp * 0.9), ease: 'power1.inOut', immediateRender: true }, t); tl.set(cnt, { textContent: String(i + 1) }, t + 0.08); cue(t, 'tick', 0.35); });
  tl.fromTo(cnt, { scale: 1 }, { scale: 1.35, duration: 0.3, yoyo: true, repeat: 1, immediateRender: false }, W(k, 6).s); cue(W(k, 8).s, 'shimmer', 0.55);
  say(k, 0, 5, { y: 122, size: 27, hero: { 1: 32, 4: 34 } }); say(k, 6, 8, { y: 446, size: 29, hero: { 8: 38 } }); end(k, g, 'flash', YEL);
}
// ===== 8 · 1989: three ovals after five years =====
{
  const k = 8, g = G(k); tg(k); const p = pic('celsior', 30, 326, 300, g, { h: 170 }); enter(p, T0(k) + 0.1, { x: 120, opacity: 0 }, 0.5); const n = LOGO(98, 194, 164, g), im = n.querySelector('img'); tl.fromTo(im, { opacity: 0 }, { opacity: 1, duration: 0.35, immediateRender: true }, W(k, 8).s + 0.25); [RING, HORZ, VERT].forEach((d, i) => { hl(n, [d], W(k, 6).s + i * 0.32, '#2EE86B', W(k, 8).s + 0.4, 0.4); cue(W(k, 6).s + i * 0.32, 'pop', 0.35); });
  say(k, 0, 5, { y: 118, size: 25, hero: { 0: 29, 1: 29 } }); say(k, 6, 8, { y: 520, size: 28, hero: { 8: 35 } }); end(k, g, 'whip');
}
// ===== 9 · Customer, company, world =====
{
  const k = 9, g = G(k); tg(k); const n = LOGO(40, 206, 280, g); enter(n, T0(k) + 0.02, { scale: 0.85, opacity: 0 }, 0.4); [[VERT, 0, '#2EE86B', 3], [HORZ, 3, YEL, 6], [RING, 6, '#7FD1FF', null]].forEach(([d, i, c, o]) => { hl(n, [d], W(k, i).s, c, o != null ? W(k, o).s - 0.05 : null, 0.45); cue(W(k, i).s, 'pop', 0.42); });
  say(k, 0, 2, { y: 124, size: 31, hero: { 2: 38 }, out: W(k, 3).s - 0.24 }); say(k, 3, 5, { y: 124, size: 31, hero: { 5: 38 }, out: W(k, 6).s - 0.24 }); say(k, 6, 8, { y: 438, size: 31, hero: { 8: 42 } }); end(k, g, 'flash');
}
// ===== 10 · Symmetric, so it reads right in the mirror =====
{
  const k = 10, g = G(k); tg(k); const m = div('left:34px;top:222px;width:292px;height:150px;border-radius:44px 44px 58px 58px;background:linear-gradient(160deg,#5B7480,#22323A 55%,#3C525C);border:9px solid #0D1214;box-sizing:border-box;box-shadow:0 22px 44px rgba(0,0,0,0.6);overflow:hidden', g), st = div('left:168px;top:194px;width:24px;height:34px;border-radius:8px;background:#0D1214', g); enter(m, T0(k) + 0.02, { y: -60, opacity: 0 }, 0.5); enter(st, T0(k) + 0.02, { y: -60, opacity: 0 }, 0.5);
  const n = LOGO(66, 16, 142, m); tl.to(n, { scaleX: -1, duration: 0.6, ease: 'power2.inOut' }, W(k, 4).s - 0.1); cue(W(k, 4).s, 'whoosh-soft', 0.4); const ln = div('left:136px;top:0;width:2px;height:132px;background:' + YEL, m); tl.fromTo(ln, { scaleY: 0 }, { scaleY: 1, duration: 0.4, immediateRender: true }, W(k, 0).s + 0.1); fadeOut(ln, W(k, 3).s, 0.25);
  const ok = div('left:154px;top:382px;width:52px;height:52px;border-radius:50%;background:#2EE86B;color:#04120A;text-align:center;font-size:34px;line-height:52px;font-weight:800', g, '✓'); enter(ok, W(k, 5).s - 0.05, { scale: 0, opacity: 0 }, 0.45, 'back.out(1.9)'); cue(W(k, 5).s, 'pop', 0.45);
  say(k, 0, 2, { y: 122, size: 30, hero: { 0: 37 } }); say(k, 3, 7, { y: 446, size: 28, hero: { 6: 34 } }); end(k, g, 'whip');
}
// ===== 11 · Toyota only mentioned the T =====
{
  const k = 11, g = G(k); tg(k); const n = LOGO(60, 196, 240, g); enter(n, T0(k) + 0.02, { scale: 0.8, opacity: 0 }, 0.45); const b = six(g, 376, 32, 6); b.forEach((e, i) => { fade(e, T0(k) + 0.1 + i * 0.05); if (i) tl.to(e, { opacity: 0.25, duration: 0.3 }, W(k, 5).s); }); hl(n, LET.T, W(k, 7).s, '#2EE86B', null, 0.5); tl.to(b[0], { color: '#04120A', backgroundColor: '#2EE86B', scale: 1.15, duration: 0.25 }, W(k, 7).s); cue(W(k, 7).s, 'impact', 0.6);
  say(k, 0, 1, { y: 124, size: 30, hero: { 1: 36 } }); say(k, 2, 8, { y: 454, size: 28, hero: { 5: 34, 8: 40 } }); end(k, g, 'flash');
}
// ===== 12 · People found the rest =====
{
  const k = 12; tg(k); const f = shot('grille', k, { x: 0.52, y: 0.42, z: 1.9, shade: 0.6 }, { z: 1.2 }); plate(k, 0, 2, { y: 124, size: 29, hero: { 2: 38 } }); plate(k, 3, 5, { y: 434, size: 29, hero: { 4: 36, 5: 36 } }); cue(W(k, 4).s, 'impact', 0.45); cut(f, T1(k) - 0.1);
}
// ===== 13 · Toyota or Nissan? =====
{
  const k = 13, g = G(k); tg(k); const a = pic('hilux', 40, 204, 280, g, { h: 116 }), b = pic('patrol', 40, 386, 280, g, { h: 118 }); enter(a, T0(k) + 0.05, { x: 80, opacity: 0 }, 0.5); enter(b, T0(k) + 0.15, { x: -80, opacity: 0 }, 0.5); [[a, 2], [b, 5]].forEach(([n, i]) => { tl.fromTo(n, { filter: 'brightness(1)' }, { filter: 'brightness(1.25)', duration: 0.25, yoyo: true, repeat: 1, immediateRender: false }, W(k, i).s); cue(W(k, i).s, 'pop', 0.35); });
  word('تويوتا', 0, 338, 26, W(k, 2).s, { kash: false, hero: false, css: 'left:0;right:0;text-align:center;color:#2EE86B', from: 1.4 }); word('نيسان', 0, 524, 26, W(k, 5).s, { kash: false, hero: false, css: 'left:0;right:0;text-align:center;color:#FFD84A', from: 1.4 }); say(k, 0, 5, { y: 114, size: 25 }); lastOut(k, g);
}
endCard();
