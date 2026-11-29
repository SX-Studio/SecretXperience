/* Short 18: "You help because you must." — Yaga's interview (Jujutsu Kaisen ep 2, "For Myself"): his doll Cathy attacks, he mocks
   helping "because someone told you to", Yuji answers "I won't regret the way I lived"; Weinstein & Ryan (2010), JPSP, Study 2 (80 students).
   Care: no "decided how I'm going to die" line; no Sukuna. Rewatch detail: the doll swinging at Yuji in frame one is the one asleep in his arm at the end. */
(function () {
  const K = SHORT({ keys: { help: 1, must: 1, yuji: 1, wish: 1, principal: 1, sneers: 1, point: 1, chose: 1, better: 1, gave: 1, told: 1, lift: 1, worse: 1, own: 1, yours: 1 }, noCap: ["g1", "u1"], capStyle: "big", capY: 1500,
    fix: { y3: { 0: "Then Jujutsu", 1: "Kaisen's" }, y6: { 0: "Then" }, y7: { 5: "yours.", 6: "Not", 7: "when" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), { F, mk } = N, ink = K.ink;
  const hero = (...a) => { const h = H.make(ink, ...a); N.cast.push(h); return h; };
  const tR = W("y7", 6), back = (t) => t >= tR - 0.3;
  // Cathy: Yaga's lime-green felt doll (bead eyes, black nose, a cream dish ringed by a spiky lavender fringe; square-toothed grin when it attacks)
  const cathy = (s) => { const g = el("g", {}, ink), body = el("g", {}, g);
    el("path", { d: "M-62,40 Q-74,-40 -32,-80 Q0,-98 32,-80 Q74,-40 62,40 Q0,72 -62,40 Z", fill: "#B8D87C", stroke: INKC, "stroke-width": 5 }, body);
    el("path", { d: "M-74,-6 q-26,10 -14,34 q16,4 22,-12 Z M74,-6 q26,10 14,34 q-16,4 -22,-12 Z", fill: "#B8D87C", stroke: INKC, "stroke-width": 4 }, body);
    let fr = ""; for (let i = 0; i <= 16; i++) { const a = Math.PI + (i / 16) * Math.PI, r = i % 2 ? 62 : 48; fr += (i ? " L" : "M") + (Math.cos(a) * r).toFixed(1) + "," + (-86 + Math.sin(a) * r * 0.36).toFixed(1); }
    el("path", { d: fr + " Z", fill: "#9A90B8", stroke: INKC, "stroke-width": 4, "stroke-linejoin": "round" }, body); el("ellipse", { cx: 0, cy: -88, rx: 44, ry: 11, fill: "#E3DAAE", stroke: INKC, "stroke-width": 4 }, body);
    const eyes = el("g", {}, body); [-18, 18].forEach((x) => el("circle", { cx: x, cy: -48, r: 7, fill: "#101012" }, eyes)); const shut = el("path", { d: "M-26,-48 q8,6 16,0 M10,-48 q8,6 16,0", fill: "none", stroke: INKC, "stroke-width": 4, display: "none" }, body);
    el("ellipse", { cx: 0, cy: -34, rx: 7, ry: 5, fill: "#101012" }, body);
    const grin = el("g", {}, body); el("path", { d: "M-30,-20 H30 Q28,6 0,8 Q-28,6 -30,-20 Z", fill: "#3A1014", stroke: INKC, "stroke-width": 4 }, grin); for (let i = 0; i < 5; i++) el("rect", { x: -27 + i * 11, y: -19, width: 10, height: 10, fill: "#FFFFFF", stroke: INKC, "stroke-width": 1.5 }, grin);
    const calm = el("path", { d: "M-12,-20 q12,8 24,0", fill: "none", stroke: INKC, "stroke-width": 4, display: "none" }, body);
    return { g, set(x, y, rot, mode) { g.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s})`); const sleep = mode === "sleep"; grin.setAttribute("display", sleep ? "none" : "inline"); calm.setAttribute("display", sleep ? "inline" : "none"); eyes.setAttribute("display", sleep ? "none" : "inline"); shut.setAttribute("display", sleep ? "inline" : "none"); } }; };
  // ---------- B0: Yaga's dim, candle-lit room of dolls; Cathy swings, Yuji dodges (frame 0)
  const Y0 = Y(0), FL0 = Y0 + 80;
  el("rect", { x: -300, y: Y0 - 1200, width: 1700, height: 2400, fill: "#2A2420" }, ink); el("rect", { x: -300, y: FL0, width: 1700, height: 900, fill: "#3A3028" }, ink);
  for (let r = 0; r < 2; r++) { el("rect", { x: -40, y: Y0 - 900 + r * 220, width: 560, height: 16, fill: "#5A4634" }, ink); for (let k = 0; k < 5; k++) { const dx = 10 + k * 105, dy = Y0 - 900 + r * 220; const pc = [["#F4F2EC", "#1A1A1C"], ["#8A5A34", "#5A3A20"], ["#E0A0B8", "#A06078"], ["#9AC0E0", "#6A90B0"], ["#F2D27A", "#B8983E"]][(k + r) % 5];
    el("circle", { cx: dx + 40, cy: dy - 46, r: 36, fill: pc[0], stroke: "#120E0C", "stroke-width": 4 }, ink); el("circle", { cx: dx + 20, cy: dy - 78, r: 12, fill: pc[1], stroke: "#120E0C", "stroke-width": 3 }, ink); el("circle", { cx: dx + 60, cy: dy - 78, r: 12, fill: pc[1], stroke: "#120E0C", "stroke-width": 3 }, ink); } }
  const flames = [[120, -380], [470, -380], [920, -620]].map(([cx, cy]) => { el("rect", { x: cx - 10, y: Y0 + cy, width: 20, height: 60, fill: "#EDE3C8", stroke: "#120E0C", "stroke-width": 3 }, ink); el("circle", { cx, cy: Y0 + cy - 10, r: 90, fill: "#F2C26A", opacity: 0.16 }, ink); return el("ellipse", { cx, cy: Y0 + cy - 14, rx: 8, ry: 16, fill: "#F2B23A" }, ink); });
  N.ups.push((t) => flames.forEach((f, i) => f.setAttribute("ry", (15 + Math.sin(t * 17 + i * 2) * 3).toFixed(1))));
  const yg = hero("yaga", 270, FL0 - 40, 1.05, -1); yg.key(0, { air: 1, lL: -80, kL: 110, lR: -78, kR: 108, aL: -30, eL: -80, aR: -20, eR: -90 }, 0).face(0, "gruff").turn(0, 0.3, 0).say("g1");
  el("rect", { x: 40, y: FL0 - 300, width: 470, height: 300, fill: "#4A3A2C", stroke: "#120E0C", "stroke-width": 6 }, ink); el("path", { d: `M40,${FL0 - 300} h470`, stroke: "#6A5240", "stroke-width": 10 }, ink);
  const mini = el("g", {}, ink); el("circle", { cx: 300, cy: FL0 - 330, r: 26, fill: "#E0A0B8", stroke: INKC, "stroke-width": 3 }, mini); const needle = el("path", { d: "", stroke: "#D8D8E0", "stroke-width": 3 }, ink);
  N.ups.push((t) => { const k = Math.abs(Math.sin(t * 9)); needle.setAttribute("d", `M${320 + 6 * k},${FL0 - 380 - 20 * k} l-22,46`); });
  const yu = hero("yujiEp2", 800, FL0, 1.4, -1); const dodge = { torso: -18, head: -12, aL: -120, eL: -40, aR: -150, eR: -30, lL: -20, kL: 30, lR: 26, kR: 20 };
  yu.key(0, dodge, 0).face(0, "wow").turn(0, -0.45, 0).hands(0, "open", "open").key(0.6, { torso: -6, head: 0, aL: 10, eL: -10, aR: -10, eR: 10, lL: 3, kL: 0, lR: -3, kR: 0 }, 0.35).face(0.7, "determined").hands(0.7, "fist", "fist")
    .face(S("y4") - 0.1, "strain").key(S("y4") - 0.12, { torso: -10, head: -14 }, 0.08).key(S("y4") + 0.3, { torso: 0, head: 0 }, 0.3).face(S("y4") + 0.6, "sad")
    .key(S("y6") - 0.1, { torso: 6, aR: -22, eR: -124, aL: 20, eL: -20 }, 0.25).face(S("y6"), "determined").face(S("u1") - 0.05, "shout").face(E("u1") + 0.1, "smile").hands(E("u1"), "relax", "open")
    .key(tR - 0.3, dodge, 0.01).face(tR - 0.3, "wow").hands(tR - 0.3, "open", "open");
  N.plate(800, Y0 - 1060, "YUJI ITADORI", S("y2") + 0.1, { size: 50, until: S("y3") });
  N.plate(300, Y0 - 650, "PRINCIPAL MASAMICHI YAGA", W("y3", 2), { size: 38, until: S("g1") - 0.05 });
  const ca = cathy(1.15), hold = yu.handAt(S("y6") + 0.5, 1, ink);
  N.ups.push((t) => { // Cathy's path: punch at the opening (and the loop), a jab on "He has a point", then caught under Yuji's arm
    if (t < 0.6 || back(t)) { const u = back(t) ? 0 : clamp(t / 0.6, 0, 1); ca.set(560 + 160 * u - 140 * u * u, FL0 - 760 + 40 * u, -20 + 30 * u, "grin"); }
    else if (t < S("y4") - 0.2) ca.set(640 + Math.sin(t * 3) * 30, FL0 - 640 + Math.sin(t * 5) * 20, Math.sin(t * 4) * 8, "grin");
    else if (t < S("y4") + 0.3) { const u = clamp((t - S("y4") + 0.2) / 0.2, 0, 1); ca.set(640 + 60 * u, FL0 - 640 - 60 * u, 20 * u, "grin"); }
    else if (t < S("y6")) ca.set(480 + Math.sin(t * 3) * 30, FL0 - 660 + Math.sin(t * 5) * 20, Math.sin(t * 4) * 8, "grin");
    else { const u = ease(clamp((t - S("y6")) / 0.35, 0, 1)); ca.set(480 + (hold[0] - 30 - 480) * u, FL0 - 660 + (hold[1] + 10 - FL0 + 660) * u, -30 * u, t > E("u1") + 0.1 ? "sleep" : "grin"); } });
  // the hook band (frame 0 and the loop only)
  const hookOn = (t) => t < S("y2") + 0.2 || t >= tR - 0.25, n0 = ink.childNodes.length; N.band(Y0, ["YOU HELP", 170], ["BECAUSE YOU MUST.", 124], "JUJUTSU KAISEN", { dy: -100 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // Yuji's reason so far: someone else's wish
  const wg = N.win(W("y2", 3), S("y3")); el("ellipse", { cx: 760, cy: Y0 - 860, rx: 250, ry: 120, fill: "#FFFDF6", stroke: INKC, "stroke-width": 5 }, wg); [[620, -720, 22], [590, -670, 13]].forEach(([cx, cy, r]) => el("circle", { cx, cy: Y0 + cy, r, fill: "#FFFDF6", stroke: INKC, "stroke-width": 4 }, wg));
  L.pop(wg, "grandpa's wish:", 760, Y0 - 890, 46, W("y2", 3), L.GREY, "Caveat", false); L.pop(wg, "“HELP OTHERS.”", 760, Y0 - 820, 64, W("y2", 6), RED, "Anton", false);
  // Yaga's line
  const yl = N.win(S("g1") - 0.05, S("y4") + 0.2); L.pop(yl, "BECAUSE SOMEONE", 420, Y0 - 1000, 92, S("g1"), "#FFFDF6", "Anton", false, -2); L.pop(yl, "TOLD YOU TO?", 420, Y0 - 890, 110, W("g1", 2), "#FF5A4E", "Anton", false, -2);
  // Yuji's answer: the headlock, and his line
  const ul = N.win(S("u1") - 0.05, E("u1") + 0.5); X.radial(S("u1") - 0.05, E("u1") + 0.4, { cx: 600, cy: 700, r0: 330, col: "#7FD8C2", op: 0.6 });
  L.pop(ul, "THE WAY", 600, Y0 - 1010, 120, W("u1", 3), "#FFFDF6", "Anton", false, -3); L.pop(ul, "I LIVED", 600, Y0 - 845, 150, W("u1", 5), RED, "Anton", false, -3);
  // ---------- B1: the study — chosen vs told
  const Y1 = Y(1), FL1 = Y1 + 280; N.floor(Y1 - 20);
  L.pop(ink, "Weinstein & Ryan, 2010 · Study 2, 80 students", 540, Y1 - 820, 38, W("y4", 5), L.GREY, "Patrick Hand", false);
  const kai = mk(ink, "kai", 230, FL1, 0.78, W("y4", 4)); kai.face(0, "smile").key(W("y4", 9), { aR: -60, eR: -70 }, 0.3).face(W("y4", 15), "grin");
  const mo = mk(ink, "mo", 790, FL1, 0.78, W("y4", 4)); mo.face(0, "neutral").face(S("y5") + 0.5, "sad");
  L.pop(ink, "you choose", 230, FL1 - 520, 56, W("y4", 9), L.GREEN, "Caveat", false); L.pop(ink, "you're told", 790, FL1 - 520, 56, S("y5"), RED, "Caveat", false);
  L.sign(ink, "give this much", 790, FL1 - 640, 340, 84, W("y5", 1), { size: 42, rot: 3, fill: "#FFD9C9", color: RED });
  const coin = (x, y, at) => I.fill(ink, el("circle", { cx: x, cy: y, r: 20, fill: "#F2C230", stroke: INKC, "stroke-width": 4, opacity: 0 }), at, 0.1, { sound: "pop" });
  [0, 1, 2, 3].forEach((i) => coin(330 + i * 46, FL1 - 300, W("y4", 13) + i * 0.3)); [0, 1, 2, 3].forEach((i) => coin(560 + i * 46, FL1 - 300, W("y5", 1) + i * 0.25));
  const meter = (x, at, sel) => { const g = el("g", {}, ink); el("rect", { x: x - 30, y: FL1 - 820 + 60, width: 60, height: 260, rx: 10, fill: "#FFFDF6", stroke: INKC, "stroke-width": 4 }, g); const f = el("rect", { x: x - 24, width: 48, rx: 6, fill: L.GREEN }, g); N.ups.push((t) => { const v = sel(t); f.setAttribute("y", (FL1 - 560 - 6 - v).toFixed(1)); f.setAttribute("height", Math.max(0, v).toFixed(1)); g.setAttribute("opacity", t >= at ? 1 : 0); }); };
  meter(100, W("y4", 13), (t) => 70 + 150 * ease(clamp((t - W("y4", 14)) / (S("y5") - W("y4", 14)), 0, 1))); meter(960, W("y5", 1), (t) => 70 - 18 * ease(clamp((t - W("y5", 9)) / 0.8, 0, 1)));
  L.pop(ink, "felt better", 100, FL1 - 800, 40, W("y4", 15), L.GREEN, "Caveat", false); L.pop(ink, "no lift", 960, FL1 - 800, 44, W("y5", 5), INKC, "Caveat", false); L.pop(ink, "(a little worse)", 920, FL1 - 520 + 260, 34, W("y5", 10), L.GREY, "Patrick Hand", false);
  // ---------- camera
  const shots = [[0, 540, Y0 - 160, 1.0], [0.02, 540, Y0 - 190, 1.08], [S("y2") - 0.1, 780, Y0 - 520, 1.15, 1], [W("y2", 6) - 0.1, 740, Y0 - 640, 1.1, -1],
    [S("y3") - 0.1, 320, Y0 - 460, 1.3, -1], [S("g1") - 0.05, 400, Y0 - 620, 1.12, 1], [S("y4") - 0.15, 700, Y0 - 520, 1.2, -1],
    [W("y4", 4) - 0.15, 540, Y1 - 280, 1.0], [W("y4", 9) - 0.1, 300, Y1 - 300, 1.15, -1], [S("y5") - 0.1, 760, Y1 - 300, 1.15, 1], [W("y5", 9) - 0.1, 640, Y1 - 360, 1.1, -1],
    [S("y6") - 0.15, 720, Y0 - 480, 1.2, 1], [S("u1") - 0.05, 650, Y0 - 600, 1.05, -2], [W("u1", 5), 660, Y0 - 620, 1.15, 1], [S("y7"), 700, Y0 - 500, 1.25], [tR, 540, Y0 - 160, 1.0]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "dash", at: 0.0, dur: 0.4, gain: -4 }, { type: "thud", at: E("y1") + 0.02 }, { type: "hit", at: E("g1") + 0.04, gain: -6 }, { type: "thud", at: S("y4") - 0.06, gain: -4 },
      { type: "aura", at: S("u1") - 0.3, dur: 1.9, gain: -6 }, { type: "hit", at: E("u1") + 0.03, gain: -4 }, { type: "chime", at: W("y7", 5) }],
    punches: [{ t: W("g1", 2), z: 1.08 }, { t: W("u1", 5), z: 1.12 }], shakes: [{ t: E("u1") + 0.03, a: 14 }], extra: (t) => { N.tick(t); X.tick(t); } });
  X.impact(E("u1") + 0.03, { dur: 0.08 });
})();
