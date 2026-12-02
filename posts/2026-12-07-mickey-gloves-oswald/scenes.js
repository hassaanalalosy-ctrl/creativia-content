// Why Mickey Mouse wears white gloves: Walt Disney lost Oswald the Lucky Rabbit (1927) to Universal / Charles Mintz in early 1928
// (pay cut, most animators hired away), rode the train home and created Mickey with Ub Iwerks; in Steamboat Willie (1928) Mickey had
// bare black hands that vanished on his black body in b/w film; white gloves from The Opry House (1929). Walt: "We didn't want him to
// have mouse hands, because he was supposed to be more human." Oswald came back to Disney in Feb 2006 (Al Michaels released to NBC).
// Engine 6, Dec 2 2026. Safe zones: nothing above y 124 but the brand row; text right edge <= 300 below y 320; text tops <= 486.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const sayN = (k, a, b, o) => { const d = say(k, a, b, o); d.style.whiteSpace = 'nowrap'; return d; };
// every beat's text leaves with a short fade before the cut (frame-diff check: plates vanishing in one frame read as a jump)
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < 16) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const PAPER = '#F2EEE3';
// a picture on a paper card (for drawings with a transparent background)
const paperPic = (name, x, y, w, h, parent) => pic(name, x, y, w, parent, { h, fit: 'contain', css: 'background:' + PAPER + ';padding:0' });

