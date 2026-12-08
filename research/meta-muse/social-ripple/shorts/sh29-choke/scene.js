/* Short 29: "You choke under pressure." — Demon Slayer S1 E17 (Mount Natagumo): Zenitsu, terrified of the spider demon, passes out,
   then fights in his sleep with the only one of the six forms he could learn: Thunder Breathing, First Form: Thunderclap and Flash, Sixfold
   (雷の呼吸 壱ノ型 霹靂一閃 六連). His teacher Jigoro: "If you can only do one thing, hone it to perfection." (一つのことしかできないなら それを極め抜け)
   Beilock, Carr, MacMahon & Starkes (2002): experienced golfers putted more accurately in a dual-task condition designed to distract
   attention from putting than in a condition that prompted attention to step-by-step putting.
   Rule 21: the CLOSED EYES are on screen from frame 0, labelled in the story, and pointed at in the final line. Care: no beheading on screen. */
(function () {
  const K = SHORT({ keys: { spider: 1, demon: 1, faints: 1, fear: 1, asleep: 1, stands: 1, only: 1, move: 1, drilled: 1, body: 1, without: 1, golfers: 1, accurately: 1, distracted: 1, focusing: 1, swing: 1, six: 1, forms: 1, learn: 1, shut: 1, whole: 1, fight: 1, skill: 1, thinking: 1, eyes: 1, never: 1, opened: 1 },
    noCap: ["z1", "v1"], capStyle: "big", capY: 1560, fix: { z2: { 1: "Slayer's", 4: "too.", 5: "One" }, z3: { 0: "Then," }, z6: { 5: "problem.", 6: "His" }, z7: { 3: "eyes:" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), D2 = DS2(K, N), D3 = DS3(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const tR = W("z7", 8) - 0.06, YEL = "#FFE14A";
  const GR = { air: 0, lift: 0, root: 0, drop: 0 }, IAI = Object.assign({ torso: 32, head: -24, lL: -66, kL: 88, lR: 38, kR: 34, aR: 34, eR: 84, aL: 36, eL: 50, bR: -40, bL: -40 }, GR);
  const SCARED = Object.assign({ torso: -12, head: -6, lL: -12, kL: 22, lR: 12, kR: 20, aL: -50, eL: -140, aR: 50, eR: 140 }, GR), FAINT = Object.assign({ torso: 18, head: 36, lL: -16, kL: 44, lR: 10, kR: 46, aL: 6, eL: 0, aR: -6, eR: 0 }, GR, { drop: 40 });
  const CUT = Object.assign({ torso: 26, head: -14, lL: -56, kL: 70, lR: 34, kR: 16, aR: -112, eR: -6, aL: -30, eL: -40, bR: -80, bL: -80 }, GR);
  // ---------- B0: Mount Natagumo at night. frame 0: Zenitsu in his stance, eyes shut, a sleep bubble at his nose
  const Y0 = Y(0), FL = Y0 + 560;
  el("rect", { x: -700, y: Y0 - 1700, width: 2500, height: 600, fill: "#101A33" }, ink);
  DSK.forest(ink, -500, 1600, Y0 - 1500, FL, { moon: [830, Y0 - 1010, 84], web: [[130, Y0 - 640, 280], [1000, Y0 - 260, 230]], n: 9, seed: 3 });
  const sp = D3.spider(ink, 800, Y0 - 1700, 1.0), tSp = W("z2", 5) - 0.25, tD = W("v1", 6) + 0.3;
  N.ups.push((t) => { if (t >= tR || t < S("z2") - 0.05) { sp.g.setAttribute("display", "none"); return; } sp.g.setAttribute("display", "inline"); const u = ease(clamp((t - tSp) / 0.7, 0, 1)), v = Math.max(0, t - tD);
    sp.set(800 + 260 * v, Y0 - 1700 + u * 1640 + 2100 * v * v + Math.sin(t * 2.2) * 10, Math.sin(t * 1.3) * 3 + 220 * v, 1); });
  const zG = el("g", {}, ink), z0G = el("g", {}, ink); N.ups.push((t) => { const big = t < S("z2") - 0.05 || t >= tR; z0G.setAttribute("display", big ? "inline" : "none"); zG.setAttribute("display", big ? "none" : "inline"); });
  const z0 = hero(z0G, "zenitsu", 380, Y0 + 520, 2.0, -1); z0.turn(0, 0.5, 0).face(0, "closed").key(0, IAI, 0).sword(0, false, false);
  D3.zzz(z0G, 700, Y0 - 330, 0, S("z2") - 0.05); D3.zzz(z0G, 700, Y0 - 330, tR, 1e9);
  [[[90, Y0 - 520], [190, Y0 - 430], [130, Y0 - 400], [250, Y0 - 290]], [[930, Y0 + 330], [850, Y0 + 400], [930, Y0 + 430], [820, Y0 + 540]], [[150, Y0 + 330], [230, Y0 + 400], [170, Y0 + 430], [260, Y0 + 520]]].forEach((pts, i) => { [0.02, 0.5, 0.95].forEach((t0) => D3.bolt(z0G, pts, t0 + i * 0.13, { w: 14, dur: 0.3 })); [0.02, 0.4].forEach((t0) => D3.bolt(z0G, pts, tR + t0 + i * 0.1, { w: 14, dur: 0.3 })); });
  // the story: scared stiff, the demon drops in, he faints; still asleep he stands; the one move
  const zn = hero(zG, "zenitsu", 300, FL, 1.4, -1); zn.turn(0, 0.5, 0).face(0, "wow").key(0, SCARED, 0).sword(0, false, false).cry(S("z2"), W("z2", 10) + 0.1)
    .key(W("z2", 10) - 0.05, FAINT, 0.35).face(W("z2", 10) + 0.05, "closed").key(W("z3", 3) - 0.1, IAI, 0.55)
    .key(tD - 0.03, CUT, 0.05).sword(tD - 0.03, true, false).move(tD, 830, 0.1, { run: null });
  N.plate(330, Y0 - 400, "ZENITSU", S("z2") + 0.1, { size: 60, sub: "scared of everything", until: W("z2", 5) - 0.1 });
  const fr = N.win(W("z2", 5), W("z2", 10) - 0.1); L.pop(fr, "!!", 520, FL - 760, 150, W("z2", 6), YEL, "Anton", false, 8);
  L.pop(N.win(W("z2", 10), S("z3") - 0.05), "FAINTS.", 470, Y0 - 270, 120, W("z2", 10) + 0.1, "#FFFDF6", "Anton", "slap", -3);
  D3.zzz(zG, 500, FL - 640, W("z2", 10) + 0.4, W("z3", 3)); D3.zzz(zG, 540, FL - 520, W("z3", 3) + 0.4, tD);
  const sa = N.win(W("z3", 1) - 0.05, S("v1") - 0.08); L.pop(sa, "STILL ASLEEP", 430, Y0 - 300, 84, W("z3", 1), YEL, "Anton", "pop", -3);
  [[[200, FL - 420], [150, FL - 330], [210, FL - 300], [160, FL - 200]], [[420, FL - 300], [480, FL - 220], [420, FL - 190], [490, FL - 90]], [[230, FL - 120], [170, FL - 70], [240, FL - 40]]].forEach((pts, i) => [0, 0.45, 0.9, 1.35, 1.8, 2.25].forEach((dt) => D3.bolt(zG, pts, S("v1") + dt + i * 0.14, { w: 10, dur: 0.28 })));
  const tTC = S("v1") + 1.75, tb = N.win(S("v1") - 0.03, S("z4") - 0.08); L.pop(tb, "THUNDER BREATHING · FIRST FORM", 540, Y0 - 640, 56, S("v1"), "#FFFDF6", "Anton", "pop", -2);
  L.pop(tb, "THUNDERCLAP", 540, Y0 - 450, 170, tTC, YEL, "Anton", "slap", -2); L.pop(tb, "AND FLASH", 540, Y0 - 290, 150, tTC + 0.75, "#FFFDF6", "Anton", "pop", -2); L.pop(tb, "SIXFOLD", 300, Y0 - 80, 130, W("v1", 6), RED, "Anton", "slap", -5); L.pop(tb, "雷の呼吸 壱ノ型 霹靂一閃 六連", 540, Y0 - 205, 38, tTC + 0.85, YEL, "Patrick Hand", false);
  D3.bolt(zG, [[300, FL - 330], [520, FL - 620], [600, FL - 220], [760, FL - 700], [840, FL - 260], [1000, FL - 560], [860, FL - 330]], tD, { w: 40, dur: 0.8 }); X.afterimage(zn, tD, tD + 0.14, { n: 4, gap: 0.02 });
  const hookOn = (t) => t < S("z2") - 0.03 || t >= tR, n0 = ink.childNodes.length; N.band(Y0, ["YOU CHOKE", 176], ["UNDER PRESSURE.", 128], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: the memory: six forms, one learned, drilled under his teacher
  const Y1 = Y(1), FL1 = Y1 + 400;
  el("rect", { x: -700, y: Y1 - 1100, width: 2500, height: 2000, fill: D3.grad([[0, "#E99B55"], [0.55, "#F4C98A"], [1, "#F8E3BC"]]) }, ink); el("path", { d: `M-700,${FL1 - 14} H1800 V${Y1 + 900} H-700 Z`, fill: "#B9824A", stroke: INKC, "stroke-width": 5 }, ink);
  L.pop(ink, "THUNDER BREATHING HAS SIX FORMS", 540, Y1 - 800, 60, S("z4") - 0.05, INKC, "Anton", false, -1);
  [0, 1, 2, 3, 4, 5].forEach((i) => { const bx = 165 + i * 150, g = N.win(S("z4") - 0.04, S("z5")); el("rect", { x: bx - 62, y: Y1 - 740, width: 124, height: 124, rx: 16, fill: i ? "#D9CDB8" : YEL, stroke: INKC, "stroke-width": 6 }, g); D3.txt(g, String(i + 1), bx, Y1 - 650, 84, i ? "#9A8F7C" : INKC);
    if (i) { const xx = el("path", { d: `M${bx - 44},${Y1 - 722} l88,88 M${bx + 44},${Y1 - 722} l-88,88`, stroke: RED, "stroke-width": 12, "stroke-linecap": "round", opacity: 0 }, g); N.ups.push((t) => xx.setAttribute("opacity", t >= W("z4", 3) + i * 0.07 ? 0.9 : 0)); } });
  L.pop(N.win(W("z4", 5), S("z5")), "HE LEARNED ONE.", 540, Y1 - 510, 96, W("z4", 5), RED, "Anton", "slap", -2);
  const vg = D3.vignette(N.win(W("z4", 11) - 0.1, S("z5")), 800, Y1 - 95, 220, "#7A4A2E"); const jg = hero(vg, "jigoro", 800, Y1 + 755, 2.1, -1); jg.turn(0, -0.3, 0).face(0, "gruff").key(0, "armsCross", 0).face(W("z4", 11), "shout");
  const jq = N.win(W("z4", 11) - 0.05, S("z5")); L.pop(jq, "“IF YOU CAN ONLY DO", 790, Y1 + 180, 46, W("z4", 11), INKC, "Anton", "pop", -2); L.pop(jq, "ONE THING, HONE IT", 790, Y1 + 234, 46, W("z4", 11) + 0.06, INKC, "Anton", false, -2); L.pop(jq, "TO PERFECTION.”", 790, Y1 + 288, 46, W("z4", 11) + 0.12, RED, "Anton", false, -2); L.pop(jq, "それを極め抜け", 790, Y1 + 340, 40, W("z4", 11) + 0.2, "#6B4A2A", "Patrick Hand", false); N.plate(800, Y1 - 420, "JIGORO", W("z4", 11), { size: 60, sub: "his teacher", until: S("z5") });
  const zm = hero(ink, "zenitsu", 300, FL1, 1.1, -1); zm.turn(0, 0.5, 0).face(0, "strain").key(0, IAI, 0).sword(0, false, false);
  [0, 1, 2, 3, 4, 5].forEach((k) => { const t0 = W("z4", 11) + k * 0.36; zm.key(t0, CUT, 0.06).sword(t0, true, false).key(t0 + 0.2, IAI, 0.12).sword(t0 + 0.24, false, false); D3.bolt(ink, [[330, FL1 - 300], [430, FL1 - 360], [470, FL1 - 280], [590, FL1 - 330]], t0, { w: 16, dur: 0.24 });
    L.pop(N.win(t0, t0 + 0.36), "×" + ["1", "10", "100", "1,000", "10,000", "100,000"][k], 330, FL1 - 760 + 0, 110, t0, "#FFFDF6", "Anton", false, -4); });
  zm.face(W("z4", 15), "closed");
  // ---------- B2: the study: experienced golfers, a distracting second task vs attention on each step of the putt
  const Y2 = Y(2), FL2 = Y2 + 150; N.floor(Y2 - 150);
  L.pop(ink, "Beilock et al., 2002 · experienced golfers", 540, Y2 - 900, 36, S("z5") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "SAME GOLFERS. SAME PUTT.", 540, Y2 - 790, 76, S("z5") - 0.06, INKC, "Anton", false, -2);
  const cl = N.win(S("z5") + 0.25, S("z6") - 0.08); L.pop(N.win(S("z5") + 0.25, W("z5", 8) - 0.05), "?", 300, Y2 - 330, 260, S("z5") + 0.3, "#3F7A2E", "Anton", "pop", -6); D2.card(cl, 300, Y2 - 400, 440, 560, "#E3F0D8"); L.pop(cl, "DISTRACTED", 300, Y2 - 600, 70, W("z5", 8) - 0.05, "#3F7A2E", "Anton", "pop"); L.pop(cl, "a second task", 300, Y2 - 530, 46, W("z5", 8), "#3F7A2E", "Patrick Hand", false);
  ["la", "la", "la…"].forEach((s2, i) => L.pop(cl, s2, 200 + i * 100, Y2 - 420 + (i % 2) * 50, 84, W("z5", 9) + i * 0.14, "#3F7A2E", "Caveat", false, -6 + i * 6));
  const cr = N.win(S("z5") + 0.45, S("z6") - 0.08); L.pop(N.win(S("z5") + 0.45, W("z5", 10) - 0.05), "?", 780, Y2 - 330, 260, S("z5") + 0.5, "#9A2B22", "Anton", "pop", 6); D2.card(cr, 780, Y2 - 400, 440, 560, "#F3DCD6"); L.pop(cr, "FOCUSED", 780, Y2 - 600, 70, W("z5", 10), "#9A2B22", "Anton", "pop"); L.pop(cr, "on every step", 780, Y2 - 530, 46, W("z5", 10) + 0.05, "#9A2B22", "Patrick Hand", false);
  ["elbow?", "wrist?", "grip?"].forEach((s2, i) => L.pop(cr, s2, 700 + i * 80, Y2 - 440 + i * 62, 64, W("z5", 12) + i * 0.16, "#9A2B22", "Caveat", i ? false : "pop", -6 + i * 5));
  L.pop(cl, "MORE ACCURATE ✓", 300, Y2 - 180, 54, W("z5", 9) + 0.5, "#3F7A2E", "Anton", "pop", -3); L.pop(cr, "LESS ACCURATE ✗", 780, Y2 - 180, 54, W("z5", 15), "#9A2B22", "Anton", "slap", 3);
  const green = (x0, x1, hx) => { el("path", { d: `M${x0},${FL2 + 6} H${x1}`, stroke: "#5FA35A", "stroke-width": 14, "stroke-linecap": "round" }, ink); el("ellipse", { cx: hx, cy: FL2 + 4, rx: 26, ry: 9, fill: "#1E1B2E" }, ink); el("path", { d: `M${hx},${FL2 + 2} V${FL2 - 150} l56,22 l-56,22`, fill: RED, stroke: INKC, "stroke-width": 5, "stroke-linejoin": "round" }, ink); };
  green(60, 510, 440); green(560, 1030, 900);
  const putter = (x) => { el("path", { d: `M${x + 40},${FL2 - 120} L${x + 66},${FL2 - 14} h26`, stroke: INKC, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" }, ink); };
  const g1 = mk(ink, "rue", 150, FL2, 0.5, S("z5") + 0.05); g1.face(0, "smile"); putter(150); const g2 = mk(ink, "kai", 650, FL2, 0.5, S("z5") + 0.15); g2.face(0, "neutral").face(W("z5", 12), "strain"); putter(650);
  const b1 = el("circle", { r: 13, fill: "#FFFDF6", stroke: INKC, "stroke-width": 4 }, ink), b2 = el("circle", { r: 13, fill: "#FFFDF6", stroke: INKC, "stroke-width": 4 }, ink);
  N.ups.push((t) => { const u = ease(clamp((t - W("z5", 8) - 0.3) / 0.8, 0, 1)), v = ease(clamp((t - W("z5", 13)) / 0.9, 0, 1)); b1.setAttribute("cx", (262 + u * 178).toFixed(1)); b1.setAttribute("cy", (FL2 - 12 + (u > 0.97 ? 14 : 0)).toFixed(1)); b1.setAttribute("opacity", u > 0.985 ? 0 : 1);
    b2.setAttribute("cx", (762 + v * 250).toFixed(1)); b2.setAttribute("cy", (FL2 - 12).toFixed(1)); });
  // ---------- B3: the forest again: the fight is over and he is still asleep
  const Y3 = Y(3), FL3 = Y3 + 600; DSK.forest(ink, -500, 1600, Y3 - 1150, FL3, { moon: [200, Y3 - 640, 80], web: [[960, Y3 - 420, 260]], n: 9, seed: 11 });
  const z3 = hero(ink, "zenitsu", 480, FL3, 1.3, -1); z3.turn(0, 0.3, 0).face(0, "closed").key(0, "drawn", 0).sword(0, false, false); D3.zzz(ink, 640, FL3 - 640, S("z6") - 0.2, tR);
  const sk = N.win(W("z6", 1) - 0.05, S("z7") - 0.05); L.pop(sk, "SKILL ✓", 250, Y3 - 440, 120, W("z6", 1), YEL, "Anton", "pop", -4); const th = N.win(W("z6", 7) - 0.05, S("z7") - 0.05); L.pop(th, "THINKING ✗", 720, Y3 - 280, 110, W("z6", 7), "#FF6A5E", "Anton", "slap", 3);
  const ey = N.win(W("z7", 2), tR); L.pop(ey, "SHUT", 650, FL3 - 830, 84, W("z7", 4), YEL, "Anton", "pop", 4); L.arrow(ey, 300, FL3 - 560, 440, FL3 - 660, W("z7", 2), { curve: [340, FL3 - 660], color: YEL, w: 7 }); L.arrow(ey, 760, FL3 - 800, 590, FL3 - 690, W("z7", 2) + 0.08, { curve: [700, FL3 - 700], color: YEL, w: 7 });
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("z2") - 0.05, 420, Y0 + 60, 1.12, -1, 1], [W("z2", 5) - 0.15, 620, Y0 - 60, 1.0, 1], [W("z2", 8), 560, Y0 + 40, 1.04, 0], [W("z2", 10) - 0.1, 340, Y0 + 230, 1.4, -2, 1],
    [S("z3") - 0.05, 400, Y0 + 180, 1.5, 1], [W("z3", 3) - 0.1, 420, Y0 + 150, 1.3, -1], [S("v1") - 0.08, 540, Y0 + 60, 1.0, 0, 1], [tTC - 0.08, 540, Y0 + 20, 1.05, -1], [tD - 0.02, 560, Y0 + 40, 1.0, 1, 1], [tD + 0.4, 620, Y0 + 60, 1.05, -1],
    [S("z4") - 0.1, 540, Y1 - 100, 1.0, 0, 1], [W("z4", 5) - 0.05, 540, Y1 - 130, 1.05, -1], [W("z4", 11) - 0.1, 540, Y1 - 60, 1.0, 1, 1], [W("z4", 15), 480, Y1 - 20, 1.1, -1],
    [S("z5") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("z5", 5), 540, Y2 - 300, 1.06, -1], [W("z5", 8) - 0.1, 480, Y2 - 320, 1.07, 1], [W("z5", 10) - 0.05, 600, Y2 - 330, 1.07, -1], [W("z5", 13), 640, Y2 - 310, 1.08, 1],
    [S("z6") - 0.1, 540, Y3 + 160, 1.0, 0, 1], [W("z6", 6) - 0.1, 540, Y3 + 120, 1.07, 1], [S("z7") - 0.05, 500, Y3 + 60, 1.5, -1, 1], [W("z7", 3), 510, Y3 - 40, 2.1, 1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "crack", at: 0.0, gain: -14 }, { type: "drop", at: tSp + 0.1, gain: -8 }, { type: "heart", at: W("z2", 6), gain: -8 }, { type: "heart", at: W("z2", 8), gain: -8 }, { type: "thud", at: W("z2", 10) + 0.3, gain: -9 }, { type: "pop", at: W("z3", 1), gain: -6 },
      { type: "aura", at: S("v1"), gain: -16 }, { type: "crack", at: tTC - 0.04, gain: -12 }, { type: "shing", at: tD - 0.03, gain: -9 }, { type: "burst", at: tD, gain: -8 }, { type: "dash", at: tD, gain: -8 }, { type: "crack", at: tD + 0.04, gain: -7 },
      { type: "slap", at: W("z4", 5), gain: -7 }, ...[0, 1, 2, 3, 4, 5].map((k) => ({ type: "slash", at: W("z4", 11) + k * 0.36, gain: -13 })), { type: "blip", at: W("z5", 8), gain: -7 }, { type: "chime", at: W("z5", 9) + 0.5, gain: -10 }, { type: "blip", at: W("z5", 10), gain: -7 }, { type: "slap", at: W("z5", 15), gain: -8 },
      { type: "chime", at: W("z6", 1), gain: -10 }, { type: "slap", at: W("z6", 7), gain: -8 }, { type: "pop", at: W("z7", 2), gain: -6 }],
    punches: [{ t: W("z2", 10) + 0.1, z: 1.06 }, { t: tTC, z: 1.08 }, { t: tD, z: 1.12 }, { t: W("z4", 5), z: 1.06 }, { t: W("z5", 15), z: 1.05 }], shakes: [{ t: tD, a: 16 }, { t: tTC, a: 6 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick(t); } });
  X.flash(tD, { dur: 0.16, col: "#FFF6B0" }); X.impact(tD + 0.02, { dur: 0.1 });
})();
