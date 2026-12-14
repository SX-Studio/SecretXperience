/* Short 39: "You're nothing special." — Demon Slayer, Entertainment District E8 "Gathering" (season 2 episode 15; manga ch. 87).
   Gyutaro to Uzui: 「お前は生まれたときから、特別なヤツだったんだろうなあ。選ばれた才能だなあ。」 ("You must've been special since the day you were born. A chosen talent.")
   Uzui: 「俺に才能なんてもんがあるように見えるか？」 ("Do I look like someone with any talent?"), and to himself: 「俺は煉獄のようにはできねえ」 ("I can't be like Rengoku").
   He is poisoned and loses his left hand; Gyutaro is beheaded in a group effort (E10–11). Muzan: the first Upper Rank killed in 113 years.
   Davidai & Deri (2019), 12 studies, N = 2,474: people's usual standard of comparison is well above the average person, because such people come to mind more easily.
   Rule 21: the demon who envies him is on screen at frame 0 and is where the last line lands. Care: no wound, no blood. */
(function () {
  const K = SHORT({ keys: { nothing: 1, "special.": 1, Uzui: 1, "too.": 1, "Hashira.": 1, demon: 1, "chosen,": 1, born: 1, twelve: 1, measured: 1, above: 1, "average.": 1, best: 1, "first.": 1, yardstick: 1, "Rengoku.": 1, "Poisoned,": 1, hand: 1, "gone,": 1, Upper: 1, "Rank.": 1, "know.": 1, Somebody: 1, "you.": 1 },
    noCap: ["t1", "uz"], capStyle: "big", capY: 1390, fix: { t2: { 5: "too.", 6: "And" }, t3: { 8: "snapped:" }, t5: { 1: "twelve" }, t6: { 14: "Upper", 15: "Rank." }, t7: { 0: "You", 7: "know.", 8: "Somebody" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), D2 = DS2(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const tR = W("t7", 12) + 0.3, GOLD = "#F2C230", SICK = "#B9E07A";
  const STAND = { torso: 0, head: 0, lL: 0, kL: 0, lR: 0, kR: 0, aL: 6, eL: -10, aR: -6, eR: 10, bL: 0, bR: 0 }, BOWED = Object.assign({}, STAND, { torso: 8, head: 22, aL: 10, aR: -10 }), UP = Object.assign({}, STAND, { head: -24 });
  const district = (p, fl, top, seed) => { D2.night(p, -700, 1900, top, fl, { moon: [860, top + 380, 80], seed });
    [[-80, 520], [240, 380], [520, 600], [800, 440], [1060, 540]].forEach(([x, h], i) => { el("rect", { x, y: fl - h, width: 250, height: h, fill: "#141A30", stroke: "#0A0E1C", "stroke-width": 5 }, p); el("path", { d: `M${x - 30},${fl - h} h310 l-40,-46 h-230 Z`, fill: "#0E1326" }, p); [0, 1].forEach((c) => el("rect", { x: x + 46 + c * 100, y: fl - h + 70, width: 58, height: 84, fill: "#F2B25A", opacity: 0.5 + 0.2 * ((i + c) % 2) }, p)); });
    el("rect", { x: -700, y: fl, width: 2600, height: 560, fill: "#232A3C" }, p); el("path", { d: `M-700,${fl} H1900`, stroke: INKC, "stroke-width": 6 }, p); };
  // ---------- B0: frame 0: Uzui, head down; the demon behind him staring. Also the second hook (t2) and the last line (t7)
  const Y0 = Y(0), FL0 = Y0 + 340, t7b = W("t7", 8) - 0.05; district(ink, FL0, Y0 - 1900, 5);
  const gy0 = hero(ink, "gyutaro", 900, FL0 + 20, 1.3, -1); gy0.turn(0, -0.5, 0).face(0, "cold").key(0, "slump", 0).face(t7b, "strain").face(tR, "cold");
  const u0 = hero(ink, "uzui", 400, FL0 + 30, 1.45, -1); u0.turn(0, 0.3, 0).face(0, "sad").key(0, BOWED, 0).sword(0, false, false).hands(0, "fist", "fist")
    .key(S("t2"), STAND, 0.3).face(S("t2"), "tired").key(W("t2", 7) - 0.15, "kamae", 0.2).sword(W("t2", 7) - 0.1, true, true).face(W("t2", 7), "determined")
    .key(S("t7") - 0.1, UP, 0).sword(S("t7") - 0.1, false, false).face(S("t7") - 0.1, "sad").turn(S("t7") - 0.1, 0.1, 0).key(t7b, STAND, 0.3).face(t7b, "neutral").key(tR, BOWED, 0).face(tR, "sad").turn(tR, 0.3, 0);
  N.plate(400, Y0 - 800, "UZUI", S("t2") + 0.05, { size: 70, sub: "Sound Hashira", subFill: "#FFFDF6", until: W("t2", 3) - 0.1 });
  const h2 = N.win(W("t2", 3) - 0.08, S("t3") - 0.05); el("path", { d: `M-200,${Y0 - 1230} H1300 V${Y0 - 870} L-200,${Y0 - 820} Z`, fill: "#0D0D0D", opacity: 0.94 }, h2);
  L.pop(h2, "HE FELT IT TOO.", 540, Y0 - 1080, 110, W("t2", 3), "#FFFDF6", "Anton", "slap", -2); L.pop(h2, "AND HE'S A HASHIRA.", 540, Y0 - 925, 118, W("t2", 7), RED, "Anton", "slap", -2);
  const f1 = N.win(S("t7") - 0.05, t7b); el("rect", { x: 60, y: Y0 - 1260, width: 700, height: 250, rx: 20, fill: "#0D0D0D", opacity: 0.92 }, f1);
  L.pop(f1, "YOU MEASURE AGAINST", 410, Y0 - 1160, 72, S("t7"), "#FFFDF6", "Anton", "pop", -2); L.pop(f1, "THE BEST YOU KNOW.", 410, Y0 - 1055, 84, W("t7", 4), GOLD, "Anton", "slap", -2);
  [0, 1, 2].forEach((i) => L.pop(f1, "↑", 250 + i * 160, Y0 - 900, 96, W("t7", 4) + i * 0.07, GOLD, "Anton", false));
  const f2 = N.win(t7b, tR); el("rect", { x: 500, y: Y0 - 960, width: 640, height: 250, rx: 20, fill: "#0D0D0D", opacity: 0.92 }, f2);
  L.pop(f2, "SOMEBODY DOES THAT", 820, Y0 - 860, 74, W("t7", 8), "#FFFDF6", "Anton", "pop", -2); L.pop(f2, "WITH YOU.", 820, Y0 - 750, 100, W("t7", 11), SICK, "Anton", "slap", -2);
  const hookOn = (t) => t < S("t2") - 0.03 || t >= tR, n0 = ink.childNodes.length; N.band(Y0, ["YOU'RE NOTHING", 132], ["SPECIAL.", 170], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: the demon's envy, and the answer
  const Y1 = Y(1), FL1 = Y1 + 200, tU = S("uz") - 0.05; district(ink, FL1, Y1 - 1400, 9);
  const gy = hero(ink, "gyutaro", 200, FL1 + 110, 1.4, -1); gy.turn(0, 0.5, 0).face(0, "smirk").key(0, "slump", 0).face(S("t3"), "talk").key(W("t3", 4) - 0.1, "point", 0.2).face(W("t3", 7), "strain").face(tU, "wow");
  const uz = hero(ink, "uzui", 870, FL1 + 110, 1.3, -1); uz.turn(0, -0.5, 0).face(0, "tired").key(0, "kamae", 0).sword(0, true, true).face(tU, "shout").key(tU, "shout", 0.15).key(W("uz", 7) + 0.3, "kamae", 0.3);
  N.plate(260, Y1 - 620, "GYUTARO", S("t3") + 0.05, { size: 58, sub: "Upper Rank Six", subFill: "#F4E3A1", until: W("t3", 4) - 0.1 });
  const en = N.win(W("t3", 4) - 0.06, tU); el("path", { d: `M-200,${Y1 - 1000} H1300 V${Y1 - 600} L-200,${Y1 - 550} Z`, fill: "#0D0D0D", opacity: 0.94 }, en);
  L.pop(en, "“CHOSEN.", 540, Y1 - 860, 130, W("t3", 4), "#FFFDF6", "Anton", "slap", -2); L.pop(en, "BORN SPECIAL.”", 540, Y1 - 715, 130, W("t3", 5), SICK, "Anton", "slap", -2); L.pop(en, "選ばれた才能だなあ", 540, Y1 - 635, 40, W("t3", 5) + 0.1, "#F4E3A1", "Patrick Hand", false);
  const kq = N.win(tU, S("t5") - 0.08); { const nb = ink.childNodes.length; N.burst(700, Y1 - 600, 120, 900, 26, GOLD, 0.2); Array.from(ink.childNodes).slice(nb).forEach((nd) => { if (nd !== kq) kq.appendChild(nd); }); }
  el("rect", { x: 50, y: Y1 - 1010, width: 980, height: 400, rx: 26, fill: "#16121E", opacity: 0.88 }, kq);
  L.pop(kq, "DO I LOOK LIKE SOMEONE", 540, Y1 - 890, 88, S("uz"), "#FFFDF6", "Anton", "pop", -2); L.pop(kq, "WITH ANY TALENT?", 540, Y1 - 750, 124, W("uz", 5), GOLD, "Anton", "slap", -2); L.pop(kq, "俺に才能なんてもんがあるように見えるか？", 540, Y1 - 655, 36, W("uz", 5) + 0.1, "#F4E3A1", "Patrick Hand", false);
  X.flash(W("uz", 5), { dur: 0.18, col: "#FFE2A8" }); X.impact(W("uz", 5) + 0.02, { dur: 0.06 });
  // ---------- B2: the study: who people measure themselves against
  const Y2 = Y(2), tP2 = W("t5", 11) - 0.06; N.floor(Y2 - 150);
  L.pop(ink, "Davidai & Deri, 2019 · 12 studies · 2,474 people", 540, Y2 - 900, 36, S("t5") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "WHO DO YOU MEASURE YOURSELF AGAINST?", 540, Y2 - 800, 58, S("t5") - 0.06, INKC, "Anton", false, -2);
  const st1 = N.win(S("t5") - 0.02, S("t6")), base = Y2 - 250;
  [110, 145, 180, 215, 250, 300, 360].forEach((h, i) => { const x = 170 + i * 110, pick = i === 5; const r = el("rect", { x: x - 40, y: base - h, width: 80, height: h, rx: 8, fill: pick ? GOLD : i === 3 ? "#9FB4C8" : "#D9D4C6", stroke: INKC, "stroke-width": 5 }, st1); el("circle", { cx: x, cy: base - h - 34, r: 28, fill: pick ? GOLD : i === 3 ? "#9FB4C8" : "#D9D4C6", stroke: INKC, "stroke-width": 5 }, st1); });
  el("path", { d: `M110,${base - 232} H960`, stroke: "#5A6E84", "stroke-width": 5, "stroke-dasharray": "16 12" }, st1); D2.txt(st1, "the average person", 300, base - 250, 40, "#5A6E84", "Patrick Hand");
  const pk = el("g", {}, st1); N.ups.push((t) => pk.setAttribute("display", t >= W("t5", 8) - 0.03 ? "inline" : "none")); el("path", { d: `M720,${base - 440} v60 m-22,-26 l22,28 l22,-28`, fill: "none", stroke: RED, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }, pk);
  L.pop(st1, "THEIR YARDSTICK", 720, base - 462, 62, W("t5", 8), RED, "Anton", "slap", -3);
  L.pop(N.win(W("t5", 9) - 0.05, tP2), "WELL ABOVE AVERAGE", 540, Y2 - 170, 84, W("t5", 9), INKC, "Anton", "pop", -2);
  const st2 = N.win(tP2, S("t6")); el("rect", { x: 90, y: Y2 - 235, width: 900, height: 96, rx: 14, fill: "#FFFDF6", stroke: INKC, "stroke-width": 5 }, st2); L.pop(st2, "THE BEST COME TO MIND FIRST", 540, Y2 - 166, 66, W("t5", 11), "#2F6A22", "Anton", "slap", -2);
  L.pop(ink, "feel behind everyone?", 540, Y2 - 100, 40, W("t5", 4), "#2F6A22", "Patrick Hand", false); L.pop(ink, "talk to someone you trust", 540, Y2 - 56, 40, W("t5", 4) + 0.05, "#2F6A22", "Patrick Hand", false);
  const mo = mk(ink, "mo", 80, Y2 + 10, 0.5, S("t5") + 0.1); mo.face(0, "neutral").face(W("t5", 8), "wow"); const rue = mk(ink, "rue", 1000, Y2 + 10, 0.5, W("t5", 4)); rue.face(0, "smile");
  // ---------- B3: his yardstick; then what he did anyway
  const Y3 = Y(3), FL3 = Y3 + 200, tHurt = W("t6", 4) - 0.06, tCut = W("t6", 12); district(ink, FL3, Y3 - 1400, 13);
  const rgG = N.win(S("t6") - 0.1, tHurt); el("circle", { cx: 760, cy: Y3 - 420, r: 420, fill: "#FFB24A", opacity: 0.16 }, rgG); el("circle", { cx: 760, cy: Y3 - 420, r: 300, fill: "#FFD98A", opacity: 0.16 }, rgG);
  const rgI = el("g", { opacity: 0.8 }, rgG), rg = hero(rgI, "rengoku", 760, FL3 - 40, 1.5, -1); rg.turn(0, -0.2, 0).face(0, "smile").key(0, "armsCross", 0).sword(0, false, false);
  el("rect", { x: 420, y: Y3 - 1000, width: 640, height: 130, rx: 16, fill: "#0D0D0D", opacity: 0.92, transform: `rotate(-3 740 ${Y3 - 935})` }, rgG); L.pop(rgG, "HIS YARDSTICK", 740, Y3 - 905, 92, W("t6", 1), GOLD, "Anton", "slap", -3);
  N.plate(760, Y3 - 800, "RENGOKU", W("t6", 3), { size: 58, sub: "Flame Hashira", subFill: "#FFFDF6", until: tHurt - 0.05 });
  const gyG = el("g", {}, ink), g3 = hero(gyG, "gyutaro", 830, FL3 + 100, 1.3, -1); g3.turn(0, -0.5, 0).face(0, "smirk").key(0, "slump", 0).face(tCut, "wow"); N.ups.push((t) => { gyG.setAttribute("display", t >= tHurt ? "inline" : "none"); gyG.setAttribute("opacity", (1 - clamp((t - tCut - 0.2) / 0.6, 0, 1)).toFixed(2)); });
  DSK.ash(ink, 830, FL3 - 300, 300, tCut + 0.15, S("t7"), { n: 40 });
  const u3 = hero(ink, "uzui", 250, FL3 + 100, 1.3, -1); u3.turn(0, 0.5, 0).face(0, "sad").key(0, UP, 0).sword(0, false, false).key(tHurt, "kneel", 0.2).face(tHurt, "strain").sword(tHurt, true, false).key(W("t6", 8), "kamae", 0.25).face(W("t6", 8), "determined")
    .key(tCut - 0.3, "sweepBack", 0.14).key(tCut - 0.12, "sweep", 0.1).face(tCut - 0.1, "shout").move(tCut - 0.2, 470, 0.3, { run: null }).key(tCut + 0.5, "drawn", 0.3).face(tCut + 0.6, "tired");
  const hu = N.win(tHurt, W("t6", 10) - 0.06); el("rect", { x: 330, y: Y3 - 990, width: 720, height: 300, rx: 22, fill: "#0D0D0D", opacity: 0.92 }, hu);
  L.pop(hu, "POISONED.", 690, Y3 - 870, 110, W("t6", 4), SICK, "Anton", "slap", -2); L.pop(hu, "ONE HAND GONE.", 690, Y3 - 740, 100, W("t6", 5), "#FFFDF6", "Anton", "slap", -2);
  X.flash(tCut, { dur: 0.2, col: "#FFE2A8" }); X.impact(tCut + 0.02, { dur: 0.07 }); X.afterimage(u3, tCut - 0.2, tCut + 0.12, { n: 3, gap: 0.04 }); X.slash(560, FL3 - 380, 380, -160, -10, tCut - 0.08, { col: "#FFD98A" });
  const up = N.win(W("t6", 10) - 0.06, S("t7") - 0.05); el("path", { d: `M-200,${Y3 - 1010} H1300 V${Y3 - 650} L-200,${Y3 - 610} Z`, fill: "#0D0D0D", opacity: 0.94 }, up);
  L.pop(up, "AN UPPER RANK: DOWN.", 540, Y3 - 850, 100, W("t6", 10), GOLD, "Anton", "slap", -2); L.pop(up, "FIRST IN 113 YEARS", 540, Y3 - 730, 84, W("t6", 14), "#FFFDF6", "Anton", "pop", -2); L.pop(up, "with Tanjiro, Zenitsu, Inosuke and Nezuko", 540, Y3 - 660, 46, W("t6", 14) + 0.1, "#FFFDF6", "Patrick Hand", false);
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("t2") - 0.05, 440, Y0 - 500, 1.12, -2, 1], [W("t2", 3), 480, Y0 - 520, 1.0, 1, 1], [W("t2", 7), 500, Y0 - 540, 1.06, -1],
    [S("t3") - 0.05, 330, Y1 - 220, 1.2, 1, 1], [W("t3", 4) - 0.06, 540, Y1 - 250, 1.0, 0, 1], [W("t3", 7), 620, Y1 - 240, 1.06, -1], [tU, 600, Y1 - 240, 1.0, 0, 1], [W("uz", 5) - 0.05, 620, Y1 - 280, 1.08, 1, 1],
    [S("t5") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("t5", 8), 580, Y2 - 350, 1.06, 1], [tP2, 540, Y2 - 320, 1.02, -1, 1],
    [S("t6") - 0.1, 540, Y3 - 300, 1.0, 0, 1], [W("t6", 3), 620, Y3 - 340, 1.08, 1], [tHurt, 500, Y3 - 240, 1.06, -1, 1], [W("t6", 10) - 0.06, 540, Y3 - 280, 1.0, 0, 1], [tCut, 580, Y3 - 290, 1.06, 1],
    [S("t7") - 0.05, 440, Y0 - 620, 1.0, 0, 1], [W("t7", 4), 440, Y0 - 660, 1.06, 1], [t7b, 760, Y0 - 420, 1.1, 1, 1], [W("t7", 11), 780, Y0 - 430, 1.16, -1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "chime", at: 0.0, gain: -14 }, { type: "slap", at: W("t2", 3), gain: -8 }, { type: "thud", at: W("t2", 7), gain: -7 }, { type: "pop", at: S("t3") + 0.05, gain: -10 }, { type: "slap", at: W("t3", 4), gain: -8 }, { type: "slap", at: W("t3", 5), gain: -8 },
      { type: "pop", at: S("uz"), gain: -11 }, { type: "thud", at: W("uz", 5), gain: -8 }, { type: "blip", at: S("t5"), gain: -10 }, { type: "slap", at: W("t5", 8), gain: -9 }, { type: "pop", at: W("t5", 9), gain: -9 }, { type: "chime", at: W("t5", 11), gain: -10 },
      { type: "flame", at: W("t6", 1), gain: -11 }, { type: "thud", at: W("t6", 4), gain: -7 }, { type: "drop", at: W("t6", 5), gain: -9 }, { type: "slash", at: tCut, gain: -8 }, { type: "slap", at: W("t6", 10), gain: -8 }, { type: "pop", at: S("t7"), gain: -10 }, { type: "slap", at: W("t7", 4), gain: -8 }, { type: "pop", at: W("t7", 8), gain: -10 }, { type: "chime", at: W("t7", 11), gain: -9 }],
    punches: [{ t: W("t2", 7), z: 1.07 }, { t: W("t3", 5), z: 1.06 }, { t: W("uz", 5), z: 1.07 }, { t: tCut, z: 1.08 }, { t: W("t7", 11), z: 1.06 }],
    shakes: [{ t: W("t2", 7), a: 8 }, { t: W("uz", 5), a: 10 }, { t: tCut, a: 9 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick && DSK.tick(t); } });
})();
