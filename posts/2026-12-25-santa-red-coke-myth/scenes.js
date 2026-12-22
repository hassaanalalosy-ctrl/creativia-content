// Why Santa wears red — and why "Coca-Cola made him red" is half a myth.
// Moore's poem (1823) gave no colour; Nast dressed him in the flag (1863) and over ~30 years his coat turned red;
// red Santa on Puck's Christmas 1902 cover and in a White Rock ad (Life, 1923); Coca-Cola hired Haddon Sundblom in 1931
// (friend Lou Prentiss as model, then himself in a mirror) and ran his Santa until 1964. Engine 6, 22 Dec 2026.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = 14;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const RED = '#E8423F';
const year = (text, y, t, size, o) => word(text, 0, y, size || 58, t, Object.assign({ ltr: true, kash: false, css: 'left:0;right:0;text-align:center' }, o || {}));
const svgBox = (inner, x, y, w, h, parent, vb) => el('div', '', '<svg width="' + w + '" height="' + h + '" viewBox="' + (vb || ('0 0 ' + w + ' ' + h)) + '" style="overflow:visible">' + inner + '</svg>', 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent);
const end = (k, g, how, color) => { tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); if (how === 'flash') flash(T1(k) - 0.1, color); else whip(T1(k) - 0.1); };
const cut = (f, t) => { fadeOut(f.L, t, 0.3); whip(t); };
const plate = (k, a, b, o, br) => { const d = say(k, a, b, Object.assign({ bg: true }, o)); d.style.whiteSpace = 'nowrap'; const w = [...d.children]; (br || []).forEach(i => w[i].after(document.createElement('br'))); return d; };
const marks = g => { const v = svgLayer(g); v.parentElement.style.zIndex = 5; v.parentElement.style.transform = 'translateZ(1px)'; return v; };
const nosweep = p => { const s = p.querySelector('.sweep'); if (s) s.remove(); return p; };
const logo = (x, y, w, parent) => nosweep(pic('cokelogo', x, y, w, parent, { flat: true, fit: 'contain', css: 'background:rgba(8,12,10,0.92);border-radius:12px;box-shadow:0 0 0 2px rgba(232,66,63,0.5)' }));
const zoomIn = (p, pos, s) => { const i = p.querySelector('img'); i.style.transformOrigin = pos; i.style.transform = 'scale(' + s + ')'; return p; };

