// Why the World Cup trophy shows two athletes holding the Earth: the original Jules Rimet Trophy (Abel Lafleur, Nike the
// goddess of victory) was stolen in London on 20 March 1966 from a stamp exhibition at Methodist Central Hall, a ransom of
// £15,000 was asked, and a week later Pickles the collie found it wrapped in newspaper in the street. England won in July.
// Brazil won a third title in 1970 and kept it for good; FIFA received 53 designs and chose Silvio Gazzaniga's (18-carat gold,
// 6.175 kg, first awarded 1974). Winners get a replica. The Jules Rimet was stolen again in Rio in 1983 and never recovered.
// Engine 6, Dec 5 2026. Safe zones: nothing above y 124 but the brand row; text right edge <= 300 below y 320; text tops <= 486.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const sayN = (k, a, b, o) => { const d = say(k, a, b, o); d.style.whiteSpace = 'nowrap'; return d; };
const LAST = 15;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const zoomPic = (name, x, y, w, h, fx, fy, z, parent) => { const p = pic(name, x, y, w, parent, { h, fit: 'cover', pos: (fx * 100) + '% ' + (fy * 100) + '%' }); const im = p.querySelector('img'); im.style.transformOrigin = (fx * 100) + '% ' + (fy * 100) + '%'; im.style.transform = 'scale(' + z + ')'; return p; };
const RED = '#FF6B6B';
// points (fractions of the photo)
const GLOBE = [0.44, 0.22], ARMS = [0.45, 0.33], BASE = [0.42, 0.86];   // wcup
const GOD = [0.47, 0.2], PLAQ = [0.47, 0.8];                          // rimet
const PAW = '<svg width="22" height="22" viewBox="0 0 22 22" fill="#9BFFC2"><ellipse cx="11" cy="15" rx="5.5" ry="4.5"/><circle cx="4" cy="8" r="2.4"/><circle cx="8.5" cy="4" r="2.4"/><circle cx="13.5" cy="4" r="2.4"/><circle cx="18" cy="8" r="2.4"/></svg>';

