/* Short 32: "You feel useless." — Demon Slayer S3 E8 "The Mu in Muichiro" (manga ch. 118). His twin Yuichiro: 無一郎の無は、無能の無 ("The mu in
   Muichiro means incompetence") and 無一郎の無は、無意味の無 ("…means meaningless"). The summer they were eleven a demon attacked; dying, Yuichiro
   said: 分かって…いたんだ。本当は…無一郎の…無は…無限の…無なんだ。 ("I've always known… the truth is… the mu in Muichiro… means infinity").
   "Hashira two months after picking up a sword": Uzui's line in Entertainment District E8 names nobody; the attribution to Muichiro is from
   reference sources. Rosenthal & Jacobson (1968): teachers were told that children picked at random (65 of 320) would "spurt"; after a year
   grade 1 gained 27.4 IQ points against 12.0 for classmates, grade 2 16.5 against 7.0; grades 3–6 showed no reliable difference.
   Rule 21: his name, with 無 boxed, is on screen from frame 0 and read again in the final line. */
(function () {
  const K = SHORT({ keys: { "useless.": 1, Muichiro: 1, twin: 1, mu: 1, "incompetent,": 1, "meaningless.": 1, demon: 1, "attacked.": 1, "Dying,": 1, brother: 1, "back.": 1, teachers: 1, "random,": 1, spurt: 1, "ahead.": 1, year: 1, youngest: 1, "had.": 1, meaningless: 1, "sword.": 1, Two: 1, months: 1, "Hashira.": 1, name: 1, "mu,": 1, "infinity.": 1 },
    noCap: ["m1", "mv"], capStyle: "big", capY: 1560, fix: { m2: { 2: "Muichiro", 11: "mu" }, m3: { 0: "Then", 3: "attacked.", 4: "Dying," }, m5: { 14: "Hashira." }, m6: { 3: "again:", 4: "mu," } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), D2 = DS2(K, N), D3 = DS3(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const tR = W("m6", 6) + 0.3, MINT = "#8FE6D8", GOLD = "#F2C230";
  const GR = { air: 0, lift: 0, root: 0, drop: 0 }, STAND = Object.assign({ torso: 0, head: 0, lL: 0, kL: 0, lR: 0, kR: 0, aL: 6, eL: -10, aR: -6, eR: 10, bL: 0, bR: 0 }, GR);
  const bubble = (p, x, y, w, h, lines, size, tail, font) => { el("path", { d: `M${x + tail - 26},${y + h / 2 - 4} l26,44 l26,-44 Z`, fill: "#FFFDF6", stroke: INKC, "stroke-width": 6, "stroke-linejoin": "round" }, p); D2.card(p, x, y, w, h, "#FFFDF6");
    el("rect", { x: x + tail - 22, y: y + h / 2 - 9, width: 44, height: 8, fill: "#FFFDF6" }, p); lines.forEach((s, i) => D2.txt(p, s, x, y + size * 0.34 + (i - (lines.length - 1) / 2) * size * 1.08, size, INKC, font || "Caveat")); };
  const woods = (y, fl, night) => { el("rect", { x: -700, y: y - 1100, width: 2500, height: fl - y + 1100, fill: night ? "#1B2B4B" : "#BFE3F2" }, ink); if (night) el("circle", { cx: 200, cy: y - 840, r: 84, fill: "#F4F1DC" }, ink);
    [[-60, 1.2], [200, 0.9], [470, 1.1], [710, 0.85], [940, 1.15], [1150, 0.95]].forEach(([x, s]) => el("rect", { x: x - 34 * s, y: y - 1100, width: 68 * s, height: fl - y + 1100, fill: night ? "#121A2C" : "#7A5A3C", stroke: INKC, "stroke-width": 5 }, ink));
    for (let i = 0; i < 9; i++) el("circle", { cx: -100 + i * 160, cy: y - 1010 + (i % 2) * 70, r: 150, fill: night ? "#16233C" : "#5FA05A", stroke: INKC, "stroke-width": 5 }, ink);
    el("rect", { x: -700, y: fl, width: 2500, height: y + 1100 - fl, fill: night ? "#1C2A24" : "#8DBB6A" }, ink); el("path", { d: `M-700,${fl} H1800`, stroke: INKC, "stroke-width": 6 }, ink); };
  const mist = (y, n = 3) => [...Array(n)].forEach((_, i) => { const e = el("ellipse", { cx: 0, cy: y + i * 210, rx: 520, ry: 46, fill: "#E8FBF7", opacity: 0.2 }, ink); N.ups.push((t) => e.setAttribute("cx", (540 + Math.sin(t * 2 * Math.PI / K.D * (i + 1) + i * 2) * 260).toFixed(1))); });
  const nameCard = (p, x, y, s) => { const g = el("g", {}, p), w = 190 * s, h = 170 * s; el("rect", { x: x - w / 2 - 18, y: y - 18, width: w + 36, height: h * 3 + 36, rx: 18, fill: "#0D0D0D", opacity: 0.94 }, g);
    ["無", "一", "郎"].forEach((k, i) => { if (!i) el("rect", { x: x - w / 2, y, width: w, height: h, rx: 12, fill: "#3A0E12", stroke: RED, "stroke-width": 10 * s }, g); D2.txt(g, k, x, y + i * h + h * 0.8, 150 * s, i ? "#FFFDF6" : "#FF7A6A", "Patrick Hand"); }); return g; };
  // ---------- B0: frame 0: Muichiro, the Mist Hashira, and his name with 無 boxed
  const Y0 = Y(0), FL = Y0 + 340; el("rect", { x: -700, y: Y0 - 1900, width: 2500, height: 820, fill: "#16233C" }, ink); woods(Y0, FL, true); mist(Y0 - 500); mist(Y0 + 520, 2);
  const g0 = hero(ink, "muichiro", 380, Y0 + 340, 1.9, -1); g0.turn(0, 0.12, 0).face(0, "neutral").key(0, "stand", 0).sword(0, false, false).face(W("m2", 3), "sad");
  nameCard(ink, 860, Y0 - 750, 1.0); L.pop(ink, "HIS NAME", 860, Y0 - 788, 44, -1, "#FFFDF6", "Anton", false);
  const tSc = W("m2", 7) - 0.08; N.plate(380, Y0 - 870, "MUICHIRO", S("m2") + 0.05, { size: 70, until: tSc });
  const hookOn = (t) => t < S("m2") - 0.03 || t >= tR, c0 = ink.childNodes.length; N.band(Y0, ["YOU FEEL", 140], ["USELESS.", 168], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(c0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: the twins at eleven: what the mu stood for, the attack, and what Yuichiro said at the end
  const Y1 = Y(1), FL1 = Y1 + 330, tAtk = S("m3"), tDie = W("m3", 4) - 0.05; woods(Y1, FL1, false);
  const dark = el("rect", { x: -700, y: Y1 - 1100, width: 2500, height: 2200, fill: "#0B1230", opacity: 0 }, ink); N.ups.push((t) => dark.setAttribute("opacity", (0.6 * clamp((t - tAtk) / 0.3, 0, 1)).toFixed(2)));
  const sh = el("g", {}, ink), sx = 960; el("path", { d: `M${sx - 110},${FL1} C${sx - 150},${FL1 - 300} ${sx - 70},${FL1 - 520} ${sx},${FL1 - 540} C${sx + 90},${FL1 - 520} ${sx + 150},${FL1 - 290} ${sx + 110},${FL1} Z M${sx - 100},${FL1 - 310} l-120,-90 M${sx + 100},${FL1 - 310} l110,-110`, fill: "#070A14", stroke: "#070A14", "stroke-width": 26, "stroke-linecap": "round" }, sh);
  [-1, 1].forEach((d) => el("ellipse", { cx: sx + d * 42, cy: FL1 - 410, rx: 20, ry: 11, fill: "#FF5A4A" }, sh)); N.ups.push((t) => { const u = clamp((t - W("m3", 2) + 0.05) / 0.25, 0, 1), v = clamp((t - tDie) / 0.3, 0, 1); sh.setAttribute("opacity", (u * (1 - v)).toFixed(2)); sh.setAttribute("transform", `translate(${((1 - u) * 260).toFixed(1)},0)`); });
  const gA = el("g", {}, ink), gB = el("g", {}, ink); N.ups.push((t) => { gA.setAttribute("display", t < tDie ? "inline" : "none"); gB.setAttribute("display", t >= tDie ? "inline" : "none"); });
  const yu = hero(gA, "yuichiro", 300, FL1, 1.6, -1); yu.turn(0, 0.5, 0).face(0, "cold").key(0, "stand", 0).key(W("m2", 9), "point", 0.25).face(W("m2", 15), "gruff").key(tAtk, STAND, 0.2).face(W("m3", 2), "wow");
  const mu = hero(gA, "muichiroKid", 740, FL1, 1.6, -1); mu.turn(0, -0.5, 0).face(0, "neutral").key(0, "stand", 0).face(W("m2", 16), "sad").key(W("m2", 16), Object.assign({}, STAND, { head: 14, torso: 4 }), 0.3).cry(W("m2", 18), tAtk).turn(W("m3", 2), 0.5, 0.15).face(W("m3", 2), "wow").key(W("m3", 2), STAND, 0.15);
  const yb = hero(gB, "yuichiro", 400, FL1, 1.6, -1); yb.turn(0, 0.3, 0).face(0, "tired").key(0, "kneel", 0).key(tDie + 0.1, Object.assign({ torso: 16, head: 14 }), 0.5).face(S("mv"), "talk").face(W("mv", 5) + 0.5, "closed");
  const mb = hero(gB, "muichiroKid", 730, FL1, 1.6, -1); mb.turn(0, -0.5, 0).face(0, "sad").key(0, "kneel", 0).cry(tDie, 1e9).face(W("mv", 5), "wow");
  N.ups.push((t) => yb.root && yb.root.setAttribute("opacity", (1 - 0.5 * clamp((t - W("mv", 5) - 0.6) / 0.6, 0, 1)).toFixed(2)));
  el("path", { d: `M60,${Y1 - 960} H1020 L1000,${Y1 - 640} H80 Z`, fill: "#0D0D0D", opacity: 0.94 }, ink); el("path", { d: `M270,${Y1 - 642} l40,70 l40,-70 Z`, fill: "#0D0D0D" }, ink);
  el("rect", { x: 130, y: Y1 - 912, width: 210, height: 224, rx: 14, fill: "#3A0E12", stroke: RED, "stroke-width": 10 }, ink); D2.txt(ink, "無", 235, Y1 - 734, 180, "#FF7A6A", "Patrick Hand"); D2.txt(ink, "=", 400, Y1 - 750, 120, "#FFFDF6", "Anton");
  const stage = (a, b, kanji, en, col) => { const g = N.win(a, b); L.pop(g, kanji, 700, Y1 - 790, 120, a, col, "Patrick Hand", false); L.pop(g, en, 700, Y1 - 680, en.length > 10 ? 74 : 84, a + 0.04, col, "Anton", "slap", -1); return g; };
  L.pop(N.win(-1, W("m2", 16) - 0.05), "?", 700, Y1 - 720, 190, tSc, "#FFFDF6", "Anton", false);
  stage(W("m2", 16) - 0.05, W("m2", 18) - 0.05, "無能", "INCOMPETENT", "#FFFDF6"); stage(W("m2", 18) - 0.05, W("mv", 4), "無意味", "MEANINGLESS", "#FFFDF6"); stage(W("mv", 4), S("m4"), "無限", "INFINITY", GOLD);
  const say = N.win(S("mv") - 0.03, S("m4") - 0.08); bubble(say, 540, Y1 - 420, 900, 270, ["“THE MU IN MUICHIRO…", "MEANS INFINITY.”", ""], 62, -150, "Anton"); L.pop(say, "無一郎の…無は…無限の…無なんだ。", 540, Y1 - 330, 40, S("mv") + 0.1, "#3B2A22", "Patrick Hand", false);
  X.flash(W("mv", 4), { col: "#FFF3C0" });
  // ---------- B2: the school experiment
  const Y2 = Y(2); N.floor(Y2 - 150);
  L.pop(ink, "Rosenthal & Jacobson, 1968 · one school, 320 children", 540, Y2 - 900, 34, S("m4") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "“THESE ONES WILL SPURT AHEAD”", 540, Y2 - 790, 70, S("m4") - 0.06, INKC, "Anton", false, -2);
  const picked = [2, 7, 11, 16], tPick = W("m4", 7) - 0.05;
  [...Array(20)].forEach((_, i) => { const cx = 170 + (i % 10) * 82, cy = Y2 - 660 + Math.floor(i / 10) * 96, g = el("g", {}, ink), hd = el("circle", { cx, cy: cy - 22, r: 20, fill: "#D8D2C6", stroke: INKC, "stroke-width": 4 }, g), bd = el("path", { d: `M${cx - 26},${cy + 34} Q${cx - 26},${cy} ${cx},${cy} Q${cx + 26},${cy} ${cx + 26},${cy + 34} Z`, fill: "#D8D2C6", stroke: INKC, "stroke-width": 4 }, g);
    if (picked.includes(i)) { const st = D2.txt(g, "★", cx, cy - 46, 40, GOLD, "Anton"); st.setAttribute("stroke", INKC); st.setAttribute("stroke-width", 2); N.ups.push((t) => { const on = t >= tPick + picked.indexOf(i) * 0.12; hd.setAttribute("fill", on ? GOLD : "#D8D2C6"); bd.setAttribute("fill", on ? GOLD : "#D8D2C6"); st.setAttribute("opacity", on ? 1 : 0); }); } });
  L.pop(ink, "picked at random: about 1 in 5", 540, Y2 - 478, 44, W("m4", 9), INKC, "Caveat", false);
  const told = N.win(W("m4", 12) - 0.05, W("m4", 17) - 0.05); el("rect", { x: 140, y: Y2 - 430, width: 800, height: 150, rx: 16, fill: "#0D0D0D", transform: `rotate(-2 540 ${Y2 - 355})` }, told); L.pop(told, "THE TEST THAT “FOUND” THEM", 540, Y2 - 362, 52, W("m4", 12), "#FFFDF6", "Anton", "slap", -2); L.pop(told, "DID NOT EXIST.", 540, Y2 - 302, 52, W("m4", 13), GOLD, "Anton", false, -2);
  const yr = N.win(W("m4", 17) - 0.05, S("m5")); L.pop(yr, "1 YEAR LATER · YOUNGEST CLASS · IQ POINTS GAINED", 540, Y2 - 392, 38, W("m4", 17), INKC, "Anton", false);
  [["CLASSMATES", 12, "#B9B4A6", W("m4", 20)], ["THE PICKED FEW", 27.4, GOLD, W("m4", 24) - 0.1]].forEach(([name, v, col, at], i) => { const y = Y2 - 350 + i * 110; const r = el("rect", { x: 150, y, width: 0, height: 62, rx: 10, fill: col, stroke: INKC, "stroke-width": 5 }, yr), lab = D2.txt(yr, name, 166, y + 44, 38, INKC, "Anton"), num = D2.txt(yr, "+" + (v === 12 ? "12" : "27"), 0, y + 48, 54, INKC, "Anton"); lab.setAttribute("text-anchor", "start");
    N.ups.push((t) => { const u = ease(clamp((t - at) / 0.45, 0, 1)), w = 60 + v * 24 * u; r.setAttribute("width", t >= at ? w.toFixed(0) : 0); lab.setAttribute("opacity", t >= at ? 1 : 0); num.setAttribute("opacity", t >= at ? 1 : 0); num.setAttribute("x", (150 + w + 60).toFixed(0)); }); });
  L.pop(yr, "older classes: no real difference", 540, Y2 - 100, 38, W("m4", 24) + 0.2, L.GREY, "Patrick Hand", false);
  L.pop(ink, "feel useless a lot?", 540, Y2 - 30, 42, W("m4", 17), "#2F6A22", "Patrick Hand", false); L.pop(ink, "talk to someone you trust", 540, Y2 + 22, 42, W("m4", 17) + 0.05, "#2F6A22", "Patrick Hand", false);
  const kai = mk(ink, "kai", 150, Y2 + 190, 0.5, S("m4") + 0.1); kai.face(0, "think"); const rue = mk(ink, "rue", 930, Y2 + 190, 0.5, S("m4") + 0.2); rue.face(0, "think").face(W("m4", 24), "grin").key(W("m4", 24), "cheer", 0.3);
  // ---------- B3: the sword, two months, the Hashira; then his name again
  const Y3 = Y(3), FL3 = Y3 + 600; woods(Y3, FL3, true); mist(Y3 - 300);
  const m3 = hero(ink, "muichiro", 330, FL3, 1.45, -1); m3.turn(0, 0.45, 0).face(0, "neutral").key(0, "stand", 0).sword(0, false, false).sword(W("m5", 4), true, true).key(W("m5", 4), "drawn", 0.2).face(W("m5", 4), "determined").key(W("m5", 7) - 0.05, "slash", 0.1).key(W("m5", 8) + 0.2, "drawn", 0.3).key(W("m5", 12), STAND, 0.35).sword(W("m5", 12) + 0.2, false, false).turn(S("m6") - 0.1, 0.2, 0.3).face(S("m6"), "smile");
  X.slash(470, FL3 - 420, 300, -70, 60, W("m5", 7), { col: "#E8FBF7" }); X.slash(500, FL3 - 380, 220, -40, 80, W("m5", 7) + 0.08, { col: "#BFEFE8" });
  const mo = N.win(W("m5", 8) - 0.05, W("m5", 14) - 0.05); el("rect", { x: 90, y: Y3 - 520, width: 480, height: 130, rx: 16, fill: "#0D0D0D", opacity: 0.92, transform: `rotate(-3 330 ${Y3 - 455})` }, mo); L.pop(mo, "2 MONTHS LATER", 330, Y3 - 428, 78, W("m5", 8), GOLD, "Anton", "slap", -3);
  const ti = N.win(W("m5", 14) - 0.05, S("m6") - 0.05); el("path", { d: `M-200,${Y3 - 780} H1300 V${Y3 - 580} L-200,${Y3 - 540} Z`, fill: "#0E1B33", opacity: 0.92 }, ti); L.pop(ti, "MIST HASHIRA", 440, Y3 - 616, 110, W("m5", 14), MINT, "Anton", "slap", -2); L.pop(ti, "霞柱", 860, Y3 - 626, 76, W("m5", 14) + 0.1, "#FFFDF6", "Patrick Hand", false, 4);
  nameCard(ink, 850, Y3 - 470, 0.82);
  const fin = N.win(W("m6", 4) - 0.05, tR); el("rect", { x: 420, y: Y3 - 480, width: 320, height: 160, rx: 14, fill: "#0D0D0D", opacity: 0.94 }, fin); L.pop(fin, "= 無限", 580, Y3 - 412, 62, W("m6", 4), GOLD, "Patrick Hand", "pop"); L.pop(fin, "INFINITY", 580, Y3 - 340, 66, W("m6", 4) + 0.06, GOLD, "Anton", false);
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("m2") - 0.05, 560, Y0 - 560, 1.2, -2, 1], [W("m2", 3), 600, Y0 - 580, 1.26, 1],
    [tSc, 540, Y1 - 250, 1.0, 0, 1], [W("m2", 11), 540, Y1 - 300, 1.05, -1], [W("m2", 16) - 0.05, 560, Y1 - 320, 1.08, 1], [W("m2", 18) - 0.05, 580, Y1 - 280, 1.06, -1, 1],
    [tAtk - 0.05, 600, Y1 - 180, 1.0, 1, 1], [tDie, 540, Y1 - 160, 1.1, -1, 1], [S("mv") - 0.05, 540, Y1 - 300, 1.0, 0, 1], [W("mv", 4), 540, Y1 - 330, 1.06, 1],
    [S("m4") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("m4", 9), 520, Y2 - 360, 1.05, -1], [W("m4", 17) - 0.05, 560, Y2 - 330, 1.03, 1, 1], [W("m4", 24) - 0.1, 540, Y2 - 320, 1.06, -1],
    [S("m5") - 0.1, 540, Y3 + 160, 1.0, 0, 1], [W("m5", 7) - 0.05, 500, Y3 + 120, 1.08, -1], [W("m5", 8) - 0.05, 520, Y3 + 60, 1.02, 1, 1], [W("m5", 14) - 0.05, 540, Y3 - 20, 1.0, -1],
    [S("m6") - 0.05, 640, Y3 - 300, 1.22, 0, 1], [W("m6", 4) - 0.05, 660, Y3 - 330, 1.3, -1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "chime", at: 0.0, gain: -14 }, { type: "pop", at: S("m2") + 0.05, gain: -8 }, { type: "slap", at: W("m2", 16) - 0.05, gain: -7 }, { type: "slap", at: W("m2", 18) - 0.05, gain: -7 }, { type: "drop", at: W("m2", 18) + 0.4, gain: -10 },
      { type: "thud", at: W("m3", 2), gain: -6 }, { type: "slash", at: W("m3", 3), gain: -9 }, { type: "heart", at: tDie, gain: -8 }, { type: "pop", at: S("mv"), gain: -9 }, { type: "chime", at: W("mv", 4), gain: -7 },
      { type: "blip", at: tPick, gain: -8 }, { type: "blip", at: tPick + 0.24, gain: -9 }, { type: "slap", at: W("m4", 12), gain: -8 }, { type: "blip", at: W("m4", 20), gain: -9 }, { type: "chime", at: W("m4", 24) - 0.1, gain: -9 },
      { type: "slash", at: W("m5", 7), gain: -8 }, { type: "slap", at: W("m5", 8), gain: -8 }, { type: "slap", at: W("m5", 14), gain: -7 }, { type: "chime", at: W("m6", 4), gain: -8 }],
    punches: [{ t: W("m2", 16) - 0.05, z: 1.05 }, { t: W("m2", 18) - 0.05, z: 1.06 }, { t: W("m3", 3), z: 1.07 }, { t: W("mv", 4), z: 1.06 }, { t: W("m5", 7), z: 1.07 }, { t: W("m5", 14), z: 1.06 }], shakes: [{ t: W("m3", 3), a: 10 }, { t: W("m5", 7), a: 7 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick && DSK.tick(t); } });
  X.impact(W("m3", 3), { red: true, dur: 0.12 });
})();
