/* Short 16: "You'd pick a side." — the Walls and the label across the sea (AoT eps 1, 57–61); minimal groups (Tajfel, Billig, Bundy & Flament 1971).
   Rulebook: centred band = spoken hook, voice at 0.00, camera moving on frame one, story first, one study, no names or years, ends on "and once someone draws it," which runs into line one.
   Care: no armbands anywhere in this Short; Titans are faceless silhouettes; the study is favouritism with small rewards, not hatred. Rewatch detail: the US and THEM plates swap. */
(function () {
  const K = SHORT({ keys: { pick: 1, side: 1, nothing: 1, eren: 1, wall: 1, humanity: 1, monsters: 1, told: 1, sea: 1, taught: 1, same: 1, label: 1, groups: 1, own: 1, less: 1, line: 1, reasons: 1, draws: 1 }, capStyle: "big", capY: 1480, fix: { i2: { 0: "Eren" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), { F, mk, person } = N, ink = K.ink;
  const tR = W("i5", -5), back = (t) => t >= tR - 0.5, BLU = "#5B8DB8", ORG = "#E08A3A";
  const titan = (x, fl, s, at) => { const g = el("g", { opacity: 0 }, ink), col = "#DDBFB0"; el("path", { d: `M${x - 95 * s},${fl} Q${x - 130 * s},${fl - 250 * s} ${x - 60 * s},${fl - 300 * s} H${x + 60 * s} Q${x + 130 * s},${fl - 250 * s} ${x + 95 * s},${fl} Z`, fill: col, stroke: INKC, "stroke-width": 5 }, g); el("circle", { cx: x, cy: fl - 385 * s, r: 100 * s, fill: col, stroke: INKC, "stroke-width": 5 }, g);
    el("path", { d: `M${x - 62 * s},${fl - 362 * s} Q${x},${fl - 318 * s} ${x + 62 * s},${fl - 362 * s} Q${x},${fl - 340 * s} ${x - 62 * s},${fl - 362 * s} Z`, fill: "#FFFDF6", stroke: INKC, "stroke-width": 4 }, g); I.fill(ink, g, at, 0.2, { sound: false }); return g; };
  const guy = (x, fl, s, col, at, p = ink) => { const g = el("g", { opacity: 0 }, p); const b = el("path", { d: `M${x - 62 * s},${fl} Q${x - 70 * s},${fl - 250 * s} ${x},${fl - 270 * s} Q${x + 70 * s},${fl - 250 * s} ${x + 62 * s},${fl} Z`, fill: col, stroke: INKC, "stroke-width": 4 }, g); el("circle", { cx: x, cy: fl - 330 * s, r: 52 * s, fill: "#F2CFA8", stroke: INKC, "stroke-width": 4 }, g); I.fill(p, g, at, 0.15, { sound: false }); return { g, b }; };
  const plate = (x, y, txt, fill) => { const g = el("g", {}, ink); el("rect", { x: x - 110, y: y - 52, width: 220, height: 76, rx: 10, fill, stroke: INKC, "stroke-width": 6 }, g); const t = el("text", { x, y: y + 6, "text-anchor": "middle", "font-family": "Anton", "font-size": 56, fill: "#FFFDF6", "letter-spacing": 3 }, g); t.textContent = txt; return [g, t]; };

  // ---------- B0: first frame — two sides, one line, and the plates swap ----------
  const Y0 = Y(0), FLh = Y0 + 40;
  el("path", { d: `M-300,${FLh} H1380`, stroke: "#8A847A", "stroke-width": 5 }, ink);
  const mi = mk(ink, "mikasaCloak", 152, FLh, 1.25, -2); mi.face(0, "determined"); const er = mk(ink, "erenCloak", 378, FLh, 1.36, -2); er.face(0, "determined").key(0.4, { head: 8 }, 0.3).face(1.0, "strain").face(S("i5"), "determined").key(S("i5"), { head: 0 }, 0);
  const ga = mk(ink, "gabiNoBand", 938, FLh, 1.15, -2); ga.face(0, "determined"); const re = mk(ink, "reinerPlain", 712, FLh, 1.36, -2); re.face(0, "determined").key(0.5, { head: -8 }, 0.3).face(1.0, "strain").face(S("i5"), "determined").key(S("i5"), { head: 0 }, 0);
  const ln = el("path", { d: `M540,${Y0 - 1100} l-26,150 l40,120 l-34,140 l30,130 l-22,120`, fill: "none", stroke: RED, "stroke-width": 16, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": 760 }, ink);
  const [pA, tA] = plate(230, Y0 - 900, "US", BLU), [pB, tB] = plate(860, Y0 - 900, "THEM", "#3A3A44");
  N.ups.push((t) => { const tt = back(t) ? 0 : t; ln.setAttribute("stroke-dashoffset", (760 * (1 - clamp(tt / 0.3, 0, 1))).toFixed(0)); const sw = tt >= 1.25 && tt < S("i2"); tA.textContent = sw ? "THEM" : "US"; tB.textContent = sw ? "US" : "THEM"; pA.firstChild.setAttribute("fill", sw ? "#3A3A44" : BLU); pB.firstChild.setAttribute("fill", sw ? ORG : "#3A3A44"); const k = clamp((tt - 1.25) / 0.2, 0, 1), s = tt >= 1.25 ? 1 + 0.25 * Math.sin(k * Math.PI) : 1; [[pA, 230], [pB, 860]].forEach(([g, x]) => g.setAttribute("transform", `translate(${x},${Y0 - 900}) scale(${s.toFixed(3)}) translate(${-x},${-(Y0 - 900)})`)); });
  N.band(Y0, ["YOU'D PICK", 164], ["A SIDE.", 190], "ATTACK ON TITAN");

  // ---------- B1: inside, humanity; outside, monsters ----------
  const Y1 = Y(1), FL1 = Y1 + 300; N.floor(Y1);
  el("rect", { x: 500, y: Y1 - 640, width: 90, height: 940, fill: "#DAD3C2", stroke: INKC, "stroke-width": 7 }, ink); for (let r = 1; r < 6; r++) el("path", { d: `M500,${Y1 - 640 + r * 150} h90`, stroke: "#B8B0A0", "stroke-width": 3 }, ink);
  I.path(ink, `M60,${FL1} v-150 l80,-64 l80,64 v150 M260,${FL1} v-120 l70,-56 l70,56 v120`, S("i2") + 0.2, 0.5, { w: 6, color: "#8A847A" });
  const ek = mk(ink, "erenKid", 300, FL1, 0.78, S("i2") - 0.3); ek.face(0, "neutral").key(F("i2", 0.2), "look", 0.3).face(F("i2", 0.6), "wow").key(F("i2", 0.6), { head: -14 }, 0.3);
  L.sign(ink, "HUMANITY", 250, Y1 - 420, 380, 100, F("i2", 0.3), { font: "Anton", size: 62, rot: -3, fill: "#E3F2D6", color: L.GREEN });
  [720, 930].forEach((x, i) => titan(x, FL1, 0.9 + i * 0.1, F("i2", 0.5) + i * 0.1)); L.sign(ink, "MONSTERS", 830, Y1 - 420, 380, 100, F("i2", 0.56), { font: "Anton", size: 62, rot: 3, fill: "#FFD9C9", color: RED });
  L.pop(ink, "that's all he was told", 540, Y1 - 690, 54, F("i2", 0.78), L.GREY, "Patrick Hand", false);

  // ---------- B2: across the sea, the same lesson about him ----------
  const Y2 = Y(2), FL2 = Y2 + 300; N.floor(Y2);
  for (let r = 0; r < 2; r++) I.path(ink, `M60,${Y2 - 560 + r * 50} q40,-30 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0`, S("i3") + r * 0.05, 0.4, { w: 6, color: L.BLUE, silent: r > 0 });
  L.box(ink, 560, Y2 - 440, 430, 300, S("i3") + 0.2); I.path(ink, `M640,${Y2 - 230} q130,-110 260,0 z`, S("i3") + 0.4, 0.3, { w: 6, color: "#8A847A" }); I.fill(ink, el("path", { d: `M744,${Y2 - 250} q0,-80 26,-86 q26,6 26,86 z M750,${Y2 - 330} l-12,-30 l20,14 z M790,${Y2 - 330} l12,-30 l-20,14 z`, fill: "#3A1E1E", opacity: 0 }), F("i3", 0.3), 0.15, { sound: "pop" });
  [[160, BLU], [300, BLU], [440, BLU]].forEach(([x, c], i) => guy(x, FL2, 0.6, "#F4F0E6", S("i3") + i * 0.06)); L.pop(ink, "taught the same about him", 540, Y2 - 480, 46, F("i3", 0.34), L.GREY, "Patrick Hand", false);
  const sw = N.win(F("i3", 0.6), 1e9); L.rect(sw, 90, Y2 - 430, 900, 540, F("i3", 0.6), "#FFFDF6", { rx: 18, sound: "pop" }); const a1 = guy(360, Y2 + 0, 0.8, "#C9A26B", F("i3", 0.62), sw), a2 = guy(720, Y2 + 0, 0.8, "#C9A26B", F("i3", 0.66), sw);
  L.pop(sw, "same people", 540, Y2 - 360, 60, F("i3", 0.64), INKC, "Caveat", false); const tg1 = el("text", { x: 360, y: Y2 + 66, "text-anchor": "middle", "font-family": "Anton", "font-size": 44, fill: L.GREEN }, sw), tg2 = el("text", { x: 720, y: Y2 + 66, "text-anchor": "middle", "font-family": "Anton", "font-size": 44, fill: RED }, sw);
  N.ups.push((t) => { const on = t >= F("i3", 0.82), fl = Math.floor((t - F("i3", 0.82)) / 0.45) % 2 === 1; tg1.textContent = on ? (fl ? "“DEVILS”" : "“HUMANITY”") : ""; tg2.textContent = on ? (fl ? "“HUMANITY”" : "“DEVILS”") : ""; tg1.setAttribute("fill", fl ? RED : L.GREEN); tg2.setAttribute("fill", fl ? L.GREEN : RED); });

  // ---------- B3: split for no reason; own side first; less, so they get less still ----------
  const Y3 = Y(3), FL3 = Y3 + 110; el("path", { d: `M-200,${FL3} H1280`, stroke: "#8A847A", "stroke-width": 5, fill: "none" }, ink);
  const boys = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => guy(160 + i * 110, FL3, 0.5, "#B8B0A2", S("i4") + i * 0.03));
  N.ups.push((t) => boys.forEach((b, i) => { const u = ease(clamp((t - F("i4", 0.2) - i * 0.03) / 0.4, 0, 1)); b.b.setAttribute("fill", u > 0.5 ? (i < 4 ? BLU : ORG) : "#B8B0A2"); b.g.setAttribute("transform", `translate(${((i < 4 ? -1 : 1) * 46 * u).toFixed(1)},0)`); }));
  L.pop(ink, "a reason that meant nothing", 540, Y3 - 660, 50, F("i4", 0.14), L.GREY, "Patrick Hand", false); const qw = N.win(0, F("i4", 0.38)); I.circle(qw, 540, FL3 - 320, 46, F("i4", 0.12), 0.2, { w: 7, color: "#C9A66B" }); L.pop(qw, "?", 540, FL3 - 300, 60, F("i4", 0.14), INKC, "Anton", false);
  const coin = (x, y, at) => I.fill(ink, el("circle", { cx: x, cy: y, r: 22, fill: "#F2C230", stroke: INKC, "stroke-width": 4, opacity: 0 }), at, 0.1, { sound: false });
  const cw = N.win(F("i4", 0.4), F("i4", 0.62)); const cn = (p, x, y, at) => I.fill(p, el("circle", { cx: x, cy: y, r: 22, fill: "#F2C230", stroke: INKC, "stroke-width": 4, opacity: 0 }), at, 0.1, { sound: "pop" });
  [0, 1, 2, 3, 4].forEach((i) => cn(cw, 200 + i * 54, Y3 - 380, F("i4", 0.42) + i * 0.04)); [0, 1].forEach((i) => cn(cw, 720 + i * 54, Y3 - 380, F("i4", 0.5) + i * 0.04)); L.pop(cw, "more for their own side", 540, Y3 - 470, 54, F("i4", 0.44), INKC, "Caveat", false);
  const dw = N.win(F("i4", 0.62), 1e9), card = (x, us, them, at, pick) => { L.rect(dw, x - 190, Y3 - 580, 380, 290, at, "#FFFDF6", { rx: 16, sound: "pop" }); L.pop(dw, "us", x - 150, Y3 - 490, 40, at, BLU, "Anton", false, 0, "start"); L.pop(dw, "them", x - 150, Y3 - 370, 40, at, ORG, "Anton", false, 0, "start"); for (let i = 0; i < us; i++) cn(dw, x - 40 + i * 44, Y3 - 505, at + 0.1 + i * 0.02); for (let i = 0; i < them; i++) cn(dw, x - 40 + i * 44, Y3 - 385, at + 0.15 + i * 0.02);
    if (pick) { I.path(dw, `M${x - 200},${Y3 - 590} h400 v310 h-400 z`, pick, 0.3, { w: 12, color: L.GREEN }); L.pop(dw, "✓", x + 150, Y3 - 590, 110, pick, L.GREEN, "Anton", "pop"); } };
  card(290, 5, 4, F("i4", 0.64)); card(790, 4, 2, F("i4", 0.7), F("i4", 0.84)); L.pop(dw, "less for us, so they get less still", 540, Y3 - 220, 50, F("i4", 0.86), RED, "Caveat", false); L.pop(dw, "(illustration)", 540, Y3 - 640, 36, F("i4", 0.66), L.GREY, "Patrick Hand", false);

  // ---------- B4: the line comes first ----------
  const Y4 = Y(4), FL4 = Y4 + 110; el("path", { d: `M-200,${FL4} H1280`, stroke: "#8A847A", "stroke-width": 5, fill: "none" }, ink);
  const ppl = [0, 1, 2, 3, 4, 5].map((i) => guy(150 + i * 156, FL4, 0.62, "#B8B0A2", S("i5") - 0.2 + i * 0.03)); I.path(ink, `M540,${Y4 - 700} V${FL4 + 40}`, F("i5", 0.06), 0.3, { w: 16, color: RED });
  N.ups.push((t) => ppl.forEach((b, i) => { const u = clamp((t - W("i5", 4)) / 0.3, 0, 1); b.b.setAttribute("fill", u > 0.5 ? (i < 3 ? BLU : ORG) : "#B8B0A2"); }));
  [["“they started it”", 270, -3], ["“they're different”", 810, 3]].forEach(([s, x, r], i) => L.sign(ink, s, x, Y4 - 330 - i * 130, 460, 90, W("i5", 5) + 0.15 + i * 0.25, { size: 46, rot: r, fill: "#FFFDF6", color: L.GREY }));

  const shots = [[0, 540, Y0 - 120, 1.0], [0.02, 540, Y0 - 150, 1.08], [1.2, 540, Y0 - 330, 1.12, 1],
    [S("i2") - 0.2, 540, Y1 - 120, 1.05], [F("i2", 0.25), 300, Y1 - 60, 1.3, -1], [F("i2", 0.5), 800, Y1 - 60, 1.25, 1], [F("i2", 0.78), 540, Y1 - 180, 1.06, -1],
    [S("i3") - 0.2, 540, Y2 - 120, 1.05], [F("i3", 0.28), 740, Y2 - 260, 1.25, 1], [F("i3", 0.6), 540, Y2 - 130, 1.12, -1],
    [S("i4") - 0.2, 540, Y3 - 120, 1.05], [F("i4", 0.2), 540, Y3 - 140, 1.15, 1], [F("i4", 0.4), 540, Y3 - 260, 1.15, -1], [F("i4", 0.62), 540, Y3 - 380, 1.12, 1], [F("i4", 0.84), 760, Y3 - 400, 1.3, -1],
    [S("i5") - 0.2, 540, Y4 - 120, 1.05], [W("i5", 4), 540, Y4 - 220, 1.1, 1], [tR, 540, Y0 - 120, 1.0]];
  K.run({ shots, drift: 0.02, glide: 0.5, loop: true, cutSound: true, events: [{ type: "bigslam", at: 0.02 }, { type: "slam", at: 1.25 }, { type: "riser", at: F("i4", 0.84) }, { type: "slam", at: F("i5", 0.08) }],
    punches: [{ t: 1.25, z: 1.06 }, { t: F("i3", 0.82), z: 1.06 }, { t: F("i4", 0.84), z: 1.08 }], shakes: [{ t: F("i5", 0.08), a: 10 }], extra: N.tick });
})();