// ================= 0 · HOOK — the white gloves (When the Cat's Away title card, 1929) =================
{
  const k = 0, sv = svgLayer(group(0, T1(k), fx));
  tg(k, 0.0);
  const f = full('catsaway', 0, T1(k) + 0.3, { x: 0.2, y: 0.66, z: 1.7, cx: 180, cy: 330, shade: 0.35, free: true });
  camTo(f, 0, { z: 1.8 }, W(k, 7).s - 0.3, 'none');
  scribble(sv, 113, 390, 46, 42, W(k, 5).s - 0.1, { width: 3.5 });
  camTo(f, W(k, 7).s - 0.2, { x: 0.5, y: 0.5, z: 1.0, cy: 320 }, 0.9, 'expo.inOut'); cue(W(k, 7).s - 0.15, 'whoosh', 0.4);
  tl.to(sv, { opacity: 0, duration: 0.25 }, W(k, 7).s - 0.25);
  sayN(k, 0, 3, { y: 136, size: 26, bg: true, hero: { 1: 32, 2: 32 } });
  sayN(k, 4, 6, { y: 190, size: 30, bg: true, hero: { 5: 40, 6: 40 } });
  say(k, 7, 7, { y: 430, size: 34, bg: true, hero: { 7: 42 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 1 · 1927 — the story starts with a RABBIT, not a mouse =================
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  ghost('1927', -10, 170, 150, T0(k), T1(k) - 0.3, g);
  const yr = word('1927', 0, 226, 76, W(k, 2).s - 0.05, { ltr: true, css: 'left:0;right:0;text-align:center' });
  count(yr, 1900, 1927, W(k, 2).s - 0.05, 1.3, v => String(Math.round(v)));
  // two tall ears draw themselves (a rabbit, not a mouse)
  path(sv, 'M160 352 C 140 300, 138 262, 150 246 C 162 262, 172 300, 172 352', W(k, 7).s - 0.15, 0.45, { width: 3 });
  path(sv, 'M188 352 C 190 300, 200 262, 214 250 C 222 266, 214 304, 200 352', W(k, 7).s + 0.05, 0.45, { width: 3 });
  path(sv, 'M150 352 C 150 392, 210 392, 210 352', W(k, 7).s + 0.25, 0.4, { width: 3 });
  say(k, 0, 6, { y: 128, size: 22, hero: {}, out: W(k, 7).s - 0.25 });
  say(k, 7, 9, { y: 420, size: 30, hero: { 7: 38 } });
  tl.to(yr, { y: -30, opacity: 0, duration: 0.3 }, W(k, 7).s - 0.3);
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 2 · Walt Disney drew a rabbit called Oswald — and he became a star (Trolley Troubles poster, 1927) =================
{
  const k = 2, g = group(T0(k) - 0.15, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const p = pic('trolley', 116, 216, 128, g);   // portrait poster, own ratio
  enter(p, T0(k) - 0.1, { x: 120, opacity: 0, rotationY: -25 }, 0.7); cue(T0(k), 'whoosh', 0.35); sweep(p, W(k, 5).s);
  tl.to(p, { scale: 1.05, duration: SC[k].dur, ease: 'none' }, T0(k) + 0.6);
  // stars burst around the poster on "star"
  [[86, 196], [276, 222], [70, 330], [290, 340]].forEach(([x, y], j) => path(sv, 'M' + x + ' ' + (y - 10) + ' L' + (x + 3) + ' ' + (y - 3) + ' L' + (x + 10) + ' ' + y + ' L' + (x + 3) + ' ' + (y + 3) + ' L' + x + ' ' + (y + 10) + ' L' + (x - 3) + ' ' + (y + 3) + ' L' + (x - 10) + ' ' + y + ' L' + (x - 3) + ' ' + (y - 3) + ' Z', W(k, 7).s - 0.1 + j * 0.08, 0.3, { width: 2.4 }));
  cue(W(k, 7).s, 'shimmer', 0.35);
  say(k, 0, 5, { y: 124, size: 22, hero: { 5: 30 } });
  tag('Trolley Troubles · 1927', 0, 428, W(k, 5).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  say(k, 6, 7, { y: 464, size: 28, hero: { 7: 36 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 3 · Early 1928: to New York to renew the contract =================
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const cal = el('div', 'cal', '<div class="h">فبراير</div><div class="d" dir="ltr">1928</div><div class="y">نيويورك</div>', 'left:150px;top:194px;width:170px;height:200px', g);
  cal.querySelector('.d').style.fontSize = '54px';
  enter(cal, T0(k) + 0.05, { rotationX: -95, z: -200, opacity: 0, transformOrigin: '50% 0%' }, 1.0, 'back.out(1.3)'); cue(T0(k) + 0.3, 'impact', 0.4);
  // a dashed route from the west coast to New York, drawn right → left onto a contract
  path(sv, 'M140 280 C 110 250, 80 250, 66 296', W(k, 3).s - 0.1, 0.7, { width: 2.5, dash: '4 6' });
  const doc = el('div', 'card', '<svg width="64" height="80" viewBox="0 0 64 80"><rect x="2" y="2" width="60" height="76" rx="6" fill="#F4FBF6"/><path d="M12 18 H52 M12 30 H52 M12 42 H40 M12 62 C 20 54, 26 70, 34 60 S 46 58, 52 62" stroke="#0B1410" stroke-width="3" fill="none" stroke-linecap="round"/></svg>', 'left:34px;top:300px;width:64px;height:80px', g);
  enter(doc, W(k, 5).s - 0.1, { y: 20, opacity: 0, rotation: -8 }, 0.5, 'back.out(1.8)'); cue(W(k, 5).s, 'pop', 0.35);
  say(k, 0, 2, { y: 124, size: 26, hero: { 1: 32, 2: 32 } });
  say(k, 3, 6, { y: 420, size: 26, hero: { 6: 34 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 4 · The distributor wanted him to take LESS money =================
{
  const k = 4, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  // three coin stacks that shrink, right → left
  const stacks = [];
  [[214, 6], [164, 5], [114, 4]].forEach(([x, n], j) => {
    const s = el('div', '', '', 'position:absolute;left:' + x + 'px;top:' + (380 - n * 22) + 'px;width:40px;height:' + (n * 22) + 'px;transform-origin:50% 100%', g);
    for (let i = 0; i < n; i++) el('i', '', '', 'position:absolute;left:0;right:0;bottom:' + (i * 22) + 'px;height:18px;border-radius:50%;background:#9BFFC2;box-shadow:0 3px 0 #1F6B49', s);
    enter(s, T0(k) + 0.05 + j * 0.08, { y: 30, opacity: 0 }, 0.5, 'back.out(1.6)'); stacks.push(s);
  });
  stacks.forEach((s, j) => tl.to(s, { scaleY: 0.45, duration: 0.6, ease: 'expo.inOut' }, W(k, 6).s - 0.15 + j * 0.06));
  path(sv, 'M290 236 L290 330 M276 316 L290 332 L304 316', W(k, 6).s - 0.1, 0.45, { width: 3.4, color: '#FF6B6B' }); cue(W(k, 6).s, 'impact', 0.35);
  say(k, 0, 3, { y: 128, size: 26, hero: { 1: 32 } });
  say(k, 4, 6, { y: 410, size: 30, hero: { 6: 40 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 5 · He took most of his animators, and the rabbit belonged to Universal =================
{
  const k = 5, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  // a row of drawn animators (simple figures) walk off to the left; one stays
  const figs = [];
  for (let i = 0; i < 6; i++) {
    const x = 70 + i * 40, f = el('div', '', '<svg width="26" height="44" viewBox="0 0 26 44"><circle cx="13" cy="8" r="7" fill="none" stroke="#9BFFC2" stroke-width="2.6"/><path d="M2 44 C 2 26, 24 26, 24 44" fill="none" stroke="#9BFFC2" stroke-width="2.6"/></svg>', 'position:absolute;left:' + x + 'px;top:206px;width:26px;height:44px', g);
    enter(f, T0(k) + 0.05 + (5 - i) * 0.05, { y: 14, opacity: 0 }, 0.4); figs.push(f);
  }
  figs.slice(0, 5).forEach((f, j) => tl.to(f, { x: -260, opacity: 0, duration: 0.8, ease: 'power2.in' }, W(k, 1).s + j * 0.07));
  cue(W(k, 1).s, 'whoosh', 0.35);
  // the Universal ad for Oswald (Universal Weekly, Dec 1929) — "the rabbit belongs to Universal"
  const p = pic('fd28', 106, 198, 148, g);
  enter(p, W(k, 3).s - 0.15, { x: 100, opacity: 0, rotationY: -25 }, 0.6); cue(W(k, 3).s, 'whoosh-soft', 0.3);
  tl.to(figs[5], { opacity: 0, duration: 0.2 }, W(k, 3).s - 0.2);
  tag('The Film Daily · 1928', 0, 384, W(k, 5).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  say(k, 0, 2, { y: 128, size: 26, hero: { 2: 32 } });
  say(k, 3, 6, { y: 432, size: 24, hero: { 6: 32 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 6 · He lost his star and his team, and took the train home looking for a new hero =================
{
  const k = 6, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  path(sv, 'M0 344 H360', T0(k), 0.5, { width: 2 });
  path(sv, 'M0 352 H360', T0(k) + 0.1, 0.5, { width: 1.2, dash: '6 8' });
  // a 1920s locomotive (drawn) crosses right → left
  const tr = el('div', '', '<svg width="190" height="96" viewBox="0 0 190 96"><g fill="none" stroke="#9BFFC2" stroke-width="3" stroke-linejoin="round"><path d="M6 70 H186 V36 H140 V14 H176 V36 M140 36 H60 V48 H20 L6 70"/><path d="M36 48 V24 H52 V48"/><rect x="150" y="20" width="18" height="12"/></g><g fill="#0B2219" stroke="#9BFFC2" stroke-width="3"><circle cx="40" cy="78" r="12"/><circle cx="90" cy="78" r="12"/><circle cx="140" cy="78" r="12"/><circle cx="172" cy="80" r="9"/></g></svg>', 'position:absolute;left:400px;top:252px;width:190px;height:96px', g);
  tl.fromTo(tr, { x: 0 }, { x: -480, duration: SC[k].dur - 0.4, ease: 'none', immediateRender: true }, T0(k) + 0.1);
  for (let i = 0; i < 4; i++) { const p = el('i', '', '', 'position:absolute;left:432px;top:236px;width:20px;height:20px;border-radius:50%;background:rgba(155,255,194,0.25)', g); tl.fromTo(p, { x: 0, y: 0, scale: 0.5, opacity: 0.8 }, { x: -380 - i * 20, y: -60, scale: 2.2, opacity: 0, duration: SC[k].dur - 0.4, ease: 'none', immediateRender: true }, T0(k) + 0.3 + i * 0.4); }
  cue(T0(k) + 0.2, 'whoosh-soft', 0.3);
  say(k, 0, 2, { y: 128, size: 26, hero: { 1: 32, 2: 32 } });
  say(k, 3, 8, { y: 400, size: 24, hero: { 7: 32, 8: 32 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 7 · With his partner Ub Iwerks they drew a new mouse: MICKEY (Steamboat Willie, 1928) =================
{
  const k = 7;
  tg(k);
  const f = full('sw4', T0(k) - 0.25, T1(k) + 0.3, { x: 0.32, y: 0.5, z: 1.0, cx: 180, cy: 310, shade: 0.45 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.4, { x: 0.3, z: 1.12 }, SC[k].dur - 0.4, 'sine.inOut');
  say(k, 0, 3, { y: 136, size: 24, bg: true, hero: { 3: 30 } });
  tag('Walt Disney · Ub Iwerks', 24, 384, W(k, 3).s, TX, { ltr: true });
  say(k, 4, 7, { y: 428, size: 28, bg: true, hero: { 7: 40 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); flash(T1(k) - 0.1, '#FFFFFF');
}

// ================= 8 · But look at Mickey in his first film… NO GLOVES (zoom into the bare black hand on the wheel) =================
{
  const k = 8, sv = svgLayer(group(T0(k), T1(k), fx));
  tg(k);
  const f = full('sw3', T0(k) - 0.2, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 1.0, cx: 180, cy: 300, shade: 0.4 });
  clipIn(f, T0(k) - 0.2, [40, 200, 280, 240, 16], 0.7);
  camTo(f, W(k, 1).s, { x: 0.33, y: 0.55, z: 1.3, cx: 110, cy: 300 }, 1.2, 'expo.inOut'); cue(W(k, 1).s + 0.1, 'whoosh', 0.35);
  scribble(sv, 110, 300, 50, 46, W(k, 6).s - 0.1, { width: 3.5, color: '#FF6B6B' });
  say(k, 0, 5, { y: 136, size: 24, bg: true, hero: { 2: 30 } });
  tag('Steamboat Willie · 1928', 24, 392, W(k, 4).s, TX, { ltr: true });
  say(k, 6, 7, { y: 432, size: 32, bg: true, hero: { 6: 40, 7: 40 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); flash(T1(k) - 0.1);
}

// ================= 9-10 · Black-and-white film: the black hand vanishes on the black body → white gloves =================
{
  const g = group(T0(9) - 0.15, T1(10) + 0.1), sv = svgLayer(g);
  // a film frame (grey, b/w) with an abstract black body and a black hand crossing over it
  const fr = el('div', 'card', '<svg width="220" height="190" viewBox="0 0 220 190"><rect x="0" y="0" width="220" height="190" rx="10" fill="#CFCFC8"/><g fill="#2A2A28">' + [10, 40, 70, 100, 130, 160].map(y => '<rect x="6" y="' + y + '" width="9" height="16" rx="2"/><rect x="205" y="' + y + '" width="9" height="16" rx="2"/>').join('') + '</g><ellipse cx="110" cy="112" rx="52" ry="62" fill="#111"/><path class="arm" d="M150 70 C 175 92, 150 116, 116 118" stroke="#111" stroke-width="10" fill="none" stroke-linecap="round"/><circle class="hand" cx="110" cy="118" r="17" fill="#111" stroke="#111" stroke-width="3"/></svg>', 'left:70px;top:216px;width:220px;height:190px', g);
  enter(fr, T0(9) - 0.1, { x: 110, opacity: 0, rotationY: -25 }, 0.7); cue(T0(9), 'whoosh', 0.35);
  const hand = fr.querySelector('.hand');
  // 9: the hand is there… and gone (it melts into the body)
  tl.fromTo(hand, { attr: { fill: '#5A5A58' } }, { attr: { fill: '#111' }, duration: 0.6, ease: 'power2.inOut', immediateRender: false }, W(9, 5).s - 0.1);
  tl.fromTo(fr, { x: 0 }, { x: 4, duration: 0.08, yoyo: true, repeat: 5, ease: 'none', immediateRender: false }, W(9, 5).s + 0.4);
  // 10: white glove
  tl.to(hand, { attr: { fill: '#FFFFFF' }, duration: 0.35, ease: 'power2.out' }, W(10, 4).s - 0.05); cue(W(10, 4).s, 'pop', 0.45);
  tl.fromTo(hand, { scale: 1, svgOrigin: '110 118' }, { scale: 1.35, svgOrigin: '110 118', duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false }, W(10, 4).s);
  scribble(sv, 180, 334, 34, 32, W(10, 7).s - 0.1, { width: 3 }); cue(W(10, 7).s, 'shimmer', 0.3);
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(10) - 0.15);
}
{ const k = 9; tg(k); say(k, 0, 2, { y: 128, size: 26, hero: { 1: 30, 2: 30 } }); say(k, 3, 8, { y: 432, size: 24, hero: { 5: 32 } }); }
{ const k = 10; tg(k); say(k, 0, 5, { y: 124, size: 21, hero: { 4: 27, 5: 27 } }); tag('The Opry House · 1929', 0, 424, W(k, 6).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%)' }); say(k, 6, 8, { y: 460, size: 26, hero: { 8: 32 } }); whip(T1(k) - 0.1); }

// ================= 11 · Walt: "We didn't want him to have mouse hands — we wanted him more human" =================
{
  const k = 11, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  say(k, 0, 1, { y: 132, size: 26, hero: { 0: 32 } });
  const q = el('div', 'card holder tw', '<div class="twh"><i class="av"></i><div><b>والت ديزني</b><span>عن ميكي ماوس</span></div></div><div class="twf" dir="ltr">Encyclopedia of Walt Disney\'s Animated Characters</div>', 'left:30px;top:200px;width:300px;height:240px', g);
  enter(q, T0(k) + 0.1, { y: 30, scale: 0.92, opacity: 0 }, 0.5);
  say(k, 2, 5, { x: 18, w: 264, y: 62, size: 22, hero: { 5: 28 }, parent: q });
  say(k, 6, 8, { x: 18, w: 264, y: 130, size: 24, hero: { 8: 30 }, parent: q });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 12 · And Oswald? Gone for 78 years (Universal's Oswald, 1929) =================
{
  const k = 12;
  tg(k);
  const f = full('uw29', T0(k) - 0.25, T1(k) + 0.3, { x: 0.3, y: 0.86, z: 1.0, cx: 180, cy: 300, shade: 0.82 });
  clipIn(f, T0(k) - 0.25, [104, 186, 152, 202, 12], 0.7);
  camTo(f, T0(k) + 0.4, { z: 1.12 }, SC[k].dur - 0.4, 'none');
  say(k, 0, 0, { y: 136, size: 30, bg: true, hero: { 0: 36 } });
  const n = word('0', 0, 236, 96, W(k, 3).s - 0.1, { ltr: true, css: 'left:0;right:0;text-align:center' });
  count(n, 0, 78, W(k, 3).s - 0.1, 1.2); cue(W(k, 3).s, 'tick', 0.3);
  say(k, 1, 5, { y: 424, size: 26, bg: true, hero: { 2: 32 } });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 13 · Until Disney brought him back in 2006, with a strange deal =================
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const cal = el('div', 'cal', '<div class="h">فبراير</div><div class="d" dir="ltr">2006</div><div class="y">ديزني ↔ NBC</div>', 'left:95px;top:184px;width:170px;height:200px', g);
  cal.querySelector('.d').style.fontSize = '54px';
  enter(cal, T0(k) + 0.05, { rotationX: -95, z: -200, opacity: 0, transformOrigin: '50% 0%' }, 1.0, 'back.out(1.3)'); cue(T0(k) + 0.3, 'impact', 0.4);
  tl.fromTo(cal, { rotationY: 0 }, { rotationY: 10, duration: 3, ease: 'sine.inOut', immediateRender: false }, T0(k) + 1);
  say(k, 0, 3, { y: 124, size: 26, hero: { 2: 32 } });
  say(k, 4, 8, { y: 420, size: 26, hero: { 8: 34 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 14 · Traded for a sportscaster: Al Michaels! (a microphone and the rabbit swap places) =================
{
  const k = 14, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const mic = el('div', 'card', '<svg width="96" height="150" viewBox="0 0 96 150"><g fill="none" stroke="#9BFFC2" stroke-width="4" stroke-linecap="round"><rect x="28" y="6" width="40" height="70" rx="20"/><path d="M14 56 C 14 100, 82 100, 82 56 M48 96 V128 M26 132 H70"/><path d="M36 26 H60 M36 40 H60 M36 54 H60" stroke-width="2.4"/></g></svg>', 'left:226px;top:214px;width:96px;height:150px', g);
  enter(mic, T0(k) + 0.05, { y: 30, opacity: 0, rotation: 10 }, 0.6, 'back.out(1.6)');
  const rab = paperPic('oswald', 40, 214, 110, 140, g);
  enter(rab, T0(k) + 0.2, { y: 30, opacity: 0, rotation: -10 }, 0.6, 'back.out(1.6)');
  // the swap: they trade places along two arcs
  const sw = W(k, 0).s + 0.1;
  tl.to(mic, { x: -186, duration: 0.8, ease: 'expo.inOut' }, sw); tl.to(rab, { x: 186, duration: 0.8, ease: 'expo.inOut' }, sw); cue(sw, 'whoosh', 0.4);
  path(sv, 'M250 208 C 220 188, 140 188, 110 208 M120 198 L110 208 L124 212', sw, 0.5, { width: 2.6, out: T1(k) - 0.3 });
  path(sv, 'M110 380 C 140 410, 220 410, 250 380 M236 374 L250 380 L240 392', sw + 0.15, 0.5, { width: 2.6, out: T1(k) - 0.3 });
  tag('Al Michaels · ABC → NBC', 0, 426, W(k, 4).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%)' });
  say(k, 0, 2, { y: 128, size: 26, hero: { 1: 32 } });
  say(k, 3, 5, { y: 462, size: 26, hero: { 4: 34, 5: 34 } });
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); whip(T1(k) - 0.1);
}

// ================= 15 · THE LESSON — losing a rabbit made the most famous mouse in the world =================
{
  const k = 15, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const a = paperPic('oswald', 208, 214, 100, 128, g);
  enter(a, T0(k) + 0.05, { x: 60, opacity: 0, rotationY: -20 }, 0.6);
  tl.to(a, { opacity: 0.45, filter: 'grayscale(1)', duration: 0.5 }, W(k, 3).s - 0.1);
  const b = pic('sw3', 36, 220, 140, g);
  enter(b, W(k, 3).s - 0.1, { x: -60, opacity: 0, rotationY: 20 }, 0.6);
  path(sv, 'M200 280 H184 M192 272 L184 280 L192 288', W(k, 3).s, 0.35, { width: 2.8 });
  say(k, 0, 2, { y: 124, size: 26, hero: { 2: 32 } });
  say(k, 3, 6, { y: 410, size: 28, hero: { 4: 36, 5: 36 } }); cue(W(k, 4).s, 'riser', 0.3);
  tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); flash(T1(k) - 0.1);
}

// ================= 16 · YOUR CALL — Mickey or Oswald? =================
{
  const k = 16, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const m = pic('sw4', 196, 222, 128, g, { h: 128, fit: 'cover', pos: '22% 50%' });
  enter(m, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const o = paperPic('oswald', 36, 222, 128, 128, g);
  enter(o, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  scribble(sv, 260, 286, 78, 78, W(k, 1).s, { width: 3 });
  scribble(sv, 100, 286, 78, 78, W(k, 3).s, { width: 3 });
  sayN(k, 0, 3, { y: 128, size: 26, hero: { 1: 32, 3: 32 } });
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
