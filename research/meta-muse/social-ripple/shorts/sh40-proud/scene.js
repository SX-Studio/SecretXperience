/* Short 40: "You never made them proud." — Demon Slayer, Mugen Train (film; TV arc E3 and E7).
   Kyojuro tells his father he has become a Hashira. Shinjuro, turned away: "Worthless. It means nothing. You're not going to amount to anything anyway. Neither you… nor I."
   His mother Ruka, before she died: 「弱き人を助けることは強く生まれた者の責務です」 ("It is the duty of those born strong to help the weak.")
   On the train all 200 passengers survive. Dying, he asks her "Do you think I did it right?" and sees her answer "You made me proud" (kept for the pinned comment).
   Creswell et al. (2005), 85 participants: a values-affirmation task before a lab stress challenge gave a significantly lower cortisol response than a control task.
   Rule 21: his father's turned back is on screen at frame 0 and is where the last line starts. Care: no death shown. */
(function () {
  const K = SHORT({ keys: { never: 1, "proud.": 1, Rengoku: 1, "Hashira.": 1, father: 1, "nothing.": 1, mother: 1, one: 1, "sentence:": 1, "sentence.": 1, reflected: 1, values: 1, lower: 1, stress: 1, "praise.": 1, "200": 1, passengers: 1, alive: 1, "it.": 1, Know: 1, for: 1, "anyway.": 1 },
    noCap: ["t1", "rk"], capStyle: "big", capY: 1390, fix: { t3: { 6: "sentence:" }, t7: { 4: "it.", 5: "Know" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), D2 = DS2(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const tR = W("t7", 9) + 0.3, GOLD = "#F2C230", FLAME = "#FFB24A";
  const SIT = { torso: 0, head: 4, lL: -84, kL: 6, lR: -84, kR: 6, aL: 10, eL: -30, aR: -10, eR: 30 }, STAND = { torso: 0, head: 0, lL: 0, kL: 0, lR: 0, kR: 0, aL: 6, eL: -10, aR: -6, eR: 10, bL: 0, bR: 0 }, BOWED = Object.assign({}, STAND, { torso: 6, head: 16, aL: 10, aR: -10 });
  const room = (p, fl, top, warm, fh = 560) => { el("rect", { x: -700, y: top, width: 2600, height: fl - top, fill: warm ? "#E9D2A6" : "#B9A98A" }, p);
    for (let x = -640; x < 1900; x += 230) { el("rect", { x, y: fl - 760, width: 210, height: 760, fill: warm ? "#FBF2DC" : "#E4DAC2", stroke: "#4A3A2A", "stroke-width": 6 }, p); el("path", { d: `M${x + 105},${fl - 760} V${fl} M${x},${fl - 510} h210 M${x},${fl - 255} h210`, stroke: "#4A3A2A", "stroke-width": 4 }, p); }
    el("rect", { x: -700, y: fl - 830, width: 2600, height: 70, fill: "#4A3A2A", stroke: INKC, "stroke-width": 5 }, p); el("rect", { x: -700, y: fl, width: 2600, height: fh, fill: warm ? "#C9B77A" : "#9A9460" }, p); el("path", { d: `M-700,${fl} H1900`, stroke: INKC, "stroke-width": 6 }, p);
    for (let x = -640; x < 1900; x += 330) el("path", { d: `M${x},${fl} l-60,${fh}`, stroke: "#5A5230", "stroke-width": 4, opacity: 0.6 }, p); };
  // ---------- B0: frame 0: Rengoku has just told him; his father sits turned away. Also the second hook (t2) and the last line (t7)
  const Y0 = Y(0), FL0 = Y0 + 340, t7b = W("t7", 5) - 0.05; room(ink, FL0, Y0 - 1900, false, 665);
  el("rect", { x: -700, y: Y0 - 1900, width: 2600, height: 2905, fill: "#1A1830", opacity: 0.34 }, ink);
  const sj = hero(ink, "shinjuro", 800, FL0 + 40, 1.35, -1); sj.turn(0, 0.5, 0).face(0, "cold").key(0, Object.assign({}, SIT, { torso: 8, head: 14 }), 0);
  el("path", { d: `M990,${FL0 + 10} q-6,-70 20,-84 h30 q26,14 20,84 Z M1010,${FL0 - 74} v-26 h30 v26`, fill: "#D9D4C6", stroke: INKC, "stroke-width": 5 }, ink);
  const r0 = hero(ink, "rengoku", 330, FL0 + 30, 1.5, -1); r0.turn(0, 0.4, 0).face(0, "smile").key(0, BOWED, 0).sword(0, false, false).key(S("t2"), STAND, 0.3).face(W("t2", 6), "sad").key(W("t2", 6), BOWED, 0.3)
    .key(S("t7") - 0.1, BOWED, 0).face(S("t7") - 0.1, "sad").key(t7b, Object.assign({}, STAND, { head: -8, aL: 20, eL: -100, aR: -20, eR: 100 }), 0.3).face(t7b, "determined").face(W("t7", 9), "smile").key(tR, BOWED, 0).face(tR, "smile");
  N.plate(330, Y0 - 830, "RENGOKU", S("t2") + 0.05, { size: 66, sub: "the new Flame Hashira", subFill: "#FFFDF6", until: W("t2", 6) - 0.1 });
  const h2 = N.win(W("t2", 6) - 0.08, S("t3") - 0.05); el("path", { d: `M-200,${Y0 - 1230} H1300 V${Y0 - 870} L-200,${Y0 - 820} Z`, fill: "#0D0D0D", opacity: 0.94 }, h2);
  L.pop(h2, "HIS FATHER:", 540, Y0 - 1085, 100, W("t2", 6), "#FFFDF6", "Anton", "slap", -2); L.pop(h2, "“IT MEANS NOTHING.”", 540, Y0 - 925, 104, W("t2", 9), RED, "Anton", "slap", -2);
  N.plate(820, Y0 - 560, "SHINJURO", W("t2", 6), { size: 54, sub: "his father", subFill: "#FFFDF6", until: S("t3") - 0.1 });
  const f1 = N.win(S("t7") - 0.05, t7b); el("rect", { x: 430, y: Y0 - 900, width: 700, height: 270, rx: 20, fill: "#0D0D0D", opacity: 0.92 }, f1);
  L.pop(f1, "THEY MAY NEVER", 780, Y0 - 790, 96, S("t7"), "#FFFDF6", "Anton", "pop", -2); L.pop(f1, "SAY IT.", 780, Y0 - 670, 112, W("t7", 3), RED, "Anton", "slap", -2);
  const f2 = N.win(t7b, tR); el("rect", { x: 20, y: Y0 - 1220, width: 700, height: 270, rx: 20, fill: "#1A0E08", opacity: 0.9 }, f2);
  L.pop(f2, "KNOW WHAT", 370, Y0 - 1110, 96, W("t7", 5), "#FFFDF6", "Anton", "pop", -2); L.pop(f2, "YOU'RE FOR.", 370, Y0 - 990, 112, W("t7", 7), FLAME, "Anton", "slap", -2);
  const fl = el("g", {}, f2), fcx = 350, fcy = Y0 - 260; el("path", { d: "M0,56 C-52,30 -44,-26 -12,-58 C-10,-30 6,-26 10,-48 C44,-14 54,30 0,56 Z", fill: "#FF7A2E", stroke: INKC, "stroke-width": 5, "stroke-linejoin": "round" }, fl); el("path", { d: "M0,46 C-26,30 -22,0 -4,-18 C0,0 12,2 12,-10 C28,12 28,34 0,46 Z", fill: "#FFD66B" }, fl);
  N.ups.push((t) => { const on = t >= W("t7", 7) - 0.05 && t < tR, u = clamp((t - W("t7", 7) + 0.05) / 0.25, 0, 1), k = (0.4 + 0.9 * u) * (1 + 0.08 * Math.sin(t * 26)); fl.setAttribute("display", on ? "inline" : "none"); fl.setAttribute("transform", `translate(${fcx},${fcy}) scale(${k.toFixed(3)})`); });
  const hookOn = (t) => t < S("t2") - 0.03 || t >= tR, n0 = ink.childNodes.length; N.band(Y0, ["YOU NEVER MADE", 128], ["THEM PROUD.", 156], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: years earlier: his mother, and the sentence
  const Y1 = Y(1), FL1 = Y1 + 200, tQ = S("rk") - 0.05; room(ink, FL1, Y1 - 1195, true);
  el("rect", { x: 520, y: FL1 + 40, width: 620, height: 110, rx: 30, fill: "#F4F1EA", stroke: INKC, "stroke-width": 5 }, ink);
  const rk = hero(ink, "ruka", 800, FL1 + 110, 1.5, -1); rk.turn(0, -0.5, 0).face(0, "neutral").key(0, SIT, 0).face(tQ, "talk").face(W("rk", 11) + 0.4, "smile").key(W("rk", 8), Object.assign({}, SIT, { head: 8, aR: -40, eR: -30 }), 0.4);
  const kd = hero(ink, "kyojuroKid", 330, FL1 + 110, 1.5, -1); kd.turn(0, 0.5, 0).face(0, "neutral").key(0, "stand", 0).face(W("rk", 6), "wow").face(W("rk", 11), "determined");
  N.plate(800, Y1 - 560, "RUKA", S("t3") + 0.05, { size: 58, sub: "his mother", subFill: "#3B2A22", until: W("t3", 5) - 0.1 });
  const os = N.win(W("t3", 5) - 0.06, tQ); el("rect", { x: 170, y: Y1 - 940, width: 740, height: 150, rx: 16, fill: "#0D0D0D", opacity: 0.92, transform: `rotate(-3 540 ${Y1 - 865})` }, os); L.pop(os, "ONE SENTENCE", 540, Y1 - 830, 110, W("t3", 5), GOLD, "Anton", "slap", -3);
  const kq = N.win(tQ, S("t5") - 0.08); { const nb = ink.childNodes.length; N.burst(540, Y1 - 700, 120, 900, 26, FLAME, 0.2); Array.from(ink.childNodes).slice(nb).forEach((nd) => { if (nd !== kq) kq.appendChild(nd); }); }
  el("rect", { x: 50, y: Y1 - 1010, width: 980, height: 480, rx: 26, fill: "#1A0E08", opacity: 0.88 }, kq);
  L.pop(kq, "IT IS THE DUTY", 540, Y1 - 900, 92, S("rk"), "#FFFDF6", "Anton", "pop", -2); L.pop(kq, "OF THOSE BORN STRONG", 540, Y1 - 800, 92, W("rk", 4), "#FFFDF6", "Anton", "pop", -2);
  L.pop(kq, "TO HELP THE WEAK.", 540, Y1 - 675, 116, W("rk", 8), FLAME, "Anton", "slap", -2); L.pop(kq, "弱き人を助けることは強く生まれた者の責務です", 540, Y1 - 590, 34, W("rk", 8) + 0.1, "#F4E3A1", "Patrick Hand", false);
  X.flash(W("rk", 8), { dur: 0.18, col: "#FFE2A8" });
  // ---------- B2: the study: values first, then a stress test; the stress hormone response
  const Y2 = Y(2), tP2 = W("t5", 9) - 0.06; N.floor(Y2 - 150);
  L.pop(ink, "Creswell and colleagues, 2005 · 85 people · a lab stress test", 540, Y2 - 900, 34, S("t5") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "BEFORE A HARD TEST…", 540, Y2 - 790, 80, S("t5") - 0.06, INKC, "Anton", false, -2);
  const st1 = N.win(S("t5") - 0.02, tP2); D2.card(st1, 540, Y2 - 480, 760, 420, "#FFF3D6"); D2.txt(st1, "first, they thought about", 540, Y2 - 600, 50, "#3B2A22", "Patrick Hand");
  L.pop(st1, "THE VALUE THAT", 540, Y2 - 490, 92, W("t5", 3), "#B4541E", "Anton", "pop", -2); L.pop(st1, "MATTERS MOST TO THEM", 540, Y2 - 385, 80, W("t5", 6), "#B4541E", "Anton", "slap", -2);
  const st2 = N.win(tP2, S("t6")); L.pop(st2, "STRESS HORMONE RESPONSE (CORTISOL)", 540, Y2 - 690, 52, tP2 + 0.02, INKC, "Anton", false);
  [["NO VALUES TASK", 0.92, "#B9B4A6", tP2 + 0.05], ["VALUES FIRST", 0.5, "#8BC46A", W("t5", 11)]].forEach(([name, v, col, at], i) => { const y = Y2 - 640 + i * 170; const r = el("rect", { x: 190, y, width: 0, height: 116, rx: 12, fill: col, stroke: INKC, "stroke-width": 5 }, st2), lab = D2.txt(st2, name, 212, y + 76, 50, INKC, "Anton"); lab.setAttribute("text-anchor", "start");
    N.ups.push((t) => { const u = ease(clamp((t - at) / 0.5, 0, 1)); r.setAttribute("width", t >= at ? (160 + v * 560 * u).toFixed(0) : 0); lab.setAttribute("opacity", t >= at ? 1 : 0); }); });
  L.pop(st2, "LOWER ↓", 560, Y2 - 240, 104, W("t5", 11), "#2F6A22", "Anton", "slap", -3); L.pop(st2, "one experiment · direction shown, not the size", 540, Y2 - 172, 34, W("t5", 11) + 0.2, L.GREY, "Patrick Hand", false);
  L.pop(ink, "feel like a disappointment?", 540, Y2 - 112, 42, W("t5", 3), "#2F6A22", "Patrick Hand", false); L.pop(ink, "talk to someone you trust", 540, Y2 - 64, 42, W("t5", 3) + 0.05, "#2F6A22", "Patrick Hand", false);
  const kai = mk(ink, "kai", 80, Y2 + 10, 0.5, S("t5") + 0.1); kai.face(0, "neutral").face(W("t5", 11), "smile"); const rue = mk(ink, "rue", 1000, Y2 + 10, 0.5, W("t5", 3)); rue.face(0, "smile").key(W("t5", 11), "cheer", 0.3);
  // ---------- B3: no praise ever came; the train at sunrise, everyone alive
  const Y3 = Y(3), FL3 = Y3 + 200, tP = W("t6", 6) - 0.06; D2.dawn(ink, -700, 1900, Y3 - 1300, FL3, { sunX: 500, gh: 690, u: () => 1 });
  D2.carriage(ink, 930, FL3 + 60, 0.85, 82); D2.carriage(ink, 560, FL3 + 36, 0.8, 7); D2.train(ink, 150, FL3 + 44, 0.85, { tilt: -15 });
  const r3 = hero(ink, "rengoku", 560, FL3 + 110, 1.4, -1); r3.turn(0, 0.2, 0).face(0, "sad").key(0, BOWED, 0).sword(0, false, false).key(tP, "kamae", 0.25).sword(tP, true, true).face(tP, "determined").face(W("t6", 10), "smile");
  const np = N.win(S("t6") - 0.05, tP); el("circle", { cx: 860, cy: Y3 - 760, r: 215, fill: "#2C2A3A", stroke: INKC, "stroke-width": 7 }, np); const sv = hero(np, "shinjuro", 800, Y3 - 600, 0.62, -1); sv.turn(0, 0.5, 0).face(0, "cold").key(0, Object.assign({}, SIT, { torso: 8, head: 14 }), 0);
  el("rect", { x: 60, y: Y3 - 940, width: 560, height: 250, rx: 20, fill: "#0D0D0D", opacity: 0.92 }, np); L.pop(np, "HIS FATHER'S PRAISE:", 340, Y3 - 840, 62, S("t6"), "#FFFDF6", "Anton", "pop", -2); L.pop(np, "NEVER CAME.", 340, Y3 - 735, 96, W("t6", 1), RED, "Anton", "slap", -2);
  const pa = N.win(W("t6", 8) - 0.06, S("t7") - 0.05); el("path", { d: `M-200,${Y3 - 1010} H1300 V${Y3 - 650} L-200,${Y3 - 610} Z`, fill: "#0D0D0D", opacity: 0.94 }, pa);
  L.pop(pa, "200 PASSENGERS.", 540, Y3 - 850, 124, W("t6", 8), GOLD, "Anton", "slap", -2); L.pop(pa, "EVERY ONE ALIVE.", 540, Y3 - 705, 112, W("t6", 10), "#FFFDF6", "Anton", "slap", -2);
  X.flame(700, Y3 - 80, 320, -200, 10, tP, { dur: 0.9, w: 70 }); X.flash(W("t6", 8), { dur: 0.18, col: "#FFE2A8" });
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("t2") - 0.05, 360, Y0 - 520, 1.2, -2, 1], [W("t2", 3), 390, Y0 - 540, 1.26, 1], [W("t2", 6) - 0.08, 540, Y0 - 500, 1.0, 0, 1], [W("t2", 9), 600, Y0 - 520, 1.06, 1],
    [S("t3") - 0.05, 700, Y1 - 220, 1.16, -1, 1], [W("t3", 5) - 0.06, 540, Y1 - 250, 1.0, 0, 1], [tQ, 540, Y1 - 232, 1.0, 0, 1], [W("rk", 4), 550, Y1 - 270, 1.04, 1], [W("rk", 8) - 0.05, 540, Y1 - 300, 1.08, -1, 1],
    [S("t5") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("t5", 6), 560, Y2 - 345, 1.05, 1], [tP2, 540, Y2 - 330, 1.03, -1, 1],
    [S("t6") - 0.1, 540, Y3 - 300, 1.0, 0, 1], [W("t6", 1), 600, Y3 - 330, 1.06, 1], [tP, 540, Y3 - 240, 1.06, -1, 1], [W("t6", 8) - 0.06, 540, Y3 - 280, 1.0, 0, 1], [W("t6", 10), 560, Y3 - 300, 1.06, 1],
    [S("t7") - 0.05, 780, Y0 - 330, 1.1, 1, 1], [W("t7", 3), 800, Y0 - 350, 1.16, -1], [t7b, 380, Y0 - 600, 1.0, 0, 1], [W("t7", 7), 380, Y0 - 620, 1.07, -1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "chime", at: 0.0, gain: -14 }, { type: "pop", at: S("t2") + 0.05, gain: -9 }, { type: "slap", at: W("t2", 6), gain: -8 }, { type: "thud", at: W("t2", 9), gain: -7 }, { type: "heart", at: W("t2", 11) + 0.3, gain: -9 },
      { type: "pop", at: S("t3") + 0.05, gain: -10 }, { type: "slap", at: W("t3", 5), gain: -8 }, { type: "pop", at: S("rk"), gain: -11 }, { type: "flame", at: W("rk", 8), gain: -10 },
      { type: "pop", at: W("t5", 3), gain: -9 }, { type: "slap", at: W("t5", 6), gain: -9 }, { type: "blip", at: tP2 + 0.05, gain: -9 }, { type: "chime", at: W("t5", 11), gain: -9 },
      { type: "thud", at: W("t6", 1), gain: -8 }, { type: "flame", at: tP, gain: -9 }, { type: "slap", at: W("t6", 8), gain: -8 }, { type: "slap", at: W("t6", 10), gain: -8 }, { type: "thud", at: W("t7", 3), gain: -8 }, { type: "pop", at: W("t7", 5), gain: -10 }, { type: "flame", at: W("t7", 7), gain: -10 }, { type: "chime", at: W("t7", 9), gain: -9 }],
    punches: [{ t: W("t2", 9), z: 1.07 }, { t: W("rk", 8), z: 1.06 }, { t: W("t6", 8), z: 1.07 }, { t: W("t7", 7), z: 1.06 }],
    shakes: [{ t: W("t2", 9), a: 8 }, { t: W("t6", 8), a: 7 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick && DSK.tick(t); } });
})();