// ===== 0 · HOOK — why is Santa red? everyone says: Coca-Cola! =====
{
  const k = 0; tg(k, 0.0);
  const f = full('nast', 0, T1(k) + 0.3, { x: 0.6, y: 0.42, z: 1.35, cx: 180, cy: 300, shade: 0.35 });
  camTo(f, 0, { x: 0.55, y: 0.5, z: 1.05, shade: 0.45 }, T1(k), 'power1.inOut');
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX);
  const l = logo(70, 318, 220, H); enter(l, W(k, 7).s - 0.12, { scale: 2.2, opacity: 0, rotation: -8, filter: 'blur(10px)' }, 0.45, 'back.out(1.6)'); cue(W(k, 7).s, 'impact', 0.5);
  plate(k, 0, 4, { y: 112, size: 28, hero: { 4: 38 } }, [2]);
  plate(k, 5, 6, { y: 440, size: 28 });
  cut(f, T1(k) - 0.1);
}
// ===== 1 · …but half of this story is wrong =====
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const l = logo(50, 220, 260, g); enter(l, T0(k) + 0.05, { scale: 0.8, opacity: 0 }, 0.45);
  const half = el('div', '', '', 'position:absolute;left:180px;top:220px;width:130px;height:82px;background:rgba(6,10,8,0.82);border-radius:0 12px 12px 0', g);
  tl.fromTo(half, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.4, ease: 'power3.out', immediateRender: true }, W(k, 3).s - 0.05); cue(W(k, 3).s, 'whoosh', 0.35);
  const st = svgBox('<rect x="4" y="4" width="152" height="60" rx="10" fill="rgba(8,12,10,0.92)" stroke="' + RED + '" stroke-width="5"/><text x="80" y="45" text-anchor="middle" font-family="Rubik" font-weight="800" font-size="34" fill="' + RED + '">غلط!</text>', 100, 324, 160, 68, g, '0 0 160 68');
  tl.fromTo(st, { scale: 2.6, opacity: 0, rotation: -22 }, { scale: 1, opacity: 1, rotation: -8, duration: 0.3, ease: 'power4.in', immediateRender: true }, W(k, 4).s - 0.28); cue(W(k, 4).s, 'impact', 0.55);
  say(k, 0, 2, { y: 112, size: 30 });
  say(k, 3, 4, { y: 440, size: 30, hero: { 4: 38 } });
  end(k, g, 'whip');
}
// ===== 2 · A poem in 1823 described him: old, plump, jolly =====
{
  const k = 2, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const p = pic('moore', 24, 206, 312, g); enter(p, T0(k) + 0.05, { x: 80, opacity: 0, rotation: 3 }, 0.6); sweep(p, W(k, 6).s);
  tl.to(p, { scale: 1.05, duration: T1(k) - T0(k) - 0.6, ease: 'none' }, T0(k) + 0.6);
  bracket(sv, 18, 200, 324, 232, W(k, 6).s - 0.05);
  const n = year('1823', 116, W(k, 1).s - 0.1, 48); count(n, 1800, 1823, W(k, 1).s, 1.1);
  plate(k, 6, 9, { y: 440, size: 25, hero: { 9: 32 } }, [1]);
  end(k, g, 'flash');
}
// ===== 3 · …but not one word about the colour of his clothes =====
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const cols = ['#C8A27A', '#2E8B57', RED], xs = [230, 140, 50];
  cols.forEach((c, i) => {
    const b = svgBox('<circle cx="40" cy="40" r="36" fill="' + c + '" stroke="#F4F7FA" stroke-width="3"/><text x="40" y="54" text-anchor="middle" font-family="Rubik" font-weight="800" font-size="38" fill="#F4F7FA">؟</text>', xs[i], 250, 80, 80, g, '0 0 80 80');
    enter(b, W(k, 4).s - 0.1 + i * 0.12, { y: 40, opacity: 0, scale: 0.5 }, 0.5, 'back.out(1.8)');
    tl.to(b, { y: -8, duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, W(k, 5).s + i * 0.1);
  });
  cue(W(k, 4).s, 'pop', 0.35);
  say(k, 0, 2, { y: 130, size: 32 });
  say(k, 3, 5, { y: 400, size: 30, hero: { 4: 38 } });
  end(k, g, 'whip');
}
// ===== 4 · 1863: Thomas Nast dressed him in the American flag (Harper's Weekly) =====
{
  const k = 4; tg(k);
  const f = full('camp', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.5, z: 0.78, cx: 180, cy: 300, shade: 0.3 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.45, { x: 0.56, y: 0.52, z: 0.95 }, W(k, 8).s - 0.4 - T0(k) - 0.45, 'none');
  camTo(f, W(k, 8).s - 0.4, { x: 0.66, y: 0.56, z: 2.3, shade: 0.2 }, 1.1, 'power2.inOut');
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX); const sv = svgLayer(H);
  scribble(sv, 180, 300, 70, 84, W(k, 9).s, {}); cue(W(k, 9).s, 'impact', 0.4);
  tag('Harper\'s Weekly · 1863', 0, 184, T0(k) + 0.2, H, { ltr: true, css: 'left:180px;transform:translateX(-50%)', out: W(k, 8).s });
  plate(k, 5, 7, { y: 112, size: 26, hero: { 7: 32 } });
  plate(k, 8, 10, { y: 446, size: 28, hero: { 9: 36 } });
  cut(f, T1(k) - 0.1);
}
// ===== 5 · He drew him for 30 years… until the coat became RED =====
{
  const k = 5, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const a = zoomIn(pic('camp', 206, 214, 124, g, { h: 170, pos: '66% 56%' }), '66% 56%', 3.2);
  const b = pic('nast', 30, 206, 148, g); enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  enter(b, W(k, 5).s - 0.15, { x: -60, opacity: 0, filter: 'blur(10px)' }, 0.6); sweep(b, W(k, 7).s);
  path(sv, 'M200 300 L184 300 M192 292 L184 300 L192 308', W(k, 4).s, 0.35, { width: 4 });
  tag('1863', 0, 404, T0(k) + 0.3, g, { ltr: true, css: 'left:268px;transform:translateX(-50%)' });
  tag('1881', 0, 404, W(k, 6).s, g, { ltr: true, css: 'left:104px;transform:translateX(-50%)' });
  cue(W(k, 7).s, 'impact', 0.45);
  say(k, 0, 2, { y: 112, size: 28, hero: { 1: 36 } });
  plate(k, 3, 7, { y: 446, size: 26, hero: { 7: 36 } });
  end(k, g, 'flash', RED);
}
// ===== 6 · Puck magazine, Christmas 1902: a red Santa on the cover =====
{
  const k = 6; tg(k);
  const f = full('puck', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.33, z: 1.7, cx: 180, cy: 300, shade: 0.3 });
  clipIn(f, T0(k) - 0.25, [110, 210, 140, 180, 14], 0.7);
  camTo(f, T0(k) + 0.45, { x: 0.47, y: 0.36, z: 1.95 }, W(k, 8).s - 0.2 - T0(k) - 0.45, 'none');
  camTo(f, W(k, 8).s - 0.2, { x: 0.5, y: 0.5, z: 0.72, shade: 0.4 }, 1.2, 'power2.inOut'); cue(W(k, 8).s, 'pop', 0.4);
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX);
  tag('Puck · 1902', 0, 184, T0(k) + 0.3, H, { ltr: true, css: 'left:180px;transform:translateX(-50%)' });
  plate(k, 0, 1, { y: 112, size: 28, hero: { 1: 34 } });
  plate(k, 6, 10, { y: 434, size: 26, hero: { 8: 34 } }, [1]);
  cut(f, T1(k) - 0.1);
}
// ===== 7 · 1923: another drinks company put him in red in its ad (White Rock, Life) =====
{
  const k = 7, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const p = pic('whiterock', 120, 196, 158, g); enter(p, T0(k) + 0.05, { y: 50, opacity: 0, rotation: -4 }, 0.6);
  tl.to(p, { scale: 1.04, duration: T1(k) - T0(k) - 0.6, ease: 'none' }, T0(k) + 0.6);
  const [bx, by] = at(p, 0.575, 0.66); scribble(sv, bx, by, 18, 30, W(k, 6).s, {}); cue(W(k, 6).s, 'pop', 0.3);
  tag('Life · 1923', 0, 300, T0(k) + 0.3, g, { ltr: true, css: 'left:20px' });
  plate(k, 5, 7, { y: 112, size: 26, hero: { 6: 32 } });
  plate(k, 8, 10, { y: 446, size: 26, hero: { 9: 34 } });
  end(k, g, 'whip');
}
// ===== 8 · That is 8 years BEFORE Coca-Cola =====
{
  const k = 8, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const w = pic('whiterock', 262, 188, 62, g); enter(w, T0(k) + 0.05, { y: 20, opacity: 0 }, 0.45);
  const l = logo(26, 238, 110, g); enter(l, W(k, 2).s - 0.1, { y: 20, opacity: 0 }, 0.45); cue(W(k, 2).s, 'pop', 0.3);
  path(sv, 'M293 300 L81 300', T0(k) + 0.25, 1.0, { width: 4 });
  path(sv, 'M293 292 L293 308 M81 292 L81 308', T0(k) + 0.25, 0.3, { width: 4 });
  tag('1923', 0, 322, T0(k) + 0.4, g, { ltr: true, css: 'left:293px;transform:translateX(-50%)' });
  tag('1931', 0, 322, W(k, 2).s, g, { ltr: true, css: 'left:81px;transform:translateX(-50%)' });
  const n = year('8', 352, W(k, 3).s - 0.1, 64, { css: 'left:130px;width:100px;text-align:center' }); count(n, 0, 8, W(k, 3).s, 0.8); cue(W(k, 4).s, 'impact', 0.45);
  say(k, 0, 2, { y: 112, size: 30 });
  say(k, 3, 4, { y: 456, size: 30, hero: { 4: 36 } });
  end(k, g, 'flash');
}
// ===== 9 · 1931: Coca-Cola asked Haddon Sundblom to paint him =====
{
  const k = 9, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const s = pic('sund', 90, 210, 180, g); enter(s, W(k, 8).s - 0.15, { x: 70, opacity: 0, rotation: 4 }, 0.6); sweep(s, W(k, 9).s + 0.2);
  tl.to(s, { y: -6, duration: 0.8, yoyo: true, repeat: 1, ease: 'sine.inOut' }, W(k, 10).s);
  const l = logo(105, 250, 150, g); enter(l, T0(k) + 0.1, { scale: 1.5, opacity: 0 }, 0.45, 'back.out(1.6)');
  tl.to(l, { opacity: 0, scale: 0.6, duration: 0.3, ease: 'power2.in' }, W(k, 8).s - 0.4);
  const n = year('1931', 120, T0(k) + 0.1, 56, { out: W(k, 5).s - 0.3 }); count(n, 1923, 1931, T0(k) + 0.2, 1.0);
  tag('Haddon Sundblom', 0, 372, W(k, 9).s, g, { ltr: true, css: 'left:180px;transform:translateX(-50%)' });
  say(k, 5, 7, { y: 112, size: 28, hero: { 5: 34 } });
  plate(k, 8, 10, { y: 446, size: 26 });
  end(k, g, 'whip');
}
// ===== 10 · He painted his friend, a retired salesman… then himself in the mirror =====
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  const ico = svgBox('<circle cx="50" cy="34" r="24" fill="none" stroke="' + MINT + '" stroke-width="4"/><path d="M10 120 C10 80 90 80 90 120" fill="none" stroke="' + MINT + '" stroke-width="4" stroke-linecap="round"/>', 130, 210, 100, 124, g, '0 0 100 124');
  enter(ico, W(k, 1).s - 0.1, { scale: 0.6, opacity: 0 }, 0.5, 'back.out(1.6)');
  const lt = tag('Lou Prentiss', 0, 344, W(k, 2).s, g, { ltr: true, css: 'left:180px;transform:translateX(-50%)' });
  tl.to([ico, lt], { opacity: 0, x: 40, duration: 0.3, ease: 'power2.in' }, W(k, 4).s - 0.1);
  const m = el('div', '', '', 'position:absolute;left:100px;top:200px;width:160px;height:196px;border-radius:50%;overflow:hidden;border:5px solid #C8A27A;box-shadow:0 0 24px rgba(155,255,194,0.35)', g);
  const im = el('img', '', null, 'width:100%;height:100%;object-fit:cover;object-position:50% 40%;transform:scaleX(-1)', m); im.src = IMG.sund.src;
  enter(m, W(k, 5).s - 0.1, { scaleX: 0, opacity: 0 }, 0.55, 'back.out(1.4)'); cue(W(k, 5).s, 'whoosh', 0.35);
  tl.fromTo(im, { opacity: 0.4 }, { opacity: 1, duration: 0.4, immediateRender: true }, W(k, 7).s); cue(W(k, 7).s, 'pop', 0.35);
  plate(k, 0, 3, { y: 112, size: 25, hero: { 1: 30 } });
  plate(k, 4, 7, { y: 436, size: 26, hero: { 7: 34 } }, [1]);
  end(k, g, 'flash');
}
// ===== 11 · For 33 years, Coca-Cola's Santa was in every magazine and billboard =====
{
  const k = 11; tg(k);
  const f = full('cokesta', T0(k) - 0.25, T1(k) + 0.3, { x: 0.22, y: 0.45, z: 1.0, cx: 180, cy: 300, shade: 0.45 });
  iris(f, T0(k) - 0.25, 180, 300, 0.75);
  camTo(f, T0(k) + 0.3, { z: 1.2, shade: 0.4 }, T1(k) - T0(k), 'power1.inOut');
  const H = el('div', 'holder', '', 'position:absolute;inset:0', TX);
  const n = el('div', 'solo hero bgp', '<span class="wi" dir="ltr">1931</span>', 'left:0;right:0;margin:auto;width:150px;text-align:center;top:112px;font-size:46px', H);
  fade(n, T0(k), 0.3); count(n, 1931, 1964, T0(k) + 0.2, W(k, 2).e - T0(k));
  plate(k, 3, 8, { y: 436, size: 24, hero: { 4: 30 } }, [1]);
  cut(f, T1(k) - 0.1);
}
// ===== 12 · PAYOFF — Coke didn't invent the red, but its version stuck in the world's head =====
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k); cue(T0(k), 'riser', 0.3);
  const row = [pic('whiterock', 250, 222, 86, g), pic('puck', 137, 222, 86, g), pic('nast', 24, 222, 86, g)];
  row.forEach((p, i) => enter(p, T0(k) + 0.05 + i * 0.12, { y: 40, opacity: 0 }, 0.5));
  tl.to(row, { opacity: 0, scale: 0.7, filter: 'blur(6px)', duration: 0.4, ease: 'power2.in', stagger: 0.05 }, W(k, 4).s - 0.1);
  const c = pic('cokesta', 85, 220, 190, g, { h: 186, pos: '22% 45%' });
  enter(c, W(k, 5).s - 0.1, { scale: 0.4, opacity: 0, rotation: -6 }, 0.7, 'back.out(1.4)');
  tl.to(c, { scale: 1.08, duration: 0.3, yoyo: true, repeat: 1 }, W(k, 8).s); cue(W(k, 8).s, 'impact', 0.5);
  plate(k, 0, 3, { y: 112, size: 25, hero: { 3: 32 } }, [1]);
  plate(k, 4, 10, { y: 434, size: 24, hero: { 8: 30 } }, [3]);
  end(k, g, 'whip');
}
// ===== 13 · THE LESSON — you don't have to invent the idea; repeat it better than anyone =====
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = marks(g); tg(k);
  tag('الدرس', 0, 120, T0(k) + 0.05, g, { css: 'left:180px;transform:translateX(-50%)' });
  say(k, 1, 4, { y: 190, size: 30, align: 'center' });
  say(k, 5, 9, { y: 300, size: 32, hero: { 6: 44 }, align: 'center' });
  [0, 1, 2].forEach(i => { const e = el('div', 'ghost', 'تكررها', 'left:0;right:0;text-align:center;top:' + (400 + i * 4) + 'px;font-size:40px', g); tl.fromTo(e, { opacity: 0, y: 0 }, { opacity: 0.18 - i * 0.05, y: 14 + i * 14, duration: 0.6, ease: 'power2.out', immediateRender: true }, W(k, 6).s + 0.1 + i * 0.12); });
  cue(W(k, 6).s, 'impact', 0.45);
  tl.fromTo(TX, { scale: 1 }, { scale: 1.05, duration: T1(k) - T0(k), ease: 'none', immediateRender: false }, T0(k));
  end(k, g, 'flash');
}
// ===== 14 · YOUR CALL — did you believe it? yes or no =====
{
  const k = 14, g = group(T0(k) - 0.1, T1(k) + 0.1); tg(k);
  const yes = svgBox('<circle cx="60" cy="60" r="54" fill="rgba(8,12,10,0.9)" stroke="' + MINT + '" stroke-width="4"/><text x="60" y="78" text-anchor="middle" font-size="46">👍</text>', 200, 240, 120, 120, g, '0 0 120 120');
  const no = svgBox('<circle cx="60" cy="60" r="54" fill="rgba(8,12,10,0.9)" stroke="' + RED + '" stroke-width="4"/><text x="60" y="78" text-anchor="middle" font-size="46">👎</text>', 40, 240, 120, 120, g, '0 0 120 120');
  enter(yes, W(k, 3).s - 0.12, { scale: 0.4, opacity: 0 }, 0.45, 'back.out(2)'); enter(no, W(k, 5).s - 0.12, { scale: 0.4, opacity: 0 }, 0.45, 'back.out(2)');
  word('اي', 0, 376, 30, W(k, 3).s, { kash: false, css: 'left:200px;width:120px;text-align:center', from: 1.3 });
  word('لا', 0, 376, 30, W(k, 5).s, { kash: false, hero: false, css: 'left:40px;width:120px;text-align:center', from: 1.3 });
  cue(W(k, 3).s, 'pop', 0.3); cue(W(k, 5).s, 'pop', 0.3);
  say(k, 0, 2, { y: 130, size: 32, hero: { 2: 38 } });
  tl.to(TX, { opacity: 0, filter: 'blur(6px)', duration: 0.35, ease: 'power2.in' }, T1(k) - 0.4);
  tl.to(g, { opacity: 0, duration: 0.35 }, T1(k) - 0.35);
}
// ================= 15 · END CARD =================
{
  const k = 15, g = group(T0(k) - 0.05, null);
  const b = el('div', 'endb', '<div class="ks">' + D.kreti.wave.replace(/width="\d+" height="\d+"/, 'width="170" height="170"') + '</div><div class="p">تابع كريتيفيا</div><div class="h2" dir="ltr">@creativia.mag</div><div class="n">كل يوم شي مبدع، الساعة 9 بالليل</div>', '', g);
  enter(b.querySelector('.ks'), T0(k), { scale: 0.2, opacity: 0, rotation: -12 }, 0.9, 'elastic.out(1,0.55)');
  tl.fromTo(b.querySelector('.ks'), { y: 0 }, { y: -5, duration: 0.6, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, T0(k) + 0.9);
  enter(b.querySelector('.p'), T0(k) + 0.4, { scaleX: 0.2, opacity: 0 }, 0.6); cue(T0(k) + 0.45, 'shimmer', 0.4);
  enter(b.querySelector('.h2'), T0(k) + 0.7, { y: 10, opacity: 0 }, 0.5);
  enter(b.querySelector('.n'), T0(k) + 1.0, { y: 10, opacity: 0 }, 0.5);
}
