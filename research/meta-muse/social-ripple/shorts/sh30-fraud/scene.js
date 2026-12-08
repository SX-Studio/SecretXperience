/* Short 30: "You feel like a fraud." — Demon Slayer, Hashira Training Arc E2 ("Water Hashira Giyu Tomioka's Pain"): 俺は水柱じゃない ("I'm not the
   Water Hashira"). At Final Selection (both 13) Sabito beat almost every demon on the mountain alone; Giyu, wounded by the first demon, beat none;
   everyone passed except Sabito, the only one who died. Tanjiro: 錆兎から託されたものを つないでいかないんですか ("Aren't you going to carry on what Sabito
   entrusted to you?", our literal translation). Giyu's haori: right half his sister Tsutako's keepsake, left half Sabito's.
   Bravata et al. (2020): systematic review, 62 studies, 14,161 participants; every included study reported some participants with impostor feelings;
   prevalence 9% to 82% depending on the screening tool and cutoff. Rule 21: the two-halved coat is on screen from frame 0 and named in the final line. */
(function () {
  const K = SHORT({ keys: { fraud: 1, Water: 1, Hashira: 1, strongest: 1, Sabito: 1, almost: 1, every: 1, demon: 1, alone: 1, one: 1, only: 1, died: 1, review: 1, studies: 1, impostors: 1, single: 1, carry: 1, left: 1, coat: 1, half: 1 },
    noCap: ["g1", "gv"], capStyle: "big", capY: 1560, fix: { g2: { 2: "Giyu" }, g3: { 6: "Sabito", 12: "Giyu", 18: "Sabito" }, g4: { 3: "sixty-two", 10: "impostors" }, g5: { 0: "Tanjiro", 3: "question:", 11: "Sabito" }, g6: { 4: "coat:", 7: "sister's,", 9: "Sabito's." } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), D2 = DS2(K, N), D3 = DS3(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const tR = W("g6", 9) - 0.06, BLUE = "#8FD0FF", MAR = "#8C3652";
  H.designs.tanjiroHT = Object.assign({}, H.designs.tanjiro, { box: null });
  H.designs.giyuKid = Object.assign({}, H.designs.giyu, { h: 0.9, haori: { fill: MAR, arm: MAR, slv: MAR, len: 96 }, katana: { blade: "#C9CED6", edge: "#FFFFFF", guard: "#8A8F99", saya: "#1B1B1F" } });
  const GR = { air: 0, lift: 0, root: 0, drop: 0 }, KAMAE = Object.assign({ torso: 6, head: -4, lL: -30, kL: 34, lR: 22, kR: 10, aR: -58, eR: -58, aL: -40, eL: -84, bR: -64, bL: -64 }, GR);
  const CUT = Object.assign({ torso: 26, head: -14, lL: -56, kL: 70, lR: 34, kR: 16, aR: -112, eR: -6, aL: -86, eL: -40, bR: -80, bL: -80 }, GR), STAND = Object.assign({ torso: 0, head: 0, lL: 0, kL: 0, lR: 0, kR: 0, aL: 6, eL: -10, aR: -6, eR: 10, bL: 0, bR: 0 }, GR), BACK = Object.assign({ torso: -18, head: 6, lL: -34, kL: 44, lR: 26, kR: 12, aR: 96, eR: 58, aL: 70, eL: 80, bR: 60, bL: 60 }, GR);
  const bubble = (p, x, y, w, h, lines, size, tail, font) => { el("path", { d: `M${x + tail - 26},${y + h / 2 - 4} l26,44 l26,-44 Z`, fill: "#FFFDF6", stroke: INKC, "stroke-width": 6, "stroke-linejoin": "round" }, p); D2.card(p, x, y, w, h, "#FFFDF6");
    el("rect", { x: x + tail - 22, y: y + h / 2 - 9, width: 44, height: 8, fill: "#FFFDF6" }, p); lines.forEach((s, i) => D2.txt(p, s, x, y + size * 0.34 + (i - (lines.length - 1) / 2) * size * 1.08, size, INKC, font || "Caveat")); };
  // ---------- B0: Giyu's estate. frame 0: Giyu, arms at his sides, the two-halved coat
  const Y0 = Y(0), FL = Y0 + 560;
  el("rect", { x: -700, y: Y0 - 1900, width: 2500, height: 800, fill: "#3B2A22" }, ink); D3.veranda(ink, -500, 1600, Y0 - 1150, FL, {});
  const gG = el("g", {}, ink), g0G = el("g", {}, ink), tSc = W("g2", 5) - 0.08; N.ups.push((t) => { const big = t < tSc || t >= tR; g0G.setAttribute("display", big ? "inline" : "none"); gG.setAttribute("display", big ? "none" : "inline"); });
  const g0 = hero(g0G, "giyu", 430, Y0 + 590, 1.9, -1); g0.turn(0, 0.15, 0).face(0, "cold").key(0, "stand", 0).sword(0, false, false).face(S("g2"), "sad");
  N.plate(745, Y0 - 640, "GIYU", S("g2") + 0.05, { size: 70, until: tSc });
  // the scene: one sweep of water, the title, then he turns his back on it
  const tW = W("g2", 7) - 0.05, tj = hero(gG, "tanjiroHT", 150, FL, 1.15, -1); tj.turn(0, 0.5, 0).face(0, "grin").key(0, "relax", 0).sword(0, false, false).face(S("gv"), "wow").key(S("gv"), { aR: -30, eR: -40, head: -6 }, 0.3);
  const gi = hero(gG, "giyu", 500, FL, 1.3, -1); gi.turn(0, 0.5, 0).face(0, "cold").key(0, BACK, 0).sword(0, true, true).key(tW, CUT, 0.12).key(S("gv") - 0.3, STAND, 0.3).sword(S("gv") - 0.3, false, false).face(S("gv"), "sad").key(W("gv", 1), Object.assign({}, STAND, { head: 14, torso: 4 }), 0.4);
  X.water(560, FL - 330, 330, 150, -40, tW, { dur: 0.7, w: 46 });
  const ti = N.win(tW - 0.02, S("g3") - 0.08), tiG = el("g", {}, ti); el("path", { d: `M-200,${Y0 - 720} H1300 V${Y0 - 520} L-200,${Y0 - 480} Z`, fill: "#0E1B33", opacity: 0.9 }, tiG); L.pop(tiG, "WATER HASHIRA", 450, Y0 - 556, 100, tW, BLUE, "Anton", "slap", -2); L.pop(tiG, "水柱", 850, Y0 - 566, 70, tW + 0.1, "#FFFDF6", "Patrick Hand", false, 4);
  L.pop(N.win(W("g2", 9) - 0.05, S("gv") - 0.05), "TOP RANK OF THE CORPS", 540, Y0 - 410, 64, W("g2", 9), "#FFFDF6", "Anton", "pop", -2);
  const st = el("path", { d: `M150,${Y0 - 582} L760,${Y0 - 608}`, stroke: RED, "stroke-width": 22, "stroke-linecap": "round", "stroke-dasharray": 730, "stroke-dashoffset": 730 }, ti); N.ups.push((t) => st.setAttribute("stroke-dashoffset", (730 * (1 - clamp((t - W("gv", 1)) / 0.3, 0, 1))).toFixed(0)));
  const say = N.win(S("gv") - 0.03, S("g3") - 0.08); bubble(say, 560, Y0 - 330, 760, 190, ["“I'M NOT THE WATER HASHIRA.”", "俺は水柱じゃない"], 60, 60, "Anton");
  const hookOn = (t) => t < S("g2") - 0.03 || t >= tR, n0 = ink.childNodes.length; N.band(Y0, ["YOU FEEL LIKE", 140], ["A FRAUD.", 168], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: Final Selection, the wisteria mountain: Sabito beats almost every demon; Giyu, wounded, beats none
  const Y1 = Y(1), FL1 = Y1 + 200; DSK.forest(ink, -500, 1600, Y1 - 1100, FL1, { wisteria: true, moon: [860, Y1 - 800, 70], n: 8, seed: 5 });
  L.pop(ink, "FINAL SELECTION · BOTH 13", 540, Y1 - 1000, 58, S("g3") - 0.05, "#FFFDF6", "Anton", false, -1);
  const shade = (x, s, tk) => { const g = el("g", {}, ink); el("path", { d: `M${x - 90 * s},${FL1} C${x - 120 * s},${FL1 - 240 * s} ${x - 60 * s},${FL1 - 420 * s} ${x},${FL1 - 430 * s} C${x + 70 * s},${FL1 - 420 * s} ${x + 120 * s},${FL1 - 230 * s} ${x + 90 * s},${FL1} Z M${x - 80 * s},${FL1 - 250 * s} l${-90 * s},${-70 * s} M${x + 80 * s},${FL1 - 250 * s} l${90 * s},${-90 * s}`, fill: "#0B0F1C", stroke: "#0B0F1C", "stroke-width": 22 * s, "stroke-linecap": "round" }, g);
    [-1, 1].forEach((sx) => el("ellipse", { cx: x + sx * 34 * s, cy: FL1 - 330 * s, rx: 16 * s, ry: 9 * s, fill: "#FF5A4A" }, g)); el("path", { d: `M${x - 40 * s},${FL1 - 270 * s} l16,18 l16,-18 l16,18 l16,-18 l16,18`, stroke: "#E8E2D6", "stroke-width": 5, fill: "none" }, g);
    N.ups.push((t) => { const u = clamp((t - tk) / 0.45, 0, 1); g.setAttribute("opacity", (1 - u).toFixed(2)); g.setAttribute("transform", `translate(${(u * 60).toFixed(1)},${(-u * 90).toFixed(1)})`); }); return g; };
  const tk = [W("g3", 7), W("g3", 9), W("g3", 10) + 0.15]; shade(930, 1.0, tk[0] + 0.1); shade(1070, 1.25, tk[1] + 0.1); shade(830, 0.85, tk[2] + 0.1);
  const sbG = el("g", {}, ink), sb = hero(sbG, "sabito", 610, FL1, 1.2, -1); sb.turn(0, 0.5, 0).face(0, "shout").key(0, BACK, 0).sword(0, true, true);
  tk.forEach((t0, i) => { sb.key(t0 - 0.02, CUT, 0.08).key(t0 + 0.28, BACK, 0.18); X.water(690, FL1 - 300, 270 + i * 30, 150, -50, t0, { dur: 0.5, w: 40 }); }); sb.key(W("g3", 12), STAND, 0.4).face(W("g3", 12), "determined").sword(W("g3", 12), false, false);
  N.ups.push((t) => sbG.setAttribute("opacity", (1 - 0.78 * clamp((t - W("g3", 17)) / 0.6, 0, 1)).toFixed(2)));
  N.plate(610, Y1 - 570, "SABITO", W("g3", 5), { size: 60, sub: "his best friend", until: W("g3", 12) });
  const gk = hero(ink, "giyuKid", 150, FL1, 1.05, -1); gk.turn(0, 0.5, 0).face(0, "tired").key(0, "kneel", 0).sword(0, false, false).cry(W("g3", 17), 1e9).face(W("g3", 17), "sad");
  const sc = N.win(W("g3", 7) - 0.05, S("g4") - 0.08); el("rect", { x: 90, y: Y1 - 960, width: 900, height: 300, rx: 22, fill: "#0B0F1C", opacity: 0.85 }, sc); L.pop(sc, "DEMONS BEATEN", 540, Y1 - 895, 46, W("g3", 7), "#B9C4DA", "Anton", false);
  L.pop(sc, "SABITO", 250, Y1 - 800, 70, W("g3", 7), "#F0A88E", "Anton", "pop"); [...Array(9)].forEach((_, i) => { const tick = el("rect", { x: 420 + i * 58, y: Y1 - 856, width: 34, height: 62, rx: 6, fill: "#F0A88E", opacity: 0 }, sc); N.ups.push((t) => tick.setAttribute("opacity", t >= W("g3", 7) + i * 0.16 ? 1 : 0)); });
  L.pop(sc, "GIYU", 250, Y1 - 700, 70, W("g3", 12), "#8FA6C8", "Anton", "pop"); L.pop(sc, "0", 440, Y1 - 694, 90, W("g3", 14), RED, "Anton", "slap");
  const wd = N.win(W("g3", 12), W("g3", 17)); L.pop(wd, "WOUNDED BY THE FIRST DEMON", 250, FL1 - 600, 40, W("g3", 12) + 0.1, "#FFFDF6", "Anton", false, -2); L.arrow(wd, 200, FL1 - 580, 170, FL1 - 430, W("g3", 12) + 0.15, { color: "#FFFDF6", w: 7 });
  L.pop(N.win(W("g3", 17) - 0.05, S("g4") - 0.08), "ONLY SABITO DIED.", 540, FL1 - 760, 100, W("g3", 17), "#FFFDF6", "Anton", "slap", -2);
  // ---------- B2: the review: 62 studies, impostor feelings found in every one
  const Y2 = Y(2), FL2 = Y2 + 150; N.floor(Y2 - 150);
  L.pop(ink, "Bravata et al., 2020 · review of 62 studies, 14,161 people", 540, Y2 - 900, 34, S("g4") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "“I'M A FRAUD”: WHO FEELS IT?", 540, Y2 - 790, 72, S("g4") - 0.06, INKC, "Anton", false, -2);
  const tG0 = W("g4", 3) - 0.1, tG1 = W("g4", 12);
  [...Array(62)].forEach((_, i) => { const cx = 144 + (i % 12) * 72, cy = Y2 - 660 + Math.floor(i / 12) * 72, r = el("rect", { x: cx - 28, y: cy - 28, width: 56, height: 56, rx: 10, fill: "#E9E4DA", stroke: INKC, "stroke-width": 4 }, ink), tt = tG0 + (i / 62) * (tG1 - tG0);
    const ck = D3.txt(ink, "✓", cx, cy + 16, 44, "#FFFDF6"); N.ups.push((t) => { const on = t >= tt; r.setAttribute("fill", on ? RED : "#E9E4DA"); ck.setAttribute("opacity", on ? 1 : 0); }); });
  const ev = N.win(tG1 - 0.05, S("g5") - 0.08); el("rect", { x: 80, y: Y2 - 560, width: 920, height: 190, rx: 16, fill: "#0D0D0D", transform: `rotate(-3 540 ${Y2 - 465})` }, ev); L.pop(ev, "IN EVERY SINGLE ONE.", 540, Y2 - 425, 104, tG1, "#FFFDF6", "Anton", "slap", -3);
  L.pop(ink, "how many people? 9% to 82%, depending on the test", 540, Y2 - 238, 38, W("g4", 12) + 0.5, L.GREY, "Patrick Hand", false);
  L.pop(ink, "feel this a lot?", 540, Y2 - 10, 42, W("g4", 8), "#2F6A22", "Patrick Hand", false); L.pop(ink, "talk to someone you trust", 540, Y2 + 42, 42, W("g4", 8) + 0.05, "#2F6A22", "Patrick Hand", false);
  const m1 = mk(ink, "mo", 250, FL2, 0.5, W("g4", 6)); m1.face(0, "sad"); const m2 = mk(ink, "rue", 830, FL2, 0.5, W("g4", 8)); m2.face(0, "sad");
  const tb1 = N.win(W("g4", 6), S("g5") - 0.08); bubble(tb1, 250, FL2 - 300, 330, 90, ["“I just got lucky.”"], 46, 0); const tb2 = N.win(W("g4", 8), S("g5") - 0.08); bubble(tb2, 830, FL2 - 300, 360, 90, ["“They'll find me out.”"], 46, 0);
  // ---------- B3: the estate again: Tanjiro's one question; then the coat
  const Y3 = Y(3), FL3 = Y3 + 600; el("rect", { x: -700, y: Y3 - 1500, width: 2500, height: 400, fill: "#3B2A22" }, ink); D3.veranda(ink, -500, 1600, Y3 - 1120, FL3, { dusk: true });
  const tj3 = hero(ink, "tanjiroHT", 230, FL3, 1.2, -1); tj3.turn(0, 0.5, 0).face(0, "determined").key(0, "relax", 0).sword(0, false, false).face(W("g5", 4), "talk").key(W("g5", 4), { aR: -60, eR: -50, aL: 10, eL: -20, torso: 6 }, 0.3).face(S("g6"), "smile").key(S("g6"), "relax", 0.4);
  const gi3 = hero(ink, "giyu", 660, FL3, 1.45, -1); gi3.turn(0, 0.55, 0).face(0, "cold").key(0, "stand", 0).sword(0, false, false).turn(W("g5", 10), 0.0, 0.6).face(W("g5", 11), "wow").face(S("g6"), "sad").cry(W("g6", 5), tR);
  const q = N.win(W("g5", 4) - 0.05, S("g6") - 0.05); bubble(q, 490, Y3 - 600, 800, 190, ["“AREN'T YOU GOING TO CARRY ON", "WHAT SABITO LEFT YOU?”"], 52, -200, "Anton"); L.pop(q, "錆兎から託されたものを", 540, Y3 - 452, 34, W("g5", 4) + 0.1, "#3B2A22", "Patrick Hand", false); L.pop(q, "つないでいかないんですか", 540, Y3 - 408, 34, W("g5", 4) + 0.14, "#3B2A22", "Patrick Hand", false);
  const vg = D3.vignette(N.win(W("g5", 11) - 0.05, S("g6") - 0.05), 940, Y3 - 300, 150, "#2C3A5A"), sv = hero(vg, "sabito", 940, Y3 + 690, 1.9, -1); sv.turn(0, -0.3, 0).face(0, "smile").key(0, "stand", 0).sword(0, false, false);
  const lb = N.win(W("g6", 3), tR), slab = (x, y, w, at) => { const r = el("rect", { x: x - w / 2, y: y, width: w, height: 0, rx: 14, fill: "#0D0D0D", opacity: 0 }, lb); N.ups.push((t) => r.setAttribute("opacity", t >= at ? 0.9 : 0)); return r; }; slab(450, Y3 - 100, 290, W("g6", 5)).setAttribute("height", 150); slab(900, Y3 - 35, 290, W("g6", 8)).setAttribute("height", 86); L.pop(lb, "HIS", 450, Y3 - 40, 64, W("g6", 5), "#F7B6C8", "Anton", "pop", -4); L.pop(lb, "SISTER'S", 450, Y3 + 30, 64, W("g6", 5) + 0.05, "#F7B6C8", "Anton", false, -4); L.arrow(lb, 470, Y3 + 60, 590, Y3 + 170, W("g6", 5) + 0.1, { curve: [490, Y3 + 160], color: "#F7B6C8", w: 8 });
  L.pop(lb, "SABITO'S", 900, Y3 + 30, 64, W("g6", 8), "#FFD86A", "Anton", "pop", 4); L.arrow(lb, 880, Y3 + 60, 760, Y3 + 170, W("g6", 8) + 0.05, { curve: [860, Y3 + 160], color: "#FFD86A", w: 8 });
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("g2") - 0.05, 500, Y0 - 430, 1.3, -2, 1], [tSc, 540, Y0 + 60, 1.0, 0, 1], [tW, 560, Y0 - 20, 1.06, 1], [W("g2", 9), 580, Y0 - 60, 1.1, -1],
    [S("gv") - 0.08, 540, Y0 - 100, 1.08, 1, 1], [W("gv", 3), 540, Y0 - 120, 1.12, -1],
    [S("g3") - 0.1, 540, Y1 - 160, 1.0, 0, 1], [W("g3", 5) - 0.1, 580, Y1 - 200, 1.1, -1], [W("g3", 7) - 0.1, 600, Y1 - 180, 1.0, 1, 1], [W("g3", 12) - 0.1, 470, Y1 - 200, 1.0, -1, 1], [W("g3", 14), 460, Y1 - 220, 1.02, 1], [W("g3", 17) - 0.1, 520, Y1 - 180, 1.04, -1, 1],
    [S("g4") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("g4", 6), 520, Y2 - 300, 1.05, -1], [W("g4", 11), 560, Y2 - 320, 1.07, 1],
    [S("g5") - 0.1, 540, Y3 + 160, 1.0, 0, 1], [W("g5", 4) - 0.1, 480, Y3 + 60, 1.08, -1], [W("g5", 10) - 0.1, 610, Y3 - 80, 1.03, 1, 1], [S("g6") - 0.05, 660, Y3 + 140, 1.3, 0, 1], [W("g6", 5) - 0.05, 676, Y3 + 100, 1.42, -1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "water", at: 0.0, gain: -14 }, { type: "pop", at: S("g2") + 0.05, gain: -8 }, { type: "water", at: tW - 0.05, gain: -7 }, { type: "slash", at: tW, gain: -10 }, { type: "blip", at: W("g2", 9), gain: -8 }, { type: "thud", at: W("gv", 1), gain: -9 },
      ...tk.map((t0) => ({ type: "slash", at: t0, gain: -10 })), ...tk.map((t0) => ({ type: "water", at: t0 - 0.03, gain: -11 })), { type: "slap", at: W("g3", 14), gain: -7 }, { type: "heart", at: W("g3", 17), gain: -7 }, { type: "drop", at: W("g3", 17) + 0.2, gain: -10 },
      { type: "blip", at: tG0, gain: -8 }, { type: "blip", at: (tG0 + tG1) / 2, gain: -9 }, { type: "slap", at: tG1, gain: -7 }, { type: "pop", at: W("g4", 6), gain: -7 }, { type: "pop", at: W("g4", 8), gain: -7 },
      { type: "pop", at: W("g5", 4), gain: -6 }, { type: "chime", at: W("g5", 11), gain: -9 }, { type: "chime", at: W("g6", 5), gain: -9 }, { type: "chime", at: W("g6", 8), gain: -9 }],
    punches: [{ t: tW, z: 1.08 }, { t: W("gv", 1), z: 1.06 }, { t: W("g3", 14), z: 1.06 }, { t: W("g3", 17), z: 1.05 }, { t: tG1, z: 1.06 }], shakes: [{ t: tW, a: 8 }, { t: tk[1], a: 8 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick(t); } });
})();
