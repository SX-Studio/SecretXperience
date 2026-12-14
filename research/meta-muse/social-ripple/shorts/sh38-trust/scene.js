/* Short 38: "You can't trust anyone." — Demon Slayer, Hashira Training E7 "Stone Hashira Gyomei Himejima" (manga ch. 135).
   Gyomei raised orphans at a temple. A demon got in; only the youngest, Sayo, hid behind him. He fought it with his fists until sunrise.
   She told the people who arrived: "He's a monster. He's the one who killed. The one who killed everyone." He was jailed and nearly executed
   ("If the Master hadn't intervened, I would've been executed. Afterward… I became truly distrustful.").
   Years later Tanjiro refuses his praise ("I'm asking you not to be so quick to acknowledge me!") and Gyomei answers:
   「疑いは晴れた。誰が何と言おうと私は君を認める」 ("You've dispelled my doubts. No matter what anyone says, I acknowledge you.")
   The volume 16 extra says Sayo meant the demon; that is for the pinned comment, not the narration.
   Fetchenhauer & Dunning (2010): people underestimate strangers' trustworthiness; you only get feedback when you trust.
   Rule 21: both children are on screen at frame 0 and the last line lands on them. Care: no deaths shown, the demon is a shadow. */
(function () {
  const K = SHORT({ keys: { "can't": 1, trust: 1, "anyone.": 1, Gyomei: 1, shielded: 1, child: 1, night: 1, "night.": 1, dawn: 1, "dawn,": 1, killed: 1, "everyone.": 1, nearly: 1, "executed.": 1, "no": 1, one: 1, strangers: 1, underestimated: 1, repay: 1, "trust.": 1, Never: 1, never: 1, "wrong.": 1, refused: 1, praise: 1, broke: 1, Another: 1, earned: 1, "back.": 1 },
    noCap: ["t1", "gy"], capStyle: "big", capY: 1390, fix: { t2: { 2: "Gyomei", 12: "dawn", 16: "adults:" }, t3: { 0: "He", 3: "executed.", 4: "He" }, t5: { 14: "trust," }, t6: { 9: "Gyomei's", 10: "answer:" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), D2 = DS2(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const tR = W("t7", 9) + 0.3, GOLD = "#F2C230";
  const PRAY = "pray", STAND = { torso: 0, head: 0, lL: 0, kL: 0, lR: 0, kR: 0, aL: 6, eL: -10, aR: -6, eR: 10, bL: 0, bR: 0 };
  // ---------- B0: frame 0: Gyomei in prayer, crying; the girl from his past (faint) on one side, Tanjiro on the other. The last line lands here
  const Y0 = Y(0), FL0 = Y0 + 340;
  DSK.forest(ink, -700, 1900, Y0 - 1900, FL0, { moon: [880, Y0 - 1250, 80], n: 7, seed: 11 });
  const sg0 = el("g", {}, ink), sy0 = hero(sg0, "sayo", 170, FL0 + 40, 2.4, -1); sy0.turn(0, 0.4, 0).face(0, "sad").key(0, "stand", 0);
  const t7a = S("t7") - 0.05, t7b = W("t7", 5) - 0.05; N.ups.push((t) => sg0.setAttribute("opacity", t >= t7a && t < tR ? 1 : 0.4));
  const g0 = hero(ink, "gyomei", 500, FL0 + 40, 1.42, -1); g0.turn(0, 0.2, 0).face(0, "sad").key(0, PRAY, 0).sword(0, false, false).cry(0, 1e9).turn(t7a, -0.4, 0).turn(t7b, 0.5, 0).face(t7b, "smile").turn(tR, 0.2, 0).face(tR, "sad");
  const tj0 = hero(ink, "tanjiro", 930, FL0 + 40, 1.25, -1); tj0.turn(0, -0.5, 0).face(0, "neutral").key(0, "stand", 0).sword(0, false, false).face(t7b, "smile").face(tR, "neutral");
  const f1 = N.win(t7a, t7b); el("rect", { x: 30, y: Y0 - 650, width: 520, height: 150, rx: 16, fill: "#0D0D0D", opacity: 0.92, transform: `rotate(-3 290 ${Y0 - 575})` }, f1); L.pop(f1, "ONE CHILD", 290, Y0 - 540, 104, S("t7"), "#FFFDF6", "Anton", "slap", -3);
  { const bb = el("rect", { x: 20, y: Y0 - 480, width: 500, height: 110, rx: 14, fill: "#0D0D0D", opacity: 0.92 }, f1); N.ups.push((t) => bb.setAttribute("display", t >= W("t7", 2) - 0.03 ? "inline" : "none")); } L.pop(f1, "BROKE HIS TRUST.", 270, Y0 - 400, 70, W("t7", 2), RED, "Anton", "pop", -2);
  const f2 = N.win(t7b, tR); el("rect", { x: 640, y: Y0 - 960, width: 560, height: 150, rx: 16, fill: "#0D0D0D", opacity: 0.92, transform: `rotate(3 920 ${Y0 - 885})` }, f2); L.pop(f2, "ANOTHER ONE", 920, Y0 - 850, 100, W("t7", 5), "#FFFDF6", "Anton", "slap", 3);
  { const eb = el("rect", { x: 650, y: Y0 - 800, width: 540, height: 120, rx: 14, fill: "#0D0D0D", opacity: 0.92 }, f2); N.ups.push((t) => eb.setAttribute("display", t >= W("t7", 7) - 0.03 ? "inline" : "none")); } L.pop(f2, "EARNED IT BACK.", 920, Y0 - 712, 78, W("t7", 7), GOLD, "Anton", "pop", 2);
  const hookOn = (t) => t < S("t2") - 0.03 || t >= tR, n0 = ink.childNodes.length; N.band(Y0, ["YOU CAN'T", 150], ["TRUST ANYONE.", 138], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: the temple, years before: all night between the child and the demon; then dawn, and what she said
  const Y1 = Y(1), FL1 = Y1 + 200, tDawn = W("t2", 11) - 0.05, tSay = W("t2", 13) - 0.05;
  D2.night(ink, -700, 1900, Y1 - 1195, FL1, { moon: [900, Y1 - 1000, 70], seed: 3 });
  el("rect", { x: -700, y: FL1 - 700, width: 1180, height: 700, fill: "#3B2E28", stroke: INKC, "stroke-width": 6 }, ink); el("path", { d: `M-700,${FL1 - 700} H560 L640,${FL1 - 640} H-700 Z`, fill: "#241A18", stroke: INKC, "stroke-width": 6 }, ink);
  [0, 1, 2].forEach((i) => { const x = -60 + i * 170; el("rect", { x, y: FL1 - 560, width: 150, height: 560, fill: "#E9DDC0", stroke: "#241A18", "stroke-width": 6, opacity: 0.85 }, ink); el("path", { d: `M${x + 75},${FL1 - 560} V${FL1} M${x},${FL1 - 380} h150 M${x},${FL1 - 190} h150`, stroke: "#241A18", "stroke-width": 4 }, ink); });
  el("rect", { x: -700, y: FL1, width: 2600, height: 560, fill: "#2A2A34" }, ink); el("path", { d: `M-700,${FL1} H1900`, stroke: INKC, "stroke-width": 6 }, ink);
  const dawnG = el("g", {}, ink), dr = el("rect", { x: -700, y: Y1 - 1195, width: 2600, height: 1955, fill: "#FFB868" }, dawnG); N.ups.push((t) => dr.setAttribute("opacity", (0.34 * clamp((t - tDawn) / 0.4, 0, 1)).toFixed(2)));
  // the demon: only a shadow with eyes, gone at sunrise
  const dem = el("g", {}, ink); el("path", { d: `M840,${FL1 + 30} C800,${FL1 - 300} 860,${FL1 - 620} 960,${FL1 - 700} C1040,${FL1 - 760} 1100,${FL1 - 640} 1090,${FL1 - 560} L1180,${FL1 - 600} L1120,${FL1 - 460} C1200,${FL1 - 300} 1180,${FL1 - 100} 1200,${FL1 + 30} Z`, fill: "#0A0A12", opacity: 0.94 }, dem);
  el("path", { d: `M830,${FL1 - 420} L720,${FL1 - 380} L740,${FL1 - 350} L700,${FL1 - 330} L850,${FL1 - 340} Z`, fill: "#0A0A12", opacity: 0.94 }, dem);
  [[940, -590], [1010, -600]].forEach(([x, y]) => el("ellipse", { cx: x, cy: FL1 + y, rx: 20, ry: 11, fill: "#FF4A3A" }, dem)); N.ups.push((t) => { dem.setAttribute("opacity", (1 - clamp((t - tDawn) / 0.3, 0, 1)).toFixed(2)); dem.setAttribute("transform", `translate(${(Math.sin(t * 9) * 8).toFixed(1)},0)`); });
  const sy = hero(ink, "sayo", 190, FL1 + 90, 1.75, -1); sy.turn(0, 0.5, 0).face(0, "wow").key(0, "stand", 0).cry(S("t2"), 1e9).face(tSay, "shout").key(tSay, "point", 0.2);
  const gyY = hero(ink, "gyomeiYoung", 470, FL1 + 100, 1.18, -1); gyY.turn(0, 0.5, 0).face(0, "strain").key(0, "ready", 0).hands(0, "fist", "fist").key(W("t2", 8) - 0.16, "windup", 0.12).key(W("t2", 8), "punch", 0.08).face(W("t2", 8), "shout").key(W("t2", 9) + 0.1, "ready", 0.2).key(W("t2", 10) - 0.1, "windup", 0.1).key(W("t2", 10), "punch", 0.08)
    .key(tDawn, "kneel", 0.3).face(tDawn, "tired").turn(tSay + 0.2, -0.3, 0.3).face(W("t2", 17), "wow");
  X.impact(W("t2", 8) + 0.02, { dur: 0.06 }); X.impact(W("t2", 10) + 0.02, { dur: 0.06 });
  // the adults who arrive: two lantern-lit figures at the edge
  const ad = N.win(tSay, S("t3") - 0.05); [[930, 1.0], [1070, 0.92]].forEach(([x, k]) => { const h = 560 * k; el("path", { d: `M${x - 60},${FL1 + 60} L${x - 70},${FL1 + 60 - h * 0.7} Q${x},${FL1 + 60 - h * 0.86} ${x + 70},${FL1 + 60 - h * 0.7} L${x + 60},${FL1 + 60} Z`, fill: "#1B1A24", stroke: INKC, "stroke-width": 5 }, ad); el("circle", { cx: x, cy: FL1 + 60 - h * 0.86, r: 52 * k, fill: "#1B1A24", stroke: INKC, "stroke-width": 5 }, ad); });
  el("circle", { cx: 850, cy: FL1 - 190, r: 34, fill: "#FFD98A", stroke: INKC, "stroke-width": 4 }, ad); el("circle", { cx: 850, cy: FL1 - 190, r: 90, fill: "#FFD98A", opacity: 0.18 }, ad);
  N.plate(250, Y1 - 600, "GYOMEI", S("t2") + 0.05, { size: 60, sub: "years before", subFill: "#FFFDF6", until: W("t2", 3) - 0.1 });
  const h2 = N.win(W("t2", 3) - 0.08, tDawn); el("path", { d: `M-200,${Y1 - 1000} H1300 V${Y1 - 640} L-200,${Y1 - 590} Z`, fill: "#0D0D0D", opacity: 0.94 }, h2);
  L.pop(h2, "HE SHIELDED ONE CHILD", 540, Y1 - 850, 92, W("t2", 3), "#FFFDF6", "Anton", "slap", -2); L.pop(h2, "ALL NIGHT.", 540, Y1 - 690, 150, W("t2", 9), GOLD, "Anton", "slap", -2);
  const dn = N.win(tDawn, tSay); el("rect", { x: 280, y: Y1 - 900, width: 520, height: 140, rx: 16, fill: "#0D0D0D", opacity: 0.92, transform: `rotate(-3 540 ${Y1 - 830})` }, dn); L.pop(dn, "AT DAWN", 540, Y1 - 800, 96, W("t2", 11), GOLD, "Anton", "slap", -3);
  const kq = N.win(W("t2", 17) - 0.06, S("t3") - 0.05); el("path", { d: `M-200,${Y1 - 1000} H1300 V${Y1 - 640} L-200,${Y1 - 590} Z`, fill: "#0D0D0D", opacity: 0.94 }, kq);
  L.pop(kq, "“HE KILLED", 540, Y1 - 850, 120, W("t2", 17), "#FFFDF6", "Anton", "slap", -2); L.pop(kq, "EVERYONE.”", 540, Y1 - 690, 150, W("t2", 19), RED, "Anton", "slap", -2);
  // ---------- B2: a cell
  const Y2 = Y(2), FL2 = Y2 + 200; el("rect", { x: -700, y: Y2 - 1400, width: 2600, height: 1600, fill: "#1C1B24" }, ink); el("rect", { x: -700, y: FL2, width: 2600, height: 560, fill: "#12111A" }, ink);
  el("path", { d: `M300,${Y2 - 1400} L780,${Y2 - 1400} L1100,${FL2} L-20,${FL2} Z`, fill: "#FFE2A8", opacity: 0.08 }, ink);
  const gp = hero(ink, "gyomeiYoung", 540, FL2 + 90, 1.25, -1); gp.turn(0, 0.15, 0).face(0, "sad").key(0, "kneel", 0).cry(0, 1e9);
  for (let x = 40; x <= 1040; x += 125) el("rect", { x: x - 16, y: Y2 - 1400, width: 32, height: 1640, fill: "#3A3846", stroke: INKC, "stroke-width": 5 }, ink);
  [Y2 - 700, Y2 + 120].forEach((y) => el("rect", { x: -700, y: y - 20, width: 2600, height: 40, fill: "#3A3846", stroke: INKC, "stroke-width": 5 }, ink));
  const ex = N.win(W("t3", 2) - 0.06, S("t5") - 0.08); el("rect", { x: 90, y: Y2 - 990, width: 900, height: 330, rx: 22, fill: "#0D0D0D", opacity: 0.92 }, ex);
  L.pop(ex, "NEARLY EXECUTED.", 540, Y2 - 850, 112, W("t3", 2), "#FFFDF6", "Anton", "slap", -2); L.pop(ex, "TRUSTED NO ONE.", 540, Y2 - 712, 112, W("t3", 5), GOLD, "Anton", "slap", -2);
  // ---------- B3: the study: strangers on video, a trust game; guessed vs actual; and why the guess never gets corrected
  const Y3 = Y(3), tP2 = W("t5", 13) - 0.06; N.floor(Y3 - 150);
  L.pop(ink, "Fetchenhauer & Dunning, 2010 · a trust game", 540, Y3 - 900, 36, S("t5") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "WOULD A STRANGER REPAY YOUR TRUST?", 540, Y3 - 800, 62, S("t5") - 0.06, INKC, "Anton", false, -2);
  const st1 = N.win(S("t5") - 0.02, tP2);
  for (let i = 0; i < 8; i++) { const x = 155 + i * 110, y = Y3 - 665; el("rect", { x: x - 46, y: y - 56, width: 92, height: 112, rx: 10, fill: "#DCE6F2", stroke: INKC, "stroke-width": 4 }, st1); el("circle", { cx: x, cy: y - 14, r: 20, fill: ["#E9C4A2", "#C98F66", "#F4D9C4", "#8E5E3E"][i % 4], stroke: INKC, "stroke-width": 3 }, st1); el("path", { d: `M${x - 30},${y + 54} q30,-52 60,0 Z`, fill: ["#6E8FB4", "#B46E6E", "#7FA66E", "#A68A4E"][i % 4], stroke: INKC, "stroke-width": 3 }, st1); }
  [["PEOPLE GUESSED", 0.42, "#B9B4A6", W("t5", 5)], ["ACTUALLY REPAID", 0.9, "#8BC46A", W("t5", 10)]].forEach(([name, v, col, at], i) => { const y = Y3 - 560 + i * 150; const r = el("rect", { x: 150, y, width: 0, height: 108, rx: 12, fill: col, stroke: INKC, "stroke-width": 5 }, st1), lab = D2.txt(st1, name, 172, y + 72, 50, INKC, "Anton"); lab.setAttribute("text-anchor", "start");
    N.ups.push((t) => { const u = ease(clamp((t - at) / 0.5, 0, 1)); r.setAttribute("width", t >= at ? (330 + v * 480 * u).toFixed(0) : 0); lab.setAttribute("opacity", t >= at ? 1 : 0); }); });
  L.pop(st1, "UNDERESTIMATED", 560, Y3 - 215, 92, W("t5", 10) + 0.25, RED, "Anton", "slap", -3);
  const st2 = N.win(tP2, S("t6")); const cardA = el("g", {}, st2); D2.card(cardA, 290, Y3 - 500, 440, 420, "#E6F4DC"); D2.txt(cardA, "YOU TRUST", 290, Y3 - 620, 64, "#2F6A22", "Anton"); D2.txt(cardA, "you see how", 290, Y3 - 520, 48, "#3B2A22", "Patrick Hand"); D2.txt(cardA, "it turns out", 290, Y3 - 465, 48, "#3B2A22", "Patrick Hand"); D2.txt(cardA, "✓ or ✗", 290, Y3 - 360, 76, "#2F6A22", "Anton");
  const cardB = el("g", {}, st2); N.ups.push((t) => cardB.setAttribute("display", t >= W("t5", 13) + 0.25 ? "inline" : "none")); D2.card(cardB, 790, Y3 - 500, 440, 420, "#F4DCDC"); D2.txt(cardB, "YOU NEVER TRUST", 790, Y3 - 620, 54, RED, "Anton"); D2.txt(cardB, "nothing comes back", 790, Y3 - 520, 46, "#3B2A22", "Patrick Hand");
  L.pop(st2, "?", 790, Y3 - 350, 190, W("t5", 17), RED, "Anton", "pop", 4);
  L.pop(st2, "YOU NEVER LEARN YOU WERE WRONG", 540, Y3 - 205, 62, W("t5", 18), INKC, "Anton", "slap", -2); L.pop(st2, "one study · direction shown, not the size", 540, Y3 - 160, 32, W("t5", 18) + 0.2, L.GREY, "Patrick Hand", false);
  L.pop(ink, "hard to trust anyone?", 540, Y3 - 112, 42, W("t5", 5), "#2F6A22", "Patrick Hand", false); L.pop(ink, "talk to someone you trust", 540, Y3 - 64, 42, W("t5", 5) + 0.05, "#2F6A22", "Patrick Hand", false);
  const kai = mk(ink, "kai", 80, Y3 + 10, 0.5, S("t5") + 0.1); kai.face(0, "neutral").face(W("t5", 10), "wow").face(W("t5", 18), "smile"); const rue = mk(ink, "rue", 1000, Y3 + 10, 0.5, W("t5", 5)); rue.face(0, "smile");
  // ---------- B4: years later: the boy who would not take praise he had not earned, and the answer
  const Y4 = Y(4), FL4 = Y4 + 200, tQ = S("gy") - 0.05; DSK.forest(ink, -700, 1900, Y4 - 1400, FL4, { moon: [860, Y4 - 1020, 70], n: 6, seed: 4 });
  el("ellipse", { cx: 1010, cy: FL4 - 130, rx: 250, ry: 230, fill: "#6E6A78", stroke: INKC, "stroke-width": 6 }, ink); el("path", { d: `M840,${FL4 - 240} q60,-70 150,-60 M900,${FL4 - 40} q90,30 180,-20`, fill: "none", stroke: "#4A4656", "stroke-width": 6 }, ink);
  const g4 = hero(ink, "gyomei", 300, FL4 + 110, 1.2, -1); g4.turn(0, 0.5, 0).face(0, "sad").key(0, PRAY, 0).sword(0, false, false).cry(0, 1e9).face(S("gy"), "talk").key(W("gy", 5) - 0.1, { torso: 6, head: 8, aR: -62, eR: -20, aL: 6, eL: -10 }, 0.35).face(W("gy", 7) + 0.3, "smile");
  const t4 = hero(ink, "tanjiro", 760, FL4 + 110, 1.2, -1); t4.turn(0, -0.5, 0).face(0, "determined").key(0, "stand", 0).sword(0, false, false).key(W("t6", 4) - 0.1, "bow", 0.2).face(W("t6", 4), "shout").key(W("t6", 9), STAND, 0.3).face(W("t6", 9), "neutral").face(W("gy", 5), "wow").cry(W("gy", 6), 1e9);
  N.plate(760, Y4 - 560, "TANJIRO", S("t6") + 0.05, { size: 58, until: W("t6", 4) - 0.1 });
  const rf = N.win(W("t6", 4) - 0.06, tQ); el("path", { d: `M-200,${Y4 - 1000} H1300 V${Y4 - 640} L-200,${Y4 - 590} Z`, fill: "#0D0D0D", opacity: 0.94 }, rf);
  L.pop(rf, "“DON'T ACKNOWLEDGE ME", 540, Y4 - 850, 92, W("t6", 4), "#FFFDF6", "Anton", "slap", -2); L.pop(rf, "SO QUICKLY!”", 540, Y4 - 700, 140, W("t6", 7), GOLD, "Anton", "slap", -2);
  const aq = N.win(tQ, S("t7") - 0.05); { const nb = ink.childNodes.length; N.burst(540, Y4 - 700, 120, 900, 26, "#B9D98A", 0.18); Array.from(ink.childNodes).slice(nb).forEach((nd) => { if (nd !== aq) aq.appendChild(nd); }); }
  el("rect", { x: 50, y: Y4 - 1010, width: 980, height: 430, rx: 26, fill: "#10180E", opacity: 0.88 }, aq);
  L.pop(aq, "NO MATTER WHAT", 540, Y4 - 905, 84, S("gy"), "#FFFDF6", "Anton", "pop", -2); L.pop(aq, "ANYONE SAYS,", 540, Y4 - 810, 84, W("gy", 3), "#FFFDF6", "Anton", "pop", -2);
  L.pop(aq, "I ACKNOWLEDGE YOU.", 540, Y4 - 690, 112, W("gy", 5), "#B9E07A", "Anton", "slap", -2); L.pop(aq, "誰が何と言おうと私は君を認める", 540, Y4 - 615, 38, W("gy", 5) + 0.1, "#F4E3A1", "Patrick Hand", false);
  N.plate(300, Y4 - 520, "GYOMEI", tQ, { size: 58, sub: "Stone Hashira", subFill: "#FFFDF6", until: W("gy", 5) - 0.1 });
  X.flash(W("gy", 5), { dur: 0.18, col: "#E2F6C8" });
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("t2") - 0.05, 500, Y1 - 232, 1.0, 0, 1], [W("t2", 3), 520, Y1 - 260, 1.06, 1], [W("t2", 8) - 0.1, 640, Y1 - 250, 1.12, -1],
    [tDawn, 540, Y1 - 232, 1.0, 0, 1], [tSay, 420, Y1 - 220, 1.14, -1, 1], [W("t2", 17) - 0.06, 540, Y1 - 260, 1.02, 1, 1],
    [S("t3") - 0.05, 540, Y2 - 250, 1.0, 0, 1], [W("t3", 5), 540, Y2 - 290, 1.08, -1],
    [S("t5") - 0.1, 540, Y3 - 330, 1.0, 0, 1], [W("t5", 5), 560, Y3 - 345, 1.04, 1], [tP2, 540, Y3 - 330, 1.03, -1, 1], [W("t5", 17), 560, Y3 - 340, 1.06, 1],
    [S("t6") - 0.1, 600, Y4 - 232, 1.0, 0, 1], [W("t6", 4) - 0.06, 540, Y4 - 270, 1.04, -1, 1], [tQ, 540, Y4 - 232, 1.0, 0, 1], [W("gy", 3), 540, Y4 - 270, 1.04, 1], [W("gy", 5) - 0.05, 540, Y4 - 300, 1.08, -1, 1],
    [t7a, 330, Y0 - 250, 1.15, -1, 1], [W("t7", 2), 350, Y0 - 270, 1.2, 1], [t7b, 800, Y0 - 430, 1.12, 1, 1], [W("t7", 7), 810, Y0 - 450, 1.17, -1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "chime", at: 0.0, gain: -14 }, { type: "slap", at: W("t2", 3), gain: -8 }, { type: "thud", at: W("t2", 8), gain: -7 }, { type: "thud", at: W("t2", 10), gain: -7 }, { type: "chime", at: tDawn, gain: -11 }, { type: "slap", at: W("t2", 17), gain: -7 }, { type: "heart", at: W("t2", 19) + 0.2, gain: -9 },
      { type: "thud", at: W("t3", 2), gain: -7 }, { type: "slap", at: W("t3", 5), gain: -8 }, { type: "blip", at: W("t5", 5), gain: -10 }, { type: "chime", at: W("t5", 10), gain: -10 }, { type: "slap", at: W("t5", 10) + 0.25, gain: -9 }, { type: "pop", at: W("t5", 17), gain: -9 }, { type: "slap", at: W("t5", 18), gain: -9 },
      { type: "slap", at: W("t6", 4), gain: -8 }, { type: "pop", at: S("gy"), gain: -11 }, { type: "chime", at: W("gy", 5), gain: -9 }, { type: "slap", at: S("t7"), gain: -8 }, { type: "slap", at: W("t7", 5), gain: -8 }, { type: "chime", at: W("t7", 7), gain: -9 }],
    punches: [{ t: W("t2", 8), z: 1.07 }, { t: W("t2", 19), z: 1.07 }, { t: W("t3", 2), z: 1.06 }, { t: W("gy", 5), z: 1.06 }, { t: W("t7", 7), z: 1.05 }],
    shakes: [{ t: W("t2", 8), a: 10 }, { t: W("t2", 10), a: 8 }, { t: W("t2", 19), a: 7 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick && DSK.tick(t); } });
})();
