// Why SpongeBob is SQUARE: Stephen Hillenburg, marine biology teacher (1980s), comic "The Intertidal Zone" with a round
// "Bob the Sponge" (a real sea sponge), then square like a kitchen sponge because it looked funny; "SpongeBoy" was a mop
// trademark -> SpongeBob ("sponge" kept so kids wouldn't think cheese); the pitch (Hawaiian shirt, terrarium, Hawaiian
// music, "pretty amazing"); 1 May 1999; Squidward = octopus with six limbs ("just simpler"). Engine 6, 14 Dec 2026.
// Safe zones: nothing above y 124 but the brand row; text right edge <= 300 below y 320; text tops <= 486.
const fade = (node, t, d) => tl.fromTo(node, { opacity: 0 }, { opacity: 1, duration: d || 0.3, ease: 'power2.out', immediateRender: true }, t);
const fadeOut = (node, t, d) => tl.to(node, { opacity: 0, duration: d || 0.3, ease: 'power2.in' }, t);
const tag = (text, x, y, t, parent, o) => { o = o || {}; const n = el('div', 'tagx', esc(text), 'left:' + x + 'px;top:' + y + 'px;' + (o.css || ''), parent || TX); if (o.ltr) n.setAttribute('dir', 'ltr'); fade(n, t, 0.25); if (o.out != null) fadeOut(n, o.out, 0.2); return n; };
const LAST = 16;
const tg = (k, a, b) => { const g = textGroup(k, a, b); if (k < LAST) tl.to(g, { opacity: 0, duration: 0.25, ease: 'power2.in' }, T1(k) - 0.32); return g; };
const RED = '#FF6B6B', GOLD = '#FFC93C', YEL = '#FFE14D';
const flat = p => { const s = p.querySelector('.sweep'); if (s) s.remove(); return p; };
const sprite = (name, x, y, w, parent, o) => flat(pic(name, x, y, w, parent, Object.assign({ flat: true, fit: 'contain' }, o || {})));
const year = (text, y, t, size, o) => word(text, 0, y, size || 58, t, Object.assign({ ltr: true, kash: false, css: 'left:0;right:0;text-align:center' }, o || {}));
const quote = (html, x, y, w, h, parent, size, color) => el('div', 'card tw', '<div dir="ltr" style="position:absolute;left:10px;right:10px;top:50%;transform:translateY(-50%);text-align:center;line-height:1.3;font-size:' + (size || 20) + 'px;font-weight:800;color:' + (color || '#EFF7F1') + '">' + html + '</div>', 'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent);
const svgBox = (inner, x, y, w, h, parent, vb) => el('div', '', '<svg width="' + w + '" height="' + h + '" viewBox="' + (vb || ('0 0 ' + w + ' ' + h)) + '">' + inner + '</svg>', 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px', parent);
const end = (k, g, how, color) => { tl.to(g, { opacity: 0, duration: 0.3 }, T1(k) - 0.15); if (how === 'flash') flash(T1(k) - 0.1, color); else whip(T1(k) - 0.1); };

// ================= 0 · HOOK — why is SpongeBob square? a real sponge isn't! =================
{
  const k = 0, g = group(0, T1(k) + 0.1), sv = svgLayer(g);
  tg(k, 0.0);
  const s = sprite('sb', 196, 222, 128, g);   // ~174 high (222..396)
  tl.fromTo(s, { rotation: -4, scale: 1.04 }, { rotation: 3, scale: 1, duration: T1(k), ease: 'power1.out', immediateRender: true }, 0);
  const r = pic('seasponge', 40, 230, 112, g, { fit: 'cover', css: 'border-radius:18px' });   // 149 high (230..379)
  enter(r, W(k, 4).s - 0.15, { x: -40, opacity: 0, rotationY: -30 }, 0.55); cue(W(k, 4).s, 'pop', 0.3);
  const ne = word('≠', 150, 276, 44, W(k, 6).s - 0.1, { ltr: true, kash: false, w: 46, css: 'text-align:center;color:' + RED });
  bracket(sv, 190, 216, 140, 186, W(k, 3).s, { color: '#9BFFC2' });
  say(k, 0, 3, { y: 126, size: 27, hero: { 3: 36 } });
  say(k, 4, 7, { y: 440, size: 26, hero: { 7: 34 } });
  end(k, g, 'whip');
}

// ================= 1 · Stephen Hillenburg, a marine biology teacher =================
{
  const k = 1, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const h = pic('hill', 112, 214, 136, g, { fit: 'cover' });   // ~171 high (214..385)
  enter(h, T0(k) + 0.05, { x: 50, opacity: 0, rotationY: 25 }, 0.6); sweep(h, W(k, 2).s);
  tag('Stephen Hillenburg', 0, 394, W(k, 1).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%);font-size:14px' });
  // little waves for "marine"
  path(sv, 'M40 300 q12 -10 24 0 t24 0 t24 0', W(k, 5).s, 0.6, { width: 3, color: '#9BFFC2' });
  path(sv, 'M262 330 q12 -10 24 0 t24 0 t24 0', W(k, 6).s, 0.6, { width: 3, color: '#9BFFC2' });
  say(k, 0, 2, { y: 128, size: 28, hero: { 2: 35 } });
  say(k, 3, 6, { y: 440, size: 26, hero: { 5: 33 } });
  end(k, g, 'flash');
}

// ================= 2 · The 1980s: a comic book to teach people about the sea =================
{
  const k = 2, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const y = year('1980s', 200, T0(k) + 0.05, 46);
  const book = svgBox('<path d="M80 18 C60 6 26 6 6 14 V106 C26 98 60 98 80 110 C100 98 134 98 154 106 V14 C134 6 100 6 80 18 Z" fill="#EFF7F1"/><path d="M80 18 V110" stroke="#0B2219" stroke-width="3"/><g stroke="#2F6B52" stroke-width="3" fill="none"><path d="M20 40 q8 -6 16 0 t16 0 t16 0"/><path d="M20 58 q8 -6 16 0 t16 0 t16 0"/><path d="M94 40 h44 M94 56 h44 M94 72 h30"/></g>', 100, 262, 160, 116, g);
  enter(book, W(k, 2).s - 0.15, { y: 30, opacity: 0, rotationX: 50 }, 0.6, 'back.out(1.4)'); cue(W(k, 2).s, 'pop', 0.3);
  tag('The Intertidal Zone', 0, 384, W(k, 3).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%);font-size:14px' });
  say(k, 0, 3, { y: 128, size: 26, hero: { 3: 33 } });
  say(k, 4, 8, { y: 440, size: 25, hero: { 8: 32 } });
  end(k, g, 'whip');
}

// ================= 3 · Its hero: "Bob the Sponge", round with sunglasses =================
{
  const k = 3, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const c = pic('comic', 40, 214, 280, g, { fit: 'cover' });   // ~209 high (214..423)
  enter(c, T0(k) + 0.05, { scale: 0.7, opacity: 0, rotation: -3 }, 0.6, 'back.out(1.4)');
  tl.to(c, { scale: 1.08, duration: T1(k) - T0(k), ease: 'none', transformOrigin: '25% 45%' }, T0(k) + 0.6);
  const [cx, cy] = at(c, 0.25, 0.42);
  scribble(sv, cx, cy, 48, 50, W(k, 4).s, { width: 3, color: GOLD });
  say(k, 0, 3, { y: 128, size: 27, hero: { 3: 34 } });
  say(k, 4, 6, { y: 440, size: 28, hero: { 4: 35 }, bg: true });
  end(k, g, 'flash');
}

// ================= 4 · That's a REAL sea sponge — scientifically correct (full-bleed) =================
{
  const k = 4;
  tg(k);
  const f = full('seasponge', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.45, z: 1.0, cx: 180, cy: 320, shade: 0.5 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.3, { x: 0.52, y: 0.4, z: 1.35, shade: 0.45 }, T1(k) - T0(k), 'power1.inOut');
  tag('✓ Aplysina fistularis', 0, 300, W(k, 5).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%);font-size:15px' });
  say(k, 0, 4, { y: 130, size: 26, hero: { 4: 33 }, bg: true });
  say(k, 5, 6, { y: 440, size: 30, hero: { 5: 38 }, bg: true });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 5 · Then he drew him square, like a kitchen sponge (shape morph) =================
{
  const k = 5, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const sp = el('div', '', '', 'position:absolute;left:115px;top:226px;width:130px;height:130px;border-radius:50%;background:' + YEL + ';box-shadow:0 18px 36px rgba(0,0,0,0.45)', g);
  enter(sp, T0(k) + 0.05, { scale: 0.4, opacity: 0 }, 0.5, 'back.out(1.6)');
  tl.to(sp, { borderRadius: '10px', width: 150, left: 105, height: 112, top: 236, duration: 0.5, ease: 'back.out(1.8)' }, W(k, 2).s - 0.1); cue(W(k, 2).s, 'pop', 0.35);
  const holes = svgBox('<g fill="#D9B400"><circle cx="24" cy="24" r="7"/><circle cx="70" cy="18" r="5"/><circle cx="118" cy="30" r="8"/><circle cx="44" cy="62" r="5"/><circle cx="96" cy="70" r="7"/><circle cx="130" cy="86" r="4"/><circle cx="20" cy="94" r="5"/></g>', 105, 236, 150, 112, g);
  fade(holes, W(k, 2).s + 0.2, 0.3);
  const scrub = el('div', '', '', 'position:absolute;left:105px;top:348px;width:150px;height:28px;border-radius:0 0 10px 10px;background:#2E9E5B;box-shadow:0 10px 20px rgba(0,0,0,0.35)', g);
  enter(scrub, W(k, 4).s - 0.1, { y: 20, opacity: 0 }, 0.45, 'back.out(1.6)'); cue(W(k, 4).s, 'pop', 0.3);
  say(k, 0, 2, { y: 128, size: 30, hero: { 2: 38 } });
  say(k, 3, 5, { y: 440, size: 28, hero: { 5: 35 } });
  end(k, g, 'whip');
}

// ================= 6 · "It looked funny, and fit his personality exactly" =================
{
  const k = 6, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const s = sprite('sb', 112, 212, 136, g);   // ~185 high (212..397)
  enter(s, T0(k) + 0.05, { y: 60, opacity: 0, scale: 0.6 }, 0.6, 'back.out(1.8)'); cue(T0(k) + 0.1, 'pop', 0.3);
  tl.to(s, { y: -14, duration: 0.2, yoyo: true, repeat: 3, ease: 'power2.out' }, W(k, 2).s);
  tag('“it looked so funny”', 0, 404, W(k, 2).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%);font-size:14px' });
  bracket(sv, 100, 204, 160, 200, W(k, 4).s, { color: '#9BFFC2' });
  say(k, 0, 2, { y: 128, size: 30, hero: { 2: 37 } });
  say(k, 3, 5, { y: 452, size: 26, hero: { 5: 33 } });
  end(k, g, 'flash', YEL);
}

// ================= 7 · His first name was SpongeBoy =================
{
  const k = 7, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const q = quote('SpongeBoy <span style="color:#9BFFC2">Ahoy!</span>', 50, 236, 260, 76, g, 28);
  enter(q, W(k, 3).s - 0.15, { scale: 0.6, opacity: 0, rotation: -3 }, 0.5, 'back.out(1.7)'); cue(W(k, 3).s, 'pop', 0.35);
  tag('أول اسم للمسلسل', 0, 326, W(k, 3).s + 0.2, TX, { css: 'left:50%;transform:translateX(-50%);font-size:15px' });
  say(k, 0, 2, { y: 130, size: 32, hero: { 1: 39 } });
  say(k, 3, 4, { y: 440, size: 32, hero: { 4: 40 } });
  end(k, g, 'whip');
}

// ================= 8 · Twist: Nickelodeon's lawyers — the name belonged to a MOP =================
{
  const k = 8, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const q = quote('SpongeBoy', 40, 214, 150, 54, g, 22);
  enter(q, T0(k) + 0.05, { opacity: 0, x: 30 }, 0.4);
  path(sv, 'M46 242 L184 240', W(k, 6).s, 0.35, { width: 4, color: RED });
  const mop = svgBox('<path d="M50 4 V120" stroke="#C9A36B" stroke-width="8" stroke-linecap="round"/><rect x="22" y="116" width="56" height="16" rx="5" fill="#8FA3B0"/><g stroke="#EFF7F1" stroke-width="6" stroke-linecap="round"><path d="M28 134 L18 190"/><path d="M38 134 L32 194"/><path d="M50 134 L50 196"/><path d="M62 134 L68 194"/><path d="M72 134 L82 190"/></g>', 222, 206, 100, 200, g);
  enter(mop, W(k, 7).s - 0.2, { y: -40, opacity: 0, rotation: 20 }, 0.6, 'bounce.out'); cue(W(k, 7).s, 'impact', 0.4);
  tl.to(mop, { rotation: -8, duration: 0.15, yoyo: true, repeat: 3, ease: 'sine.inOut', transformOrigin: '50% 0%' }, W(k, 7).s + 0.5);
  const tm = word('™', 80, 290, 48, W(k, 6).s - 0.05, { ltr: true, kash: false, w: 60, css: 'text-align:center;color:' + GOLD });
  say(k, 0, 4, { y: 128, size: 25, hero: { 4: 32 } });
  say(k, 5, 7, { y: 440, size: 28, hero: { 7: 36 } });
  end(k, g, 'flash', RED);
}

// ================= 9 · So: SpongeBob — kept "sponge" so nobody thinks he's cheese =================
{
  const k = 9, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const q = quote('Sponge<span style="color:#2EE86B">Bob</span>', 70, 200, 220, 64, g, 30);
  enter(q, W(k, 1).s - 0.15, { scale: 0.6, opacity: 0, rotation: 3 }, 0.5, 'back.out(1.7)'); cue(W(k, 1).s, 'pop', 0.35);
  const ch = svgBox('<path d="M8 100 L150 100 L150 44 L8 84 Z" fill="#FFC93C"/><path d="M8 84 L150 44 L120 20 Z" fill="#FFE38A"/><g fill="#D99A1E"><circle cx="40" cy="92" r="6"/><circle cx="100" cy="80" r="9"/><circle cx="132" cy="64" r="5"/></g>', 100, 290, 160, 108, g);
  enter(ch, W(k, 8).s - 0.2, { x: 40, opacity: 0 }, 0.45);
  path(sv, 'M110 296 L250 392 M250 296 L110 392', W(k, 9).s, 0.4, { width: 5, color: RED }); cue(W(k, 9).s, 'impact', 0.35);
  say(k, 3, 9, { y: 440, size: 22, hero: { 5: 27, 9: 30 } });
  end(k, g, 'whip');
}

// ================= 10 · The pitch: a Hawaiian shirt and a tank full of the characters =================
{
  const k = 10, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const shirt = svgBox('<path d="M40 8 L14 22 L2 54 L24 62 L28 46 L28 128 L112 128 L112 46 L116 62 L138 54 L126 22 L100 8 C92 22 48 22 40 8 Z" fill="#2EA8C8"/><g fill="#FF8FB1"><circle cx="50" cy="60" r="9"/><circle cx="90" cy="88" r="10"/><circle cx="62" cy="108" r="7"/><circle cx="100" cy="44" r="6"/></g><g fill="#FFE14D"><circle cx="50" cy="60" r="3"/><circle cx="90" cy="88" r="3"/></g><path d="M40 8 L70 40 L100 8" fill="none" stroke="#0B2219" stroke-width="3"/>', 196, 230, 140, 132, g);
  enter(shirt, W(k, 3).s - 0.15, { x: 50, opacity: 0, rotation: 8 }, 0.55, 'back.out(1.5)'); cue(W(k, 3).s, 'pop', 0.3);
  const tank = el('div', '', '', 'position:absolute;left:26px;top:236px;width:150px;height:118px;border-radius:10px;border:3px solid rgba(155,255,194,0.8);background:linear-gradient(180deg,rgba(46,168,200,0.25),rgba(46,168,200,0.55));overflow:hidden', g);
  enter(tank, W(k, 6).s - 0.15, { y: 40, opacity: 0 }, 0.5, 'back.out(1.4)'); cue(W(k, 6).s, 'pop', 0.3);
  sprite('sb', 22, 40, 54, tank);
  sprite('squid', 92, 12, 40, tank);
  say(k, 0, 4, { y: 128, size: 25, hero: { 4: 32 } });
  say(k, 5, 8, { y: 440, size: 25, hero: { 6: 32 } });
  end(k, g, 'flash');
}

// ================= 11 · Hawaiian music, and the executive: "pretty amazing" =================
{
  const k = 11, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const notes = svgBox('<g fill="#9BFFC2"><path d="M14 60 V14 L48 6 V50" fill="none" stroke="#9BFFC2" stroke-width="5" stroke-linejoin="round"/><ellipse cx="8" cy="62" rx="10" ry="8"/><ellipse cx="42" cy="52" rx="10" ry="8"/><path d="M90 50 V12" stroke="#9BFFC2" stroke-width="5"/><ellipse cx="84" cy="52" rx="10" ry="8"/></g>', 130, 214, 110, 72, g);
  enter(notes, T0(k) + 0.05, { y: 20, opacity: 0 }, 0.5);
  tl.to(notes, { y: -6, duration: 0.4, yoyo: true, repeat: 5, ease: 'sine.inOut' }, T0(k) + 0.5);
  const q = quote('“pretty <span style="color:#2EE86B">amazing</span>”', 50, 300, 260, 64, g, 26);
  enter(q, W(k, 5).s - 0.15, { scale: 0.6, opacity: 0, rotation: -3 }, 0.5, 'back.out(1.7)'); cue(W(k, 5).s, 'pop', 0.35);
  tag('Eric Coleman · Nickelodeon', 0, 372, W(k, 5).s + 0.2, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%);font-size:13px' });
  say(k, 0, 2, { y: 128, size: 29, hero: { 2: 35 } });
  say(k, 3, 6, { y: 440, size: 28, hero: { 6: 36 } });
  end(k, g, 'whip');
}

// ================= 12 · First episode: 1 May 1999 =================
{
  const k = 12, g = group(T0(k) - 0.1, T1(k) + 0.1);
  tg(k);
  const tv = el('div', '', '', 'position:absolute;left:90px;top:220px;width:180px;height:136px;border-radius:18px;border:6px solid #EFF7F1;background:radial-gradient(circle at 50% 40%,#3BB7E0,#0E5A7A);overflow:hidden;box-shadow:0 16px 30px rgba(0,0,0,0.45)', g);
  enter(tv, T0(k) + 0.05, { scale: 0.5, opacity: 0 }, 0.55, 'back.out(1.5)'); cue(T0(k) + 0.1, 'pop', 0.3);
  const s = sprite('sb', 56, 14, 70, tv);   // ~95 high
  enter(s, W(k, 2).s - 0.1, { y: 100, opacity: 0 }, 0.5, 'back.out(1.6)');
  const d = word('1 · 5 · 1999', 0, 370, 34, W(k, 3).s - 0.1, { ltr: true, kash: false, css: 'left:0;right:0;text-align:center;color:#2EE86B' });
  say(k, 0, 2, { y: 128, size: 32, hero: { 1: 39 } });
  say(k, 3, 4, { y: 440, size: 28, hero: { 4: 34 } });
  end(k, g, 'flash');
}

// ================= 13 · Squidward isn't a squid: an octopus with only six limbs =================
{
  const k = 13, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const s = sprite('squid', 236, 206, 84, g);   // ~195 high (206..401)
  enter(s, T0(k) + 0.05, { x: 50, opacity: 0 }, 0.5);
  const o = pic('octo', 34, 250, 170, g, { fit: 'cover', css: 'border-radius:14px' });   // ~129 high (250..379)
  enter(o, W(k, 4).s - 0.15, { x: -40, opacity: 0, rotationY: -25 }, 0.55); cue(W(k, 4).s, 'pop', 0.3); sweep(o, W(k, 4).s + 0.4);
  tag('octopus', 0, 388, W(k, 4).s + 0.2, TX, { ltr: true, css: 'left:119px;transform:translateX(-50%);font-size:14px' });
  const six = word('6', 170, 186, 52, W(k, 5).s - 0.1, { ltr: true, kash: false, w: 50, css: 'text-align:center;color:#2EE86B' });
  say(k, 0, 3, { y: 128, size: 26, hero: { 1: 32 } });
  say(k, 4, 7, { y: 440, size: 27, hero: { 4: 34, 5: 34 } });
  end(k, g, 'whip');
}

// ================= 14 · Why? "Six is simpler to animate" — 8 legs → 6 =================
{
  const k = 14, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const n = word('8', 140, 214, 80, T0(k) + 0.1, { ltr: true, kash: false, w: 80, css: 'text-align:center;color:#EFF7F1' });
  const legs = [];
  for (let i = 0; i < 8; i++) { const x = 64 + i * 33; legs.push(path(sv, 'M' + x + ' 316 q' + (i % 2 ? 10 : -10) + ' 30 0 60 q' + (i % 2 ? -10 : 10) + ' 14 6 18', T0(k) + 0.2 + i * 0.06, 0.4, { width: 6, color: '#9BFFC2' })); }
  tl.to([legs[0], legs[7]], { opacity: 0.15, duration: 0.3 }, W(k, 4).s);
  path(sv, 'M52 330 L84 390 M84 330 L52 390', W(k, 4).s, 0.3, { width: 4, color: RED });
  path(sv, 'M282 330 L314 390 M314 330 L282 390', W(k, 4).s + 0.1, 0.3, { width: 4, color: RED });
  count(n, 8, 6, W(k, 4).s, 0.5); tl.to(n, { color: '#2EE86B', duration: 0.2 }, W(k, 4).s); cue(W(k, 4).s, 'impact', 0.35);
  tag('“just simpler”', 0, 404, W(k, 5).s, TX, { ltr: true, css: 'left:50%;transform:translateX(-50%);font-size:14px' });
  say(k, 0, 3, { y: 128, size: 28, hero: { 0: 36 } });
  say(k, 4, 6, { y: 446, size: 28, hero: { 5: 35 } });
  end(k, g, 'flash', '#2EE86B');
}

// ================= 15 · PAYOFF — a deliberate science "mistake" became the sea's most famous face (full-bleed) =================
{
  const k = 15;
  tg(k);
  const f = full('stock', T0(k) - 0.25, T1(k) + 0.3, { x: 0.5, y: 0.35, z: 1.25, cx: 180, cy: 300, shade: 0.35 });
  iris(f, T0(k) - 0.25, 180, 300, 0.7);
  camTo(f, T0(k) + 0.3, { x: 0.5, y: 0.45, z: 1.0, shade: 0.4 }, T1(k) - T0(k), 'power1.inOut');
  cue(W(k, 5).s, 'impact', 0.4);
  say(k, 0, 3, { y: 130, size: 26, hero: { 1: 33 }, bg: true });
  say(k, 4, 7, { y: 440, size: 27, hero: { 5: 35 }, bg: true });
  fadeOut(f.L, T1(k) - 0.1, 0.3); whip(T1(k) - 0.1);
}

// ================= 16 · YOUR CALL — SpongeBob or Squidward? =================
{
  const k = 16, g = group(T0(k) - 0.1, T1(k) + 0.1), sv = svgLayer(g);
  tg(k);
  const a = sprite('sb', 196, 236, 112, g);   // ~152 high (236..388)
  enter(a, T0(k) + 0.05, { x: 60, opacity: 0 }, 0.5);
  const b = sprite('squid', 72, 214, 72, g);   // ~168 high (214..382)
  enter(b, T0(k) + 0.15, { x: -60, opacity: 0 }, 0.5);
  tag('سبونج بوب', 0, 398, W(k, 4).s - 0.1, g, { css: 'left:252px;transform:translateX(-50%);font-size:15px' });
  tag('سكويدوارد', 0, 398, W(k, 6).s - 0.1, g, { css: 'left:108px;transform:translateX(-50%);font-size:15px' });
  scribble(sv, 252, 312, 70, 88, W(k, 4).s, { width: 3, color: '#2EE86B' });
  scribble(sv, 108, 300, 56, 96, W(k, 6).s, { width: 3, color: GOLD });
  say(k, 0, 6, { y: 128, size: 25, hero: { 4: 30, 6: 30 } });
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