// ================= 0 · HOOK — two athletes holding up the Earth (close on the trophy) =================
{
  const k = 0, sv = svgLayer(group(0, W(k, 7).s + 0.3, fx));
  tg(k, 0.0);
  const f = full('wcup', 0, T1(k) + 0.3, { x: ARMS[0], y: ARMS[1], z: 1.45, cx: 180, cy: 310, shade: 0.3, free: true });
  camTo(f, 0, { z: 1.55 }, W(k, 3).s, 'none');
  camTo(f, W(k, 3).s - 0.1, { x: GLOBE[0], y: GLOBE[1] + 0.02, z: 1.2, cy: 300 }, 0.9, 'expo.inOut'); cue(W(k, 3).s, 'whoosh-soft', 0.3);
  scribble(sv, 180, 300, 122, 112, W(k, 6).s - 0.1, { width: 3.5 }); cue(W(k, 6).s, 'pop', 0.35);
  camTo(f, W(k, 7).s + 0.3, { x: 0.45, y: 0.52, z: 0.95, cy: 300, shade: 0.5 }, 0.9, 'expo.inOut'); cue(W(k, 7).s + 0.35, 'whoosh', 0.4);
  sayN(k, 0, 2, { y: 136, size: 26, bg: true, hero: { 1: 32, 2: 32 } });
  say(k, 3, 7, { y: 430, size: 23, bg: true, hero: { 3: 28, 4: 28 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 1 · But this isn't the original — the story has a theft and a dog =================
{
  const k = 1, g = group(T0(k) - 0.15, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const a = pic('wcup', 190, 224, 120, g, { h: 190, fit: 'cover', pos: '45% 45%' });
  enter(a, T0(k) - 0.1, { scale: 1.6, opacity: 0 }, 0.6); cue(T0(k), 'whoosh-soft', 0.3);
  const q = el('div', 'card', '<svg width="120" height="190" viewBox="0 0 120 200" preserveAspectRatio="none"><rect x="2" y="2" width="116" height="196" rx="12" fill="rgba(155,255,194,0.05)" stroke="#9BFFC2" stroke-width="2.5" stroke-dasharray="7 6"/><text x="60" y="122" text-anchor="middle" font-family="Rubik" font-weight="800" font-size="64" fill="#9BFFC2">?</text></svg>', 'left:50px;top:224px;width:120px;height:190px', g);
  enter(q, W(k, 3).s - 0.1, { x: -50, opacity: 0, scale: 0.85 }, 0.5, 'back.out(1.6)'); cue(W(k, 3).s, 'pop', 0.3);
  tl.to(a, { opacity: 0.5, filter: 'grayscale(0.7)', duration: 0.4 }, W(k, 2).s);
  path(sv, 'M200 234 L300 404 M300 234 L200 404', W(k, 2).s, 0.35, { width: 4, color: RED });
  sayN(k, 0, 4, { y: 130, size: 24, hero: { 2: 30, 4: 30 } });
  say(k, 5, 8, { y: 440, size: 26, hero: { 7: 34, 8: 34 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 2 · The first cup: the Jules Rimet, the goddess of victory with her arms up =================
{
  const k = 2;
  tg(k);
  const f = full('rimet', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.0, cx: 180, cy: 320, shade: 0.5 });
  iris(f, T0(k) - 0.25, 180, 320, 0.7);
  camTo(f, T0(k) + 0.5, { z: 1.08 }, W(k, 5).s - T0(k) - 0.6, 'none');
  camTo(f, W(k, 5).s - 0.2, { x: GOD[0], y: GOD[1] + 0.04, z: 2.0, cy: 300, shade: 0.35 }, 1.1, 'expo.inOut'); cue(W(k, 5).s - 0.1, 'whoosh', 0.4);
  camTo(f, W(k, 5).s + 1.0, { z: 2.15 }, 2, 'none');
  say(k, 0, 4, { y: 136, size: 24, bg: true, hero: { 3: 30, 4: 30 }, out: W(k, 5).s - 0.35 });
  tag('Jules Rimet Trophy · 1930', 0, 440, W(k, 3).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%)', out: W(k, 5).s - 0.3 });
  say(k, 5, 8, { y: 424, size: 26, bg: true, hero: { 5: 32, 6: 32 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 3 · 1966, London, months before the tournament (calendar, then the hall) =================
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const cal = el('div', 'cal', '<div class="h">مارس</div><div class="d" dir="ltr">20</div><div class="y" dir="ltr">1966</div>', 'left:110px;top:214px;width:140px;height:176px', g);
  enter(cal, T0(k) + 0.05, { rotationX: -95, z: -200, opacity: 0, transformOrigin: '50% 0%' }, 0.9, 'back.out(1.3)'); cue(T0(k) + 0.3, 'impact', 0.35);
  tl.to(cal, { x: -220, rotationY: 30, opacity: 0, duration: 0.5, ease: 'power2.in' }, W(k, 5).s - 0.45);
  const p = pic('hall', 30, 222, 300, g);   // 1400x933 -> 200 high
  enter(p, W(k, 5).s - 0.2, { x: 160, opacity: 0, rotationY: -25 }, 0.7); cue(W(k, 5).s - 0.1, 'whoosh', 0.35); sweep(p, W(k, 6).s);
  tl.to(p, { scale: 1.05, duration: 2.5, ease: 'none' }, W(k, 5).s + 0.5);
  say(k, 0, 4, { y: 128, size: 24, hero: { 3: 30, 4: 30 } });
  say(k, 5, 8, { y: 444, size: 26, hero: { 5: 32 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 4 · Stolen from a stamp show — and the thief wanted a ransom (£15,000) =================
{
  const k = 4, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const r = pic('rimet', 135, 234, 90, g);   // 1018x1800 -> 159 high
  enter(r, T0(k) - 0.05, { y: 30, opacity: 0 }, 0.5);
  path(sv, 'M131 230 H229 V397 H131 Z', W(k, 0).s + 0.25, 0.5, { width: 2.5, dash: '6 6' });
  tl.fromTo(r, { x: 0 }, { x: 4, duration: 0.05, yoyo: true, repeat: 5, ease: 'none', immediateRender: false }, W(k, 0).s - 0.1);
  tl.to(r, { opacity: 0, scale: 0.6, y: -30, filter: 'blur(6px)', duration: 0.4, ease: 'power2.in' }, W(k, 0).s + 0.2); cue(W(k, 0).s + 0.2, 'whoosh-soft', 0.35);
  tl.to(sv, { opacity: 0, duration: 0.25 }, W(k, 5).s - 0.3);
  const n = el('div', 'card tw', '<div style="position:absolute;left:0;right:0;top:20px;text-align:center;font-size:13px;font-weight:700;color:#A3B8AB">فدية</div><div class="amt" dir="ltr" style="position:absolute;left:0;right:0;top:42px;text-align:center;font-size:40px;font-weight:800;color:#2EE86B">£0</div>', 'left:70px;top:252px;width:220px;height:104px', g);
  enter(n, W(k, 6).s - 0.2, { scale: 0.6, rotation: -6, opacity: 0 }, 0.6, 'back.out(1.7)'); cue(W(k, 6).s - 0.1, 'pop', 0.35);
  const amt = n.querySelector('.amt'); const o = { v: 0 };
  tl.to(o, { v: 15000, duration: 1.0, ease: 'power3.out', onUpdate: () => { amt.textContent = '£' + Math.round(o.v).toLocaleString('en-US'); } }, W(k, 6).s);
  say(k, 0, 4, { y: 128, size: 26, hero: { 0: 34 } });
  say(k, 5, 7, { y: 432, size: 28, hero: { 7: 36 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1, RED);
}

// ================= 5 · A week later, a dog called Pickles went for a walk (his collar + paw prints) =================
{
  const k = 5, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const c = pic('collar', 125, 204, 110, g);   // 147 high
  enter(c, W(k, 2).s - 0.15, { scale: 0.7, opacity: 0, rotation: 6 }, 0.6, 'back.out(1.5)'); cue(W(k, 2).s - 0.05, 'pop', 0.3); sweep(c, W(k, 4).s);
  tag('Pickles · 1966', 0, 362, W(k, 4).s, g, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  // paw prints walk right -> left
  [0, 1, 2, 3, 4, 5, 6].forEach(j => { const p = el('div', 'card', PAW, 'left:' + (300 - j * 44) + 'px;top:' + (j % 2 ? 404 : 396) + 'px;width:22px;height:22px;transform:rotate(-90deg)', g); enter(p, W(k, 5).s + j * 0.16, { scale: 0.2, opacity: 0 }, 0.3, 'back.out(2)'); });
  cue(W(k, 5).s, 'tick', 0.3);
  sayN(k, 0, 4, { y: 128, size: 22, hero: { 2: 28, 4: 30 } });
  say(k, 5, 8, { y: 444, size: 24, hero: {} });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 6 · He sniffed a parcel wrapped in newspaper — they opened it: the World Cup! =================
{
  const k = 6, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const lines = [0, 1, 2, 3, 4, 5, 6, 7].map(i => '<rect x="' + (i % 2 ? 18 : 84) + '" y="' + (22 + i * 14) + '" width="' + (i % 2 ? 56 : 58) + '" height="5" rx="2" fill="#8C8F86"/>').join('');
  const parcel = el('div', 'card', '<svg width="160" height="150" viewBox="0 0 160 150"><rect x="2" y="2" width="156" height="146" rx="10" fill="#E8E4D6" stroke="#B9B3A0" stroke-width="2"/>' + lines + '<rect x="10" y="10" width="140" height="10" rx="2" fill="#3B3D38"/><path d="M80 2 V148 M2 75 H158" stroke="#8B5E34" stroke-width="4"/><circle cx="80" cy="75" r="7" fill="#8B5E34"/></svg>', 'left:100px;top:234px;width:160px;height:150px', g);
  enter(parcel, T0(k) + 0.05, { y: 40, opacity: 0, rotation: -8 }, 0.6, 'back.out(1.4)'); cue(T0(k) + 0.1, 'whoosh-soft', 0.3);
  tl.fromTo(parcel, { rotation: 0 }, { rotation: 2, duration: 0.12, yoyo: true, repeat: 5, ease: 'none', immediateRender: false }, W(k, 0).s);
  tl.to(parcel, { scale: 1.5, opacity: 0, filter: 'blur(8px)', duration: 0.45, ease: 'power2.in' }, W(k, 5).s - 0.1); cue(W(k, 5).s, 'impact', 0.35);
  const r = pic('rimet', 130, 226, 100, g);   // 177 high
  enter(r, W(k, 5).s + 0.2, { scale: 0.5, opacity: 0, filter: 'blur(10px)' }, 0.7, 'back.out(1.6)'); sweep(r, W(k, 6).s); cue(W(k, 6).s, 'shimmer', 0.4);
  tl.to(r, { scale: 1.08, duration: 2, ease: 'none' }, W(k, 5).s + 0.9);
  say(k, 0, 4, { y: 128, size: 24, hero: { 3: 30 } });
  say(k, 5, 8, { y: 432, size: 28, hero: { 7: 36, 8: 36 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 7 · Same summer, England won and lifted the cup (Bobby Moore at Wembley) =================
{
  const k = 7;
  tg(k);
  const f = full('moore', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.78, z: 1.25, cx: 180, cy: 330, shade: 0.5 });
  clipIn(f, T0(k) - 0.25, [60, 200, 240, 220, 14], 0.7);
  camTo(f, T0(k) + 0.4, { y: 0.3, z: 1.35 }, SC[k].dur - 0.6, 'sine.inOut');
  tag('تمثال بوبي مور، قائد إنكلترا · ويمبلي', 24, 384, W(k, 2).s, TX, { out: W(k, 5).s - 0.3 });
  say(k, 0, 4, { y: 132, size: 26, bg: true, hero: { 2: 32 } });
  say(k, 5, 6, { y: 432, size: 30, bg: true, hero: { 6: 38 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 8 · The rule: win it three times and you keep it forever (1 · 2 · 3 → ∞) =================
{
  const k = 8, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const disc = n => '<svg width="70" height="70" viewBox="0 0 70 70"><circle cx="35" cy="35" r="32" fill="#0B2219" stroke="#9BFFC2" stroke-width="3"/><text x="35" y="47" text-anchor="middle" font-family="Rubik" font-weight="800" font-size="32" fill="#9BFFC2">' + n + '</text></svg>';
  const ds = [1, 2, 3].map((n, j) => { const d = el('div', 'card', disc(n), 'left:' + (230 - j * 100) + 'px;top:236px;width:70px;height:70px', g); enter(d, W(k, 6).s - 0.1 + j * 0.18, { scale: 0.2, opacity: 0 }, 0.45, 'back.out(2)'); cue(W(k, 6).s + j * 0.18, 'tick', 0.35); return d; });
  tl.to(ds[2], { scale: 1.25, duration: 0.4, ease: 'back.out(2)' }, W(k, 8).s - 0.1);
  const inf = el('div', 'card', '<svg width="120" height="60" viewBox="0 0 120 60"><path d="M60 30 C 45 5, 10 5, 10 30 C 10 55, 45 55, 60 30 C 75 5, 110 5, 110 30 C 110 55, 75 55, 60 30 Z" fill="none" stroke="#2EE86B" stroke-width="6"/></svg>', 'left:120px;top:326px;width:120px;height:60px', g);
  enter(inf, W(k, 9).s - 0.1, { scale: 0.3, opacity: 0 }, 0.6, 'back.out(1.8)'); cue(W(k, 9).s, 'shimmer', 0.35);
  say(k, 0, 3, { y: 128, size: 28, hero: { 1: 34 } });
  say(k, 4, 9, { y: 420, size: 24, hero: { 6: 30, 9: 30 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 9 · Brazil won the third in 1970 and took it home (the plaques on the base) =================
{
  const k = 9;
  tg(k);
  const f = full('rimet', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.0, cx: 180, cy: 320, shade: 0.5 });
  iris(f, T0(k) - 0.25, 180, 320, 0.7);
  camTo(f, W(k, 2).s - 0.2, { x: PLAQ[0], y: PLAQ[1], z: 2.6, cy: 300, shade: 0.4 }, 1.1, 'expo.inOut'); cue(W(k, 2).s - 0.1, 'whoosh', 0.4);
  camTo(f, W(k, 2).s + 0.9, { z: 2.8 }, 2.5, 'none');
  say(k, 0, 4, { y: 136, size: 24, bg: true, hero: { 4: 30 } });
  say(k, 5, 6, { y: 432, size: 30, bg: true, hero: { 5: 38 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 10 · FIFA needed a new cup — 53 designs arrived (a wall of 53 sketches, one lights up) =================
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const cells = [];
  for (let i = 0; i < 53; i++) {
    const c = i % 9, r = Math.floor(i / 9);
    const d = el('div', 'card', '<svg width="24" height="26" viewBox="0 0 24 26"><rect x="1" y="1" width="22" height="24" rx="4" fill="rgba(155,255,194,0.06)" stroke="#9BFFC2" stroke-width="1.5"/><path d="M8 8 C 8 14, 16 14, 16 8 M12 14 V20 M8 21 H16" stroke="#9BFFC2" stroke-width="1.4" fill="none"/></svg>', 'left:' + (291 - c * 30) + 'px;top:' + (212 + r * 30) + 'px;width:24px;height:26px', g);
    enter(d, W(k, 4).s + i * 0.018, { scale: 0.2, opacity: 0 }, 0.3, 'back.out(2)'); cells.push(d);
  }
  cue(W(k, 4).s, 'tick', 0.3); cue(W(k, 5).s, 'tick', 0.3);
  const cnt = word('0', 0, 146, 34, W(k, 5).s - 0.1, { ltr: true, css: 'left:0;right:0;text-align:center', kash: false });
  count(cnt, 0, 53, W(k, 5).s, 1.0);
  tl.to(cnt, { opacity: 0, duration: 0.2 }, W(k, 7).s + 0.4);
  tl.to(cells.filter((c, i) => i !== 22), { opacity: 0.25, duration: 0.4 }, W(k, 7).s + 0.2);
  tl.to(cells[22], { scale: 1.9, duration: 0.5, ease: 'back.out(2)' }, W(k, 7).s + 0.2); cue(W(k, 7).s + 0.25, 'pop', 0.35);
  say(k, 0, 3, { y: 128, size: 26, hero: { 3: 32 }, out: W(k, 5).s - 0.3 });
  say(k, 4, 7, { y: 426, size: 26, hero: { 5: 32, 6: 32 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 11 · The Italian sculptor Silvio Gazzaniga won: athletes rising and holding up the world =================
{
  const k = 11, g = group(T0(k) - 0.1, W(k, 5).s + 0.2);
  tg(k);
  const p = pic('gazz', 95, 216, 170, g);   // 519x591 -> 194 high
  enter(p, T0(k) + 0.05, { x: 120, opacity: 0, rotationY: -25 }, 0.7); cue(T0(k) + 0.1, 'whoosh', 0.35); sweep(p, W(k, 3).s);
  tl.to(p, { scale: 1.05, duration: 2.2, ease: 'none' }, T0(k) + 0.6);
  tag('Silvio Gazzaniga', 0, 428, W(k, 3).s, g, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  tl.to(g, { opacity: 0, duration: 0.3 }, W(k, 5).s - 0.3);
  const f = full('wcup', W(k, 5).s - 0.3, T1(k) + 0.3, { x: BASE[0], y: BASE[1] - 0.06, z: 1.9, cx: 180, cy: 330, shade: 0.4 });
  iris(f, W(k, 5).s - 0.3, 180, 300, 0.7); cue(W(k, 5).s - 0.25, 'whoosh', 0.4);
  camTo(f, W(k, 5).s + 0.3, { x: GLOBE[0], y: GLOBE[1] + 0.04, z: 2.1, cy: 300 }, Math.max(1.2, T1(k) - W(k, 5).s - 0.6), 'sine.inOut');
  say(k, 0, 4, { y: 128, size: 22, hero: { 3: 28, 4: 28 }, out: W(k, 5).s - 0.35 });
  say(k, 5, 8, { y: 424, size: 26, bg: true, hero: { 6: 32, 8: 32 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 12 · 18-carat gold, about 6 kilos — and no country gets to keep it =================
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const p = pic('wcfull', 200, 218, 120, g);   // 853x1400 -> 197 high
  enter(p, T0(k) - 0.05, { x: 80, opacity: 0 }, 0.6); sweep(p, W(k, 0).s + 0.2);
  const a = word('18K', 40, 226, 44, W(k, 2).s - 0.05, { ltr: true, kash: false });
  const b = word('6.1 kg', 40, 292, 34, W(k, 4).s - 0.05, { ltr: true, kash: false, hero: false });
  const lock = el('div', 'card', '<svg width="56" height="64" viewBox="0 0 56 64"><path d="M14 28 V18 C 14 4, 42 4, 42 18 V28" fill="none" stroke="#FF6B6B" stroke-width="5"/><rect x="4" y="28" width="48" height="34" rx="7" fill="#FF6B6B"/><circle cx="28" cy="44" r="5" fill="#0B1410"/></svg>', 'left:80px;top:346px;width:56px;height:56px', g);
  enter(lock, W(k, 6).s - 0.1, { scale: 0.2, opacity: 0, y: -30 }, 0.5, 'back.out(2)'); cue(W(k, 6).s, 'impact', 0.35);
  say(k, 0, 4, { y: 128, size: 24, hero: { 2: 30 } });
  say(k, 5, 8, { y: 440, size: 28, hero: { 8: 36 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 13 · And the old cup? Stolen again in Brazil in 1983 — never seen since =================
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const r = pic('rimet', 130, 222, 100, g);   // 177 high
  enter(r, T0(k) + 0.05, { y: 30, opacity: 0 }, 0.5);
  path(sv, 'M126 218 H234 V403 H126 Z', W(k, 2).s + 0.2, 0.5, { width: 2.5, dash: '6 6' });
  tl.to(r, { opacity: 0, filter: 'grayscale(1) blur(6px)', scale: 0.85, duration: 0.6, ease: 'power2.in' }, W(k, 2).s); cue(W(k, 2).s, 'whoosh-soft', 0.35);
  const qm = document.createElementNS('http://www.w3.org/2000/svg', 'text'); qm.setAttribute('x', 180); qm.setAttribute('y', 334); qm.setAttribute('text-anchor', 'middle'); qm.setAttribute('font-family', 'Rubik'); qm.setAttribute('font-weight', '800'); qm.setAttribute('font-size', '72'); qm.setAttribute('fill', '#2EE86B'); qm.textContent = '?'; sv.appendChild(qm);
  tl.fromTo(qm, { opacity: 0, scale: 1.6, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.6)', immediateRender: true }, W(k, 9).s - 0.1); cue(W(k, 9).s, 'pop', 0.3);
  tag('Rio de Janeiro · 19.12.1983', 0, 416, W(k, 6).s, g, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  say(k, 0, 5, { y: 124, size: 23, hero: { 1: 28, 2: 28 } });
  say(k, 6, 11, { y: 446, size: 23, hero: { 11: 28 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 14 · THE TWIST — a dog saved the cup once; nobody saved it the second time =================
{
  const k = 14, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const c = pic('collar', 196, 234, 124, g);   // 165 high
  enter(c, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.6); sweep(c, W(k, 2).s);
  const ghostCup = pic('rimet', 66, 230, 96, g);   // 170 high
  enter(ghostCup, W(k, 5).s - 0.15, { x: -40, opacity: 0 }, 0.5);
  tl.to(ghostCup, { opacity: 0.22, filter: 'grayscale(1)', duration: 0.6 }, W(k, 6).s);
  say(k, 0, 4, { y: 128, size: 26, hero: { 1: 32, 2: 32 } });
  say(k, 5, 9, { y: 436, size: 26, hero: { 6: 32 } }); cue(W(k, 6).s, 'riser', 0.3);
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 15 · YOUR CALL — the old cup or the new one? =================
{
  const k = 15, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const old = zoomPic('rimet', 196, 236, 124, 170, 0.5, 0.35, 1.0, g);
  enter(old, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const nw = zoomPic('wcup', 40, 236, 124, 170, 0.45, 0.45, 1.0, g);
  enter(nw, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  tag('1930', 0, 420, T0(k) + 0.4, g, { ltr: true, css: 'left:258px;transform:translateX(-50%)' });
  tag('1974', 0, 420, T0(k) + 0.5, g, { ltr: true, css: 'left:102px;transform:translateX(-50%)' });
  scribble(sv, 258, 321, 74, 98, W(k, 3).s, { width: 3 });
  scribble(sv, 102, 321, 74, 98, W(k, 5).s, { width: 3 });
  say(k, 0, 5, { y: 128, size: 26, hero: { 3: 32, 5: 32 } });
  tl.to(TX, { opacity: 0, filter: 'blur(6px)', duration: 0.35, ease: 'power2.in' }, T1(k) - 0.4);
  tl.to(g, { opacity: 0, duration: 0.35 }, T1(k) - 0.35);
}

// ================= 16 · END CARD =================
{
  const k = 16, g = group(T0(k) - 0.05, null);
  const b = el('div', 'endb', '<div class="ks">' + D.kreti.wave.replace(/width="\d+" height="\d+"/, 'width="170" height="170"') + '</div><div class="p">تابع كريتيفيا</div><div class="h2" dir="ltr">@creativia.mag</div><div class="n">كل يوم شي مبدع، الساعة 9 بالليل</div>', '', g);
  enter(b.querySelector('.ks'), T0(k), { scale: 0.2, opacity: 0, rotation: -12 }, 0.9, 'elastic.out(1,0.55)');
  tl.fromTo(b.querySelector('.ks'), { y: 0 }, { y: -5, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, T0(k) + 0.9);
  enter(b.querySelector('.p'), T0(k) + 0.4, { scaleX: 0.2, opacity: 0 }, 0.6); cue(T0(k) + 0.45, 'shimmer', 0.4);
  enter(b.querySelector('.h2'), T0(k) + 0.7, { y: 10, opacity: 0 }, 0.5);
  enter(b.querySelector('.n'), T0(k) + 1.0, { y: 10, opacity: 0 }, 0.5);
}
