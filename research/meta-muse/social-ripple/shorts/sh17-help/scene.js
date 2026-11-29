/* Short 17: "Helping won't make you happier." — Wasuke's last words and Yuji's window crash (Jujutsu Kaisen ep 1);
   Aknin, Dunn, Proulx, Lok & Norton (2020), JPSP, Experiment 1 (712 students; givers happier, modest effect).
   Hero rig (look, move, sound like the show). Care: no flatline, no death image; Wasuke "rolls over" and goes quiet.
   Rewatch detail: the flowers ("for the nurse") are in Yuji's hand in frame one and the last frame. */
(function () {
  const K = SHORT({ keys: { helping: 1, happier: 1, grandpa: 1, yuji: 1, command: 1, alone: 1, students: 1, treats: 1, themselves: 1, sick: 1, hospital: 1, givers: 1, clearly: 1, friends: 1 }, noCap: ["w1"], capStyle: "big", capY: 1480,
    fix: { j4: { 0: "And" }, j5: { 0: "He" }, m1: { 1: "Dogs!" }, j7: { 11: "think," } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), { F, mk, person } = N, ink = K.ink;
  const hero = (...a) => { const h = H.make(ink, ...a); N.cast.push(h); return h; };
  const tR = W("j7", -4), back = (t) => t >= tR - 0.4;
  // ---------- B0: the hospital room (cover, moving from frame 0)
  const Y0 = Y(0), FL0 = Y0 + 60;
  el("rect", { x: -300, y: Y0 - 1000, width: 1700, height: 1300, fill: "#B8B799", opacity: 0.28 }, ink);
  el("rect", { x: 690, y: Y0 - 880, width: 330, height: 380, fill: "#DCE6EE", stroke: INKC, "stroke-width": 6 }, ink); el("path", { d: `M855,${Y0 - 880} V${Y0 - 500} M690,${Y0 - 690} H1020`, stroke: INKC, "stroke-width": 4 }, ink);
  el("path", { d: `M680,${Y0 - 890} q40,200 0,420 h-50 q30,-210 0,-420 z M1030,${Y0 - 890} q-40,200 0,420 h50 q-30,-210 0,-420 z`, fill: "#716D4D", stroke: INKC, "stroke-width": 4 }, ink);
  el("path", { d: `M680,${Y0 - 492} H1040`, stroke: INKC, "stroke-width": 8 }, ink); // sill
  const vase = el("g", { opacity: 0 }, ink); el("path", { d: `M790,${Y0 - 498} l10,-46 h30 l10,46 z`, fill: "#F4EEE0", stroke: INKC, "stroke-width": 4 }, vase); [[795, -560, "#F4F4F0"], [815, -572, "#F2C230"], [835, -558, "#E88AA0"]].forEach(([fx, fy, fc]) => el("circle", { cx: fx, cy: Y0 + fy, r: 12, fill: fc, stroke: INKC, "stroke-width": 3 }, vase));
  N.ups.push((t) => vase.setAttribute("opacity", t >= S("j3") - 0.1 && !back(t) ? 1 : 0));
  // bed, Wasuke propped up on a tall pillow, blanket to the chest
  el("path", { d: `M60,${FL0 - 300} h560 v300 M60,${FL0 - 300} v300`, fill: "none", stroke: "#8A847A", "stroke-width": 8 }, ink);
  el("rect", { x: 40, y: FL0 - 520, width: 140, height: 230, rx: 40, fill: "#FBFAF6", stroke: INKC, "stroke-width": 5, transform: `rotate(-14 110 ${FL0 - 400})` }, ink);
  const wa = hero("wasuke", 250, FL0 - 270 + 300 * 1.35 * 0.9, 1.35, -1);
  wa.key(0, { air: 1, root: -16, torso: -4, lL: -86, kL: 84, lR: -84, kR: 80, aL: 10, eL: -12, aR: -6, eR: 10 }, 0).face(0, "gruff").turn(0, 0.35, 0).key(0.15, { head: 8 }, 0.25).key(0.5, { head: -4 }, 0.3).key(1.0, { head: 4 }, 0.3)
    .say("w1").turn(S("j3") - 0.05, 0.05, 0.5).key(S("j3") - 0.05, { root: -22, torso: -8, head: -16 }, 0.5).face(F("j3", 0.7), "closed").face(S("w1") - 0.05, "gruff").face(E("w1") + 0.1, "closed")
    .turn(tR - 0.4, 0.35, 0.01).key(tR - 0.4, { root: -16, torso: -4, head: 4 }, 0.01).face(tR - 0.4, "gruff");
  el("path", { d: `M140,${FL0 - 330} Q380,${FL0 - 380} 640,${FL0 - 320} L640,${FL0 - 80} L130,${FL0 - 80} Z`, fill: "#D0C0A8", stroke: INKC, "stroke-width": 5 }, ink);
  el("path", { d: `M200,${FL0 - 250} q120,-30 260,-6 M220,${FL0 - 180} q140,-24 300,0`, fill: "none", stroke: "#B09C80", "stroke-width": 4 }, ink);
  const yu = hero("yujiEp1", 850, FL0, 1.42, -1); yu.hands(0, "relax", "flowers").key(0, { aR: -18, eR: -100 }, 0).face(0, "smile").turn(0, -0.4, 0)
    .key(0.3, { aR: -26, eR: -110, head: -4 }, 0.3).face(1.2, "neutral").face(F("j2", 0.6), "smile").key(S("j3") - 0.2, { aR: -10, eR: -10 }, 0.3).hands(S("j3") - 0.2, "relax", "relax").face(S("j3"), "sad").face(E("w1"), "sad")
    .hands(tR - 0.4, "relax", "flowers").key(tR - 0.4, { aR: -18, eR: -100 }, 0.01).face(tR - 0.4, "smile");
  const hookOn = (t) => t < S("j2") + 0.25 || t >= tR - 0.25, n0 = ink.childNodes.length; N.burst(540, Y0 - 520, 240, 980); N.band(Y0, ["HELPING WON'T", 150], ["MAKE YOU HAPPIER.", 128], "JUJUTSU KAISEN");
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  N.plate(330, Y0 - 790, "WASUKE ITADORI", W("j2", 2), { size: 46, sub: "Yuji's grandpa", until: S("j3") });
  N.plate(830, Y0 - 1000, "YUJI ITADORI", W("j2", 9), { size: 48, until: S("j3") });
  const vis = L.sign(N.win(W("j2", 6), S("j3")), "visitors: Yuji · Yuji · Yuji · Yuji", 540, Y0 - 120, 760, 90, W("j2", 6), { size: 44, rot: -2, fill: "#FFFDF6" });
  // the iconic line
  const hl = N.win(S("w1") - 0.05, S("j4") + 0.4); X.radial(S("w1") - 0.05, S("j4"), { cx: 360, cy: 640, r0: 360, col: "#3A3024", op: 0.5 });
  L.pop(hl, "HELP OTHERS.", 430, Y0 - 960, 112, S("w1"), "#FFFDF6", "Anton", false, -3); L.pop(hl, "HELP OTHERS.", 425, Y0 - 965, 112, S("w1"), RED, "Anton", false, -3);
  // ---------- B1: alone in the corridor that night
  const Y1 = Y(1), FL1 = Y1 + 260; el("rect", { x: -300, y: Y1 - 900, width: 1700, height: 1300, fill: "#2A3350", opacity: 0.22 }, ink); N.floor(Y1 - 40);
  el("rect", { x: 160, y: FL1 - 150, width: 520, height: 26, rx: 6, fill: "#8A847A", stroke: INKC, "stroke-width": 4 }, ink); el("path", { d: `M190,${FL1 - 124} v124 M650,${FL1 - 124} v124`, stroke: INKC, "stroke-width": 6 }, ink);
  const yu2 = hero("yujiEp1", 420, FL1, 1.05, S("j4") - 0.3); yu2.key(0, { air: 1, lL: -84, kL: 86, lR: -80, kR: 84, aL: -26, eL: -60, aR: -30, eR: -58, head: 18, torso: 6 }, 0).face(0, "sad").turn(0, 0.2, 0).cry(S("j4") + 0.2, E("j4") + 0.3)
    .key(S("j5") + 0.2, { head: -6 }, 0.4).face(S("j5") + 0.3, "determined");
  N.ups.push(((y0) => { const g = el("g", {}, ink); yu2.root.parentNode.insertBefore(g, yu2.root); return () => { const fl = (k) => k; }; })(FL1));
  // ---------- B2: the treat-bag study
  const Y2 = Y(2), FL2 = Y2 + 260; N.floor(Y2 - 40);
  L.pop(ink, "Aknin et al., 2020 · 712 students", 540, Y2 - 820, 40, W("j5", 4), L.GREY, "Patrick Hand", false);
  const bag = (p, x, y, at) => { const g = el("g", { opacity: 0 }, p); el("path", { d: `M${x - 30},${y} l6,-60 h48 l6,60 z`, fill: "#F2C230", stroke: INKC, "stroke-width": 4 }, g); el("path", { d: `M${x - 12},${y - 60} q12,-26 24,0`, fill: "none", stroke: INKC, "stroke-width": 4 }, g); el("text", { x, y: y - 20, "text-anchor": "middle", "font-family": "Anton", "font-size": 24, fill: INKC }, g).textContent = "$2.50"; I.fill(p, g, at, 0.2); return g; };
  const kai = mk(ink, "kai", 250, FL2, 0.75, W("j5", 4) - 0.2); kai.face(0, "smile").key(0, "stand", 0).key(W("j5", 12), { aR: -60, eR: -80 }, 0.3).face(W("j5", 12), "grin").move(S("j6") - 0.35, 150, 0.35).face(S("j6"), "neutral");
  const rue = mk(ink, "rue", 760, FL2, 0.75, W("j5", 4)); rue.face(0, "smile").key(W("j5", 15), "point", 0.3).face(W("j5", 18), "grin").move(S("j6") - 0.35, 940, 0.35).key(S("j6"), "cheer", 0.3);
  bag(ink, 330, FL2 - 250, W("j5", 9)); const gb = bag(ink, 840, FL2 - 250, W("j5", 9) + 0.1);
  const lw = N.win(0, S("j6") - 0.2); L.pop(lw, "for me", 260, FL2 - 470, 54, W("j5", 12), INKC, "Caveat", false); L.pop(lw, "for a sick kid", 770, FL2 - 470, 54, W("j5", 15), RED, "Caveat", false);
  const hos = el("g", { opacity: 0 }, ink); el("rect", { x: 880, y: FL2 - 700, width: 150, height: 120, rx: 10, fill: "#FFFDF6", stroke: INKC, "stroke-width": 5 }, hos); el("path", { d: `M955,${FL2 - 682} v84 M913,${FL2 - 640} h84`, stroke: RED, "stroke-width": 16 }, hos); I.fill(ink, hos, W("j5", 19), 0.2);
  N.ups.push((t) => { const u = ease(clamp((t - W("j5", 20)) / 0.6, 0, 1)); gb.setAttribute("transform", `translate(${(115 * u).toFixed(1)},${(-410 * u + Math.sin(u * Math.PI) * -80).toFixed(1)}) scale(${(1 - 0.4 * u).toFixed(3)})`); });
  // mood after: givers a bit higher
  N.ups.push(L.bars(ink, [{ x: 340, y: FL2 - 40, len: 300, thick: 130, fill: "#B8B0A2", at: S("j6") }, { x: 610, y: FL2 - 40, len: 380, thick: 130, fill: "#7FB069", at: S("j6") + 0.15 }]));
  L.pop(ink, "mood after", 540, FL2 - 480, 56, S("j6"), INKC, "Caveat", false); L.pop(ink, "kept it", 405, FL2 + 20, 40, S("j6"), INKC, "Patrick Hand", false); L.pop(ink, "gave it", 675, FL2 + 20, 40, S("j6") + 0.1, L.GREEN, "Patrick Hand", false);
  L.pop(ink, "NOT HUGELY.", 540, FL2 - 700, 86, W("j6", 5), INKC, "Anton", false, -2); L.pop(ink, "CLEARLY.", 540, FL2 - 580, 110, W("j6", 7), L.GREEN, "Anton", "pop", 2);
  // ---------- B3: night at the school: Demon Dogs, then the window crash
  const Y3 = Y(3), FL3 = Y3 + 520; el("rect", { x: -300, y: Y3 - 1700, width: 1700, height: 3000, fill: "#1C2238" }, ink);
  el("rect", { x: 520, y: Y3 - 1000, width: 560, height: 1520, fill: "#2E3550", stroke: "#0E1220", "stroke-width": 6 }, ink);
  for (let r = 0; r < 4; r++) for (let c2 = 0; c2 < 3; c2++) el("rect", { x: 570 + c2 * 170, y: Y3 - 940 + r * 330, width: 120, height: 150, fill: r === 0 && c2 === 1 ? "#F2D27A" : "#3E4766", stroke: "#0E1220", "stroke-width": 4 }, ink);
  el("path", { d: `M-300,${FL3} H1400`, stroke: "#4A5272", "stroke-width": 6 }, ink);
  const tD = S("m1") - 0.1, me = hero("megumi", 250, FL3, 1.25, tD - 0.25); me.key(0, "dogs", 0).hands(0, "dog", "dog").face(0, "cold").turn(0, 0.35, 0).say("m1");
  N.plate(330, Y3 - 330, "MEGUMI FUSHIGURO", S("m1") + 0.1, { size: 42, until: S("j7") - 0.3 });
  const pool = el("ellipse", { cx: 330, cy: FL3, rx: 0, ry: 0, fill: "#05060A" }, ink);
  const cid = "wolfclip"; const cp = el("clipPath", { id: cid }, I.defs); el("rect", { x: -300, y: FL3 - 700, width: 1200, height: 700 }, cp);
  const wolf = (x, s, col, black, at) => { const g = el("g", { "clip-path": `url(#${cid})` }, ink), w = el("g", {}, g);
    el("path", { d: "M-40,0 L-48,-110 Q-40,-170 -10,-190 L-20,-244 L4,-206 L18,-240 L24,-198 Q52,-190 80,-168 L98,-150 Q90,-134 60,-138 Q40,-128 34,-104 L42,0 Z", fill: col, stroke: black ? "#3A3A44" : INKC, "stroke-width": 5, "stroke-linejoin": "round" }, w);
    el("circle", { cx: 34, cy: -174, r: 5, fill: black ? "#C8E05A" : "#A0402A" }, w); if (black) { el("path", { d: "M6,-198 L16,-208 L24,-196 Z", fill: "none", stroke: "#C02020", "stroke-width": 2 }, w); [[6, -198], [16, -208], [24, -196]].forEach(([a, b]) => el("circle", { cx: a, cy: b, r: 3.5, fill: "#C02020" }, w)); }
    N.ups.push((t) => { const u = ease(clamp((t - at) / 0.45, 0, 1)); w.setAttribute("transform", `translate(${x},${(FL3 + 260 * (1 - u)).toFixed(1)}) scale(${s})`); g.setAttribute("opacity", t >= at && !back(t) ? 1 : 0); }); };
  wolf(300, 1.25, "#F4F2EC", false, tD + 0.25); wolf(420, 1.15, "#16161C", true, tD + 0.4);
  N.ups.push((t) => { const u = ease(clamp((t - tD) / 0.4, 0, 1)) * (back(t) ? 0 : 1); pool.setAttribute("rx", (210 * u).toFixed(1)); pool.setAttribute("ry", (34 * u).toFixed(1)); });
  // Yuji leaps into the lit 4th-floor window: glass bursts outward, impact frame
  const tG = S("j7") - 0.08, wx = 740, wy = Y3 - 865;
  const yu3 = hero("yujiEp1", -260, FL3 + 120, 1.0, tG - 0.55); yu3.key(0, Object.assign({}, H.POSES.fly, { root: 40 }), 0).face(0, "determined").turn(0, 0.75, 0).move(tG - 0.55, wx, 0.5, { y: wy + 300 * 0.95 + 40, run: null, ease: "in" }).face(tG - 0.1, "shout");
  N.ups.push((t) => yu3.root.setAttribute("display", t < tG + 0.06 ? "inline" : "none"));
  const shards = [...Array(18)].map((_, i) => el("path", { d: "M0,-14 L10,10 L-8,8 Z", fill: "#DCE9F2", stroke: INKC, "stroke-width": 2.5 }, ink));
  N.ups.push((t) => shards.forEach((sh, i) => { const u = (t - tG) / 0.9; if (u <= 0 || u >= 1 || back(t)) { sh.setAttribute("opacity", 0); return; } const a = (i / 18) * Math.PI * 2, sp = 260 + (i * 47) % 200; sh.setAttribute("opacity", 1 - u); sh.setAttribute("transform", `translate(${(wx + 50 + Math.cos(a) * sp * u).toFixed(1)},${(wy + 70 + Math.sin(a) * sp * u + 300 * u * u).toFixed(1)}) rotate(${(i * 40 + u * 400).toFixed(0)}) scale(${1 + (i % 3) * 0.4})`); }));
  const broken = el("path", { d: `M${wx - 170},${wy - 70} m0,0`, fill: "none" }, ink); N.ups.push((t) => { const on = t >= tG && !back(t); broken.setAttribute("d", on ? `M${wx - 0},${wy - 75} h120 v150 h-120 z` : ""); broken.setAttribute("fill", on ? "#0E1220" : "none"); });
  X.impact(tG, { dur: 0.08 }); X.radial(tG, W("j7", 8), { cx: 540, cy: 760, r0: 360, col: "#F2D27A", op: 0.55 });
  N.plate(720, Y3 - 380, "YUJI ITADORI", W("j7", 0) + 0.2, { size: 46, until: tR - 0.1 });
  // ---------- camera
  const shots = [[0, 540, Y0 - 120, 1.0], [0.02, 540, Y0 - 150, 1.08], [1.5, 380, Y0 - 360, 1.25, -1], [W("j2", 6) - 0.1, 720, Y0 - 380, 1.2, 1],
    [S("j3") - 0.1, 330, Y0 - 420, 1.4], [S("w1") - 0.05, 420, Y0 - 600, 1.15, -1], [S("j4") - 0.15, 420, Y1 - 320, 1.3, 1], [S("j5") + 0.1, 420, Y1 - 380, 1.45, -1],
    [W("j5", 4) - 0.15, 540, Y2 - 300, 1.0], [W("j5", 12) - 0.1, 380, Y2 - 300, 1.15, -1], [W("j5", 15) - 0.1, 760, Y2 - 380, 1.15, 1], [S("j6") - 0.1, 540, FL2 - 380, 1.0],
    [W("j6", 5) - 0.1, 540, FL2 - 420, 1.1, -1], [S("m1") - 0.15, 420, Y3 + 250, 1.12, 1], [tG - 0.5, 620, Y3 - 560, 1.0, -1], [tG + 0.05, wx + 40, wy + 100, 1.3, 2], [W("j7", 5), 700, wy + 160, 1.15],
    [tR, 540, Y0 - 120, 1.0]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "blip", at: 0.0 }, { type: "blip", at: 0.95 }, { type: "blip", at: 1.9, gain: -3 }, { type: "bigslam", at: E("w1") + 0.04 }, { type: "chime", at: W("j6", 4) },
      { type: "splash", at: tD }, { type: "growl", at: tD + 0.4, gain: -4 }, { type: "glass", at: tG }, { type: "hit", at: tG + 0.01, gain: -6 }, { type: "riser", at: tG - 0.1 }],
    punches: [{ t: S("w1"), z: 1.1 }, { t: W("j6", 7), z: 1.08 }, { t: tG, z: 1.12 }], shakes: [{ t: tG, a: 16 }], extra: (t) => { N.tick(t); X.tick(t); } });
})();
