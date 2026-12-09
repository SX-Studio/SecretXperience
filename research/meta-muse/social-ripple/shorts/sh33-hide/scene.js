/* Short 33: "You hide the real you." — Demon Slayer S3 E10 "Love Hashira Mitsuri Kanroji" (manga ch. 123–124). At 17 her marriage meeting was
   called off: 君と結婚できるのなんて、熊か猪か牛くらいでしょう ("No one could ever marry you but a bear, a boar, or a cow"), and the man shuddered at
   her hair colour. 髪は染め粉で黒くした。食べたいのをぐっとこらえた。力も弱いふりをした。 ("I dyed my hair black. I stifled my urge to eat. And I pretended
   to be weak.") A man then wanted to marry her and she asked herself: 私は私じゃないふりするの？ ("Am I going to pretend to be someone I'm not?").
   Ubuyashiki: 自分の強さを誇りなさい ("Take pride in your own strength").
   Newheiser & Barreto (2014): people with a concealable stigmatised identity preferred to hide it in social interactions, but hiding reduced
   their feeling of belonging (through feeling inauthentic and disclosing less). Rule 21: her pink-and-green hair is on screen from frame 0 and
   named in the final line. */
(function () {
  const K = SHORT({ keys: { hide: 1, Mitsuri: 1, suitor: 1, "bear,": 1, "boar,": 1, cow: 1, marry: 1, dyed: 1, pink: 1, "black,": 1, ate: 1, "less,": 1, acted: 1, "weak.": 1, hid: 1, part: 1, belonged: 1, not: 1, "more.": 1, "Corps,": 1, master: 1, pride: 1, "strength.": 1, "hair:": 1, "green,": 1, no: 1, "dye.": 1 },
    noCap: ["k1", "kv"], capStyle: "big", capY: 1560, fix: { k2: { 1: "Slayer's" }, k4: { 4: "hid" }, k5: { 5: "Corps,", 10: "her:" }, k6: { 4: "hair:" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), D2 = DS2(K, N), D3 = DS3(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const tR = W("k6", 9) + 0.3, PINK = "#F6A6C4", GREEN = "#A4DA62";
  const HP = { hair: "#F6A6C4", hairSh: "#E07FA8", backCol: "#F6A6C4", backGrad: [[0, "#F6A6C4"], [0.6, "#F6A6C4"], [1, "#A4DA62"]], hairHi: "#FFE0EC", braids: H.designs.mitsuri.braids, longHair: H.designs.mitsuri.longHair, brow: H.designs.mitsuri.brow };
  H.designs.mitsuri17 = Object.assign({}, H.designs.mitsuriOmiai, HP); H.designs.mitsuriDyed = Object.assign({}, H.designs.mitsuriOmiai, { longHair: { len: 236, w: 38, stops: [[0, "#1C181E"], [1, "#2A242C"]] } });
  const GR = { air: 0, lift: 0, root: 0, drop: 0 }, STAND = Object.assign({ torso: 0, head: 0, lL: 0, kL: 0, lR: 0, kR: 0, aL: 6, eL: -10, aR: -6, eR: 10, bL: 0, bR: 0 }, GR), SLUMP = Object.assign({}, STAND, { torso: 7, head: 16, aL: 10, eL: -4, aR: -10, eR: 4 });
  const bubble = (p, x, y, w, h, lines, size, tail, font) => { el("path", { d: `M${x + tail - 26},${y + h / 2 - 4} l26,44 l26,-44 Z`, fill: "#FFFDF6", stroke: INKC, "stroke-width": 6, "stroke-linejoin": "round" }, p); D2.card(p, x, y, w, h, "#FFFDF6");
    el("rect", { x: x + tail - 22, y: y + h / 2 - 9, width: 44, height: 8, fill: "#FFFDF6" }, p); lines.forEach((s, i) => D2.txt(p, s, x, y + size * 0.34 + (i - (lines.length - 1) / 2) * size * 1.08, size, INKC, font || "Caveat")); };
  const sky = (y, top, bot) => { el("rect", { x: -700, y: y + top, width: 2500, height: bot - top, fill: "#FFE6EE" }, ink); el("rect", { x: -700, y: y + bot - 320, width: 2500, height: 320, fill: "#F9C9D8" }, ink); };
  // ---------- B0: frame 0: Mitsuri, the Love Hashira, pink hair turning green at the tips
  const Y0 = Y(0); sky(Y0, -1900, 1100); N.burst(540, Y0 - 560, 150, 1500, 22, "#F7A6C4", 0.3);
  const g0 = hero(ink, "mitsuri", 540, Y0 + 400, 1.9, -1); g0.turn(0, 0, 0).face(0, "smile").key(0, "stand", 0).face(S("k2"), "grin").face(W("k2", 5), "sad");
  const tSc = W("k2", 5) - 0.08; N.plate(540, Y0 - 900, "MITSURI", S("k2") + 0.05, { size: 76, sub: "the Love Hashira", until: tSc });
  const hookOn = (t) => t < S("k2") - 0.03 || t >= tR, c0 = ink.childNodes.length; N.band(Y0, ["YOU HIDE", 150], ["THE REAL YOU.", 160], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(c0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: the marriage meeting at 17; then the three things she hid
  const Y1 = Y(1), FL1 = Y1 + 330; DSK.room(ink, 540, Y1 - 60, 1700, 2100);
  el("path", { d: `M200,${Y1 - 1000} H880 L860,${Y1 - 900} H220 Z`, fill: "#0D0D0D", opacity: 0.92 }, ink); L.pop(ink, "MARRIAGE MEETING · AGE 17", 540, Y1 - 928, 56, S("k2") + 0.5, "#F2C230", "Anton", false);
  const mA = el("g", {}, ink), mB = el("g", {}, ink), tDye = W("k3", 5) - 0.05; N.ups.push((t) => { mA.setAttribute("display", t < tDye ? "inline" : "none"); mB.setAttribute("display", t >= tDye ? "inline" : "none"); });
  const m17 = hero(mA, "mitsuri17", 300, FL1, 1.3, -1); m17.turn(0, 0.45, 0).face(0, "smile").key(0, "stand", 0).face(W("k2", 10), "wow").face(W("k2", 15), "sad").cry(W("k2", 17), tDye).key(W("k2", 17), SLUMP, 0.4).turn(S("k3"), 0, 0.3);
  const mD = hero(mB, "mitsuriDyed", 300, FL1, 1.3, -1); mD.turn(0, 0, 0).face(0, "sad").key(0, SLUMP, 0).face(W("k3", 9), "tired").key(W("k3", 9), Object.assign({}, SLUMP, { torso: 12, head: 22 }), 0.35);
  const su = N.win(tSc, S("k3") - 0.05), sx = 830; el("path", { d: `M${sx - 120},${FL1} Q${sx - 150},${FL1 - 330} ${sx - 70},${FL1 - 420} L${sx + 70},${FL1 - 420} Q${sx + 150},${FL1 - 330} ${sx + 120},${FL1} Z`, fill: "#2E3440", stroke: INKC, "stroke-width": 6 }, su); el("circle", { cx: sx, cy: FL1 - 510, r: 82, fill: "#2E3440", stroke: INKC, "stroke-width": 6 }, su); el("path", { d: `M${sx - 44},${FL1 - 420} L${sx},${FL1 - 350} L${sx + 44},${FL1 - 420}`, fill: "none", stroke: "#8A93A6", "stroke-width": 8 }, su);
  const sb = N.win(W("k2", 7) - 0.05, S("k3") - 0.05); bubble(sb, 540, Y1 - 640, 880, 330, ["“ONLY A BEAR, A BOAR OR A COW", "COULD MARRY YOU.”", "", ""], 58, 250, "Anton"); L.pop(sb, "君と結婚できるのなんて、", 540, Y1 - 600, 40, W("k2", 7) + 0.1, "#3B2A22", "Patrick Hand", false); L.pop(sb, "熊か猪か牛くらいでしょう。", 540, Y1 - 548, 40, W("k2", 7) + 0.14, "#3B2A22", "Patrick Hand", false);
  const li = [["DYED HER HAIR BLACK", W("k3", 5) - 0.05], ["ATE LESS", W("k3", 7) - 0.05], ["ACTED WEAK", W("k3", 10) - 0.05]], lw = N.win(S("k3"), S("k4") - 0.08);
  li.forEach(([s, at], i) => { const g = el("g", { opacity: 0 }, lw), y = Y1 - 640 + i * 150; el("path", { d: `M440,${y - 62} H1010 L990,${y + 52} H420 Z`, fill: "#0D0D0D", opacity: 0.92 }, g); D2.txt(g, "✓", 480, y + 22, 64, RED, "Anton"); const tx = D2.txt(g, s, 530, y + 20, 50, "#FFFDF6", "Anton"); tx.setAttribute("text-anchor", "start"); N.ups.push((t) => g.setAttribute("opacity", t >= at ? 1 : 0)); });
  L.pop(lw, "SHE HID IT:", 682, Y1 - 762, 60, S("k3"), INKC, "Anton", false, -2);
  const mo2 = N.win(W("k3", 6) - 0.1, S("k4") - 0.08), px = 760, py = FL1 - 230; el("path", { d: `M${px - 170},${py + 30} H${px + 170} V${py + 56} H${px - 170} Z M${px - 140},${py + 56} V${py + 228} M${px + 140},${py + 56} V${py + 228}`, fill: "#6B4A32", stroke: INKC, "stroke-width": 8 }, mo2); el("ellipse", { cx: px, cy: py, rx: 150, ry: 34, fill: "#F4F1EA", stroke: INKC, "stroke-width": 6 }, mo2); [-70, 0, 70].forEach((dx) => { el("ellipse", { cx: px + dx, cy: py - 34, rx: 40, ry: 30, fill: "#F7B6CC", stroke: INKC, "stroke-width": 5 }, mo2); el("path", { d: `M${px + dx - 34},${py - 30} Q${px + dx},${py - 2} ${px + dx + 34},${py - 30} L${px + dx + 30},${py - 16} Q${px + dx},${py + 6} ${px + dx - 30},${py - 16} Z`, fill: "#6FA05A", stroke: INKC, "stroke-width": 4 }, mo2); });
  const xx = el("path", { d: `M${px - 110},${py - 120} L${px + 110},${py + 30} M${px + 110},${py - 120} L${px - 110},${py + 30}`, stroke: RED, "stroke-width": 20, "stroke-linecap": "round", opacity: 0 }, mo2); N.ups.push((t) => xx.setAttribute("opacity", t >= W("k3", 7) - 0.05 ? 1 : 0));
  // ---------- B2: the experiments: hiding a part of yourself and the feeling of belonging
  const Y2 = Y(2); N.floor(Y2 - 150);
  L.pop(ink, "Newheiser & Barreto, 2014 · Journal of Experimental Social Psychology", 540, Y2 - 900, 32, S("k4") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "HIDE IT OR SHOW IT?", 540, Y2 - 790, 92, S("k4") - 0.06, INKC, "Anton", false, -2);
  const mo = mk(ink, "mo", 280, Y2 - 250, 0.62, S("k4") + 0.1); mo.face(0, "sad"); const rue = mk(ink, "rue", 800, Y2 - 250, 0.62, S("k4") + 0.2); rue.face(0, "grin");
  bubble(N.win(W("k4", 4) - 0.05, S("kv") - 0.08), 280, Y2 - 640, 300, 90, ["“I'm fine.”"], 50, 0); bubble(N.win(W("k4", 8) - 0.05, S("kv") - 0.08), 800, Y2 - 640, 330, 90, ["“This is me.”"], 50, 0);
  L.pop(ink, "HID IT", 280, Y2 - 190, 50, W("k4", 4), INKC, "Anton", false); L.pop(ink, "SHOWED IT", 800, Y2 - 190, 50, W("k4", 8), INKC, "Anton", false);
  L.pop(ink, "“I BELONG HERE”", 540, Y2 - 100, 56, W("k4", 11) - 0.05, INKC, "Anton", false);
  [[280, 100, "#8E97AA"], [800, 270, RED]].forEach(([x, h, col], i) => { const r = el("rect", { x: x - 80, y: Y2 + 300, width: 160, height: 0, rx: 10, fill: col, stroke: INKC, "stroke-width": 5 }, ink), at = W("k4", 11) + i * 0.25; N.ups.push((t) => { const hh = h * ease(clamp((t - at) / 0.45, 0, 1)); r.setAttribute("height", hh.toFixed(0)); r.setAttribute("y", (Y2 + 300 - hh).toFixed(0)); r.setAttribute("opacity", t >= at ? 1 : 0); }); });
  el("path", { d: `M120,${Y2 + 302} H960`, stroke: INKC, "stroke-width": 6, "stroke-linecap": "round" }, ink);
  const ev = N.win(W("k4", 14) - 0.05, S("kv") - 0.08); el("rect", { x: 378, y: Y2 + 50, width: 324, height: 190, rx: 16, fill: "#0D0D0D", transform: `rotate(-4 540 ${Y2 + 145})` }, ev); L.pop(ev, "LESS,", 540, Y2 + 132, 70, W("k4", 14), "#FFFDF6", "Anton", "slap", -4); L.pop(ev, "NOT MORE.", 540, Y2 + 208, 70, W("k4", 15), "#F2C230", "Anton", false, -4);
  L.pop(ink, "bars show the direction of the result, not exact numbers", 540, Y2 - 720, 32, W("k4", 11), L.GREY, "Patrick Hand", false);
  // ---------- B3: her question; the Corps; the master's answer; the hair
  const Y3 = Y(3), FL3 = Y3 + 620, tJoin = S("k5") + 0.15; sky(Y3, -1500, 1100); N.burst(540, Y3 - 180, 150, 1500, 22, "#F7A6C4", 0.3);
  const rm = N.win(S("kv") - 0.2, tJoin); const rg = DSK.room(rm, 540, Y3 - 60, 1700, 2400); el("rect", { x: -400, y: Y3 - 1300, width: 1900, height: 2500, fill: "#1A1430", opacity: 0.35 }, rm);
  const qA = el("g", {}, ink), qB = el("g", {}, ink); N.ups.push((t) => { qA.setAttribute("display", t < tJoin ? "inline" : "none"); qB.setAttribute("display", t >= tJoin ? "inline" : "none"); });
  const md3 = hero(qA, "mitsuriDyed", 540, FL3, 1.5, -1); md3.turn(0, 0, 0).face(0, "sad").key(0, SLUMP, 0).face(W("kv", 4), "determined").key(W("kv", 4), STAND, 0.4);
  const m3 = hero(qB, "mitsuri", 540, FL3, 1.5, -1); m3.turn(0, 0, 0).face(0, "determined").key(0, "stand", 0).sword(0, false, false).face(W("k5", 11), "wow").face(W("k5", 14), "grin").key(W("k5", 14), "pray", 0.35).cry(W("k5", 14), S("k6")).key(S("k6") - 0.2, STAND, 0.25).face(S("k6"), "smile");
  const th = N.win(S("kv") - 0.03, tJoin); bubble(th, 540, Y3 - 760, 960, 330, ["“AM I GOING TO PRETEND", "TO BE SOMEONE I'M NOT?”", ""], 70, 0, "Anton"); L.pop(th, "私は私じゃないふりするの？", 540, Y3 - 650, 44, S("kv") + 0.1, "#3B2A22", "Patrick Hand", false);
  X.flash(tJoin, { col: "#FFE0EC" });
  const jn = N.win(tJoin, W("k5", 9) - 0.05); el("path", { d: `M-200,${Y3 - 900} H1300 V${Y3 - 720} L-200,${Y3 - 690} Z`, fill: "#0D0D0D", opacity: 0.92 }, jn); L.pop(jn, "DEMON SLAYER CORPS", 540, Y3 - 760, 100, tJoin, PINK, "Anton", "slap", -1);
  const ms = N.win(W("k5", 9) - 0.05, S("k6") - 0.05); bubble(ms, 540, Y3 - 800, 940, 330, ["“TAKE PRIDE IN", "YOUR OWN STRENGTH.”", ""], 74, 330, "Anton"); L.pop(ms, "自分の強さを誇りなさい。", 540, Y3 - 690, 44, W("k5", 11), "#3B2A22", "Patrick Hand", false); L.pop(ms, "THE CORPS' MASTER", 760, Y3 - 990, 46, W("k5", 9), "#3B2A22", "Anton", false, 2);
  const lb = N.win(S("k6") + 0.1, tR), slab = (x, y, w, h, at) => { const r = el("rect", { x: x - w / 2, y, width: w, height: h, rx: 14, fill: "#0D0D0D", opacity: 0 }, lb); N.ups.push((t) => r.setAttribute("opacity", t >= at ? 0.92 : 0)); };
  slab(300, Y3 - 350, 220, 92, W("k6", 5)); L.pop(lb, "PINK", 300, Y3 - 280, 68, W("k6", 5), PINK, "Anton", "pop", -3); L.arrow(lb, 400, Y3 - 300, 470, Y3 - 280, W("k6", 5) + 0.05, { color: PINK, w: 8 });
  slab(820, Y3 + 20, 230, 92, W("k6", 7)); L.pop(lb, "GREEN", 820, Y3 + 90, 68, W("k6", 7), GREEN, "Anton", "pop", 3); L.arrow(lb, 740, Y3 + 125, 672, Y3 + 150, W("k6", 7) + 0.05, { color: GREEN, w: 8 });
  slab(280, Y3 + 70, 280, 100, W("k6", 8) - 0.1); L.pop(lb, "NO DYE.", 280, Y3 + 148, 76, W("k6", 8) - 0.1, "#FFFDF6", "Anton", "slap", -2);
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("k2") - 0.05, 540, Y0 - 560, 1.25, -2, 1], [W("k2", 3), 540, Y0 - 540, 1.32, 1],
    [tSc, 540, Y1 - 180, 1.0, 0, 1], [W("k2", 7) - 0.05, 560, Y1 - 220, 1.04, 1], [W("k2", 10), 540, Y1 - 200, 1.05, -1], [W("k2", 15), 540, Y1 - 190, 1.08, 1],
    [S("k3") - 0.05, 560, Y1 - 200, 1.0, 0, 1], [tDye, 540, Y1 - 220, 1.05, -1], [W("k3", 7) - 0.05, 580, Y1 - 190, 1.04, 1], [W("k3", 10) - 0.05, 540, Y1 - 200, 1.07, -1],
    [S("k4") - 0.1, 540, Y2 - 300, 1.0, 0, 1], [W("k4", 4), 520, Y2 - 330, 1.05, -1], [W("k4", 11) - 0.1, 540, Y2 - 160, 1.0, 1], [W("k4", 14) - 0.05, 540, Y2 - 140, 1.05, -1],
    [S("kv") - 0.1, 540, Y3 - 200, 1.0, 0, 1], [W("kv", 4), 540, Y3 - 260, 1.08, 1], [tJoin, 540, Y3 - 180, 1.0, 0, 1], [W("k5", 9) - 0.05, 540, Y3 - 260, 1.04, -1], [W("k5", 14), 540, Y3 - 280, 1.1, 1],
    [S("k6") - 0.05, 540, Y3 - 60, 1.24, 0, 1], [W("k6", 5) - 0.05, 540, Y3 - 40, 1.3, -1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "chime", at: 0.0, gain: -14 }, { type: "pop", at: S("k2") + 0.05, gain: -8 }, { type: "pop", at: W("k2", 7), gain: -8 }, { type: "thud", at: W("k2", 10), gain: -10 }, { type: "thud", at: W("k2", 12), gain: -10 }, { type: "thud", at: W("k2", 15), gain: -9 }, { type: "drop", at: W("k2", 17) + 0.1, gain: -10 },
      { type: "slap", at: tDye, gain: -8 }, { type: "slap", at: W("k3", 7) - 0.05, gain: -8 }, { type: "slap", at: W("k3", 10) - 0.05, gain: -8 },
      { type: "pop", at: W("k4", 4), gain: -8 }, { type: "pop", at: W("k4", 8), gain: -8 }, { type: "blip", at: W("k4", 11), gain: -9 }, { type: "slap", at: W("k4", 14), gain: -7 },
      { type: "heart", at: S("kv"), gain: -8 }, { type: "slap", at: tJoin, gain: -7 }, { type: "pop", at: W("k5", 9), gain: -8 }, { type: "chime", at: W("k5", 14), gain: -9 }, { type: "chime", at: W("k6", 5), gain: -9 }, { type: "chime", at: W("k6", 7), gain: -9 }, { type: "slap", at: W("k6", 8) - 0.1, gain: -8 }],
    punches: [{ t: W("k2", 10), z: 1.04 }, { t: W("k2", 12), z: 1.04 }, { t: W("k2", 15), z: 1.05 }, { t: tDye, z: 1.06 }, { t: W("k4", 14), z: 1.06 }, { t: tJoin, z: 1.07 }], shakes: [{ t: W("k2", 15), a: 6 }, { t: tJoin, a: 6 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick && DSK.tick(t); } });
})();
