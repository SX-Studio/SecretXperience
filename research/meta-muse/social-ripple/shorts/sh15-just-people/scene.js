/* Short 15: "They don't hate you." — Gabi overhears the family (AoT ep 77, "just people"); we overestimate how much the other side looks down on us (Moore-Berg et al. 2020; Ruggeri et al. 2021).
   Rulebook: centred band = spoken hook, voice at 0.00, camera moving on frame one, story first, one study, no names or years, ends on "because," which runs into line one.
   Care: no armband in the first frame; nothing violent is shown or said; "devils" appears only as the label she was taught. Rewatch detail: the horns she imagines are gone by the middle. */
(function () {
  const K = SHORT({ keys: { hate: 1, think: 1, gabi: 1, devils: 1, dead: 1, overheard: 1, family: 1, safe: 1, people: 1, twice: 1, guessed: 1, guessing: 1, dark: 1 }, capStyle: "big", capY: 1480 });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), { F, mk, person } = N, ink = K.ink;
  const tR = W("h6", -3), back = (t) => t >= tR - 0.5;
  const cloud = (cx, cy, w, h, fill) => { const g = el("g", {}, ink); el("path", { d: `M${cx - w / 2},${cy} q-30,${-h * 0.5} ${w * 0.18},${-h * 0.48} q${w * 0.1},${-h * 0.2} ${w * 0.3},${-h * 0.06} q${w * 0.2},${-h * 0.12} ${w * 0.3},${h * 0.1} q${w * 0.22},${h * 0.1} ${w * 0.14},${h * 0.42} q${w * 0.08},${h * 0.44} ${-w * 0.2},${h * 0.44} q${-w * 0.3},${h * 0.16} ${-w * 0.46},${-h * 0.02} q${-w * 0.22},${-h * 0.06} ${-w * 0.26},${-h * 0.44} z`, fill, stroke: INKC, "stroke-width": 7, "stroke-linejoin": "round" }, g); return g; };
  const trio = (cx, fy, s, at, horns) => [["mikasa", -190], ["eren", 0], ["levi", 190]].map(([n, dx], i) => { const h = mk(ink, n, cx + dx, fy, n === "levi" ? s * 0.9 : s, at); h.acc(0, horns ? "horns" : "none").face(0, horns ? "determined" : "smile"); return h; });

  // ---------- B0: first frame — how Gabi pictures them ----------
  const Y0 = Y(0), FLh = Y0 + 60;
  const cg = cloud(730, Y0 - 700, 640, 600, "#FFE0D8"); N.ups.push((t) => { const s = 1 + 0.025 * Math.sin((t / K.D) * Math.PI * 2 * Math.round(K.D / 0.8)); cg.setAttribute("transform", `translate(730,${Y0 - 700}) scale(${s.toFixed(4)}) translate(-730,${-(Y0 - 700)})`); });
  [[352, -560, 26], [318, -500, 16]].forEach(([x, dy, r]) => el("circle", { cx: x, cy: Y0 + dy, r, fill: "#FFE0D8", stroke: INKC, "stroke-width": 6 }, ink));
  const tr0 = trio(730, Y0 - 440, 0.74, -2, true); tr0.forEach((h, i) => h.key(0, { head: i === 1 ? 0 : (i ? 8 : -8) }, 0).key(0.3 + i * 0.12, { head: i === 1 ? -6 : (i ? 14 : -14) }, 0.3).key(S("h6"), { head: i === 1 ? 0 : (i ? 8 : -8) }, 0));
  const gb = mk(ink, "gabiPlain", 190, FLh, 1.5, -2); gb.face(0, "determined").key(0, { head: -6 }, 0).face(0.8, "strain").key(0.8, { head: 6 }, 0.3).face(S("h6"), "determined").key(S("h6"), { head: -6 }, 0);
  el("path", { d: `M-300,${FLh} H1380`, stroke: "#8A847A", "stroke-width": 5 }, ink);
  N.band(Y0, ["THEY DON'T", 160], ["HATE YOU.", 180], "ATTACK ON TITAN");

  // ---------- B1: raised to believe it ----------
  const Y1 = Y(1), FL1 = Y1 + 300; N.floor(Y1);
  const g1 = mk(ink, "gabi", 200, FL1, 0.85, S("h2") - 0.3); g1.face(0, "determined").key(F("h2", 0.3), { aR: -80, eR: -10 }, 0.3).face(F("h2", 0.8), "strain");
  L.box(ink, 90, Y1 - 640, 420, 300, S("h2") + 0.1); I.path(ink, `M150,${Y1 - 420} q150,-120 300,0 z`, S("h2") + 0.3, 0.3, { w: 6, color: "#8A847A" }); [230, 300, 370].forEach((x, i) => { I.fill(ink, el("path", { d: `M${x - 22},${Y1 - 420} q0,-70 22,-74 q22,4 22,74 z M${x - 16},${Y1 - 490} l-10,-26 l16,12 z M${x + 16},${Y1 - 490} l10,-26 l-16,12 z`, fill: "#3A1E1E", opacity: 0 }), S("h2") + 0.4 + i * 0.06, 0.15, { sound: false }); });
  L.pop(ink, "“island devils”", 300, Y1 - 370, 46, F("h2", 0.55), RED, "Caveat", false); L.pop(ink, "what she was taught", 300, Y1 - 680, 44, S("h2") + 0.2, L.GREY, "Patrick Hand", false);
  for (let r = 0; r < 3; r++) I.path(ink, `M560,${Y1 + 130 + r * 60} q40,-30 80,0 t80,0 t80,0 t80,0 t80,0 t80,0`, F("h2", 0.3) + r * 0.05, 0.3, { w: 6, color: L.BLUE, silent: r > 0 });
  I.path(ink, `M700,${Y1 + 100} q150,-150 330,0`, F("h2", 0.4), 0.3, { w: 6, color: "#8A847A" }); [790, 870, 950].forEach((x, i) => I.fill(ink, el("path", { d: `M${x - 28},${Y1 + 40} q0,-90 28,-96 q28,6 28,96 z M${x - 20},${Y1 - 50} l-12,-34 l20,16 z M${x + 20},${Y1 - 50} l12,-34 l-20,16 z`, fill: "#3A1E1E", opacity: 0 }), F("h2", 0.5) + i * 0.06, 0.15, { sound: i ? false : "pop" }));
  L.pop(ink, "“they want you dead”", 830, Y1 - 180, 46, F("h2", 0.78), RED, "Caveat", "pop");

  // ---------- B2: hiding, she overhears them ----------
  const Y2 = Y(2), FL2 = Y2 + 300; N.floor(Y2);
  I.path(ink, `M430,${FL2} V${Y2 - 620} M400,${Y2 - 620} H460`, S("h3") - 0.1, 0.4, { w: 14, color: "#8A5A2B" }); for (let r = 0; r < 4; r++) I.path(ink, `M418,${Y2 - 480 + r * 190} h24`, S("h3") + r * 0.04, 0.1, { w: 5, color: "#5A3A26", silent: true });
  const g2 = mk(ink, "gabiPlain", 240, FL2, 0.9, S("h3") - 0.3); g2.face(0, "determined").key(0, "slump", 0).face(F("h3", 0.56), "wow").key(F("h3", 0.56), { head: -10 }, 0.3).face(F("h3", 0.84), "sad").cry(F("h3", 0.84));
  el("path", { d: `M610,${FL2 - 150} h380 v24 h-380 z M640,${FL2 - 126} v126 M960,${FL2 - 126} v126`, fill: "#C9A66B", stroke: INKC, "stroke-width": 6 }, ink);
  [[640, 0.86, "#C9906B"], [800, 0.8, "#D9A98B"], [950, 0.6, "#E0B45A"]].forEach(([x, s, c], i) => person(x, FL2 - 40, s, F("h3", 0.3) + i * 0.06, c));
  L.pop(ink, "the family who took her in", 790, Y2 - 420, 44, F("h3", 0.36), L.GREY, "Patrick Hand", false);
  L.rect(ink, 520, Y2 - 380, 500, 120, F("h3", 0.66), "#FFFDF6", { rx: 40, sound: "pop" }); L.pop(ink, "“hope she's safe…”", 770, Y2 - 300, 62, F("h3", 0.68), L.GREEN, "Caveat", false);
  for (let i = 0; i < 3; i++) I.path(ink, `M${470 + i * 18},${Y2 - 150 - i * 40} q26,20 0,44`, F("h3", 0.6) + i * 0.06, 0.12, { w: 6, color: "#8A847A", silent: true });

  // ---------- B3: no devils — just people ----------
  const Y3 = Y(3);
  cloud(540, Y3 - 280, 900, 760, "#E3F2D6"); const tr3 = trio(540, Y3 + 20, 1.0, S("h4") - 0.2, false); tr3.forEach((h, i) => h.key(F("h4", 0.5), i === 1 ? "wave" : "stand", 0.25));
  [[330, -8], [540, 0], [740, 8]].forEach(([x, r], i) => { const hg = el("g", {}, ink); [-1, 1].forEach((d) => el("path", { d: `M${x + d * 30},${Y3 - 420} q${d * 10},-44 ${d * 40},-56 q${-d * 8},30 ${-d * 14},60 z`, fill: "#C62F2A", stroke: INKC, "stroke-width": 4 }, hg)); N.ups.push((t) => { const u = clamp((t - S("h4") - 0.1) / 0.5, 0, 1); hg.setAttribute("opacity", t < S("h4") - 0.2 ? 0 : 1 - u); hg.setAttribute("transform", `translate(${(r * 14 * u).toFixed(1)},${(260 * u * u).toFixed(1)}) rotate(${(r * 6 * u).toFixed(1)} ${x} ${Y3 - 440})`); }); });
  L.pop(ink, "JUST PEOPLE.", 540, Y3 - 720, 150, W("h4", 2), INKC, "Anton", "bigslam", -3);

  // ---------- B4: both sides guess about twice the real figure ----------
  const Y4 = Y(4), FL4 = Y4 + 300; N.floor(Y4);
  L.pop(ink, "how much do they look down on us?", 540, Y4 - 640, 50, S("h5") + 0.2, INKC, "Caveat", false);
  [[-1, "#5B8DB8"], [1, "#E08A3A"]].forEach(([d, c], k) => { [0, 1, 2].forEach((i) => person(540 + d * (330 + i * 70), FL4 + (i % 2) * 6, 0.42, S("h5") + 0.1 + i * 0.04 + k * 0.2, c)); });
  const bx = [150, 300, 640, 790], specs = [{ x: bx[0], y: FL4 - 190, len: 420, thick: 110, fill: "#3A3A44", at: F("h5", 0.42) }, { x: bx[1], y: FL4 - 190, len: 210, thick: 110, fill: "#7FB069", at: F("h5", 0.8) }, { x: bx[2], y: FL4 - 190, len: 420, thick: 110, fill: "#3A3A44", at: F("h5", 0.5) }, { x: bx[3], y: FL4 - 190, len: 210, thick: 110, fill: "#7FB069", at: F("h5", 0.84) }];
  N.ups.push(L.bars(ink, specs)); [["guess", 0, 0.42, INKC], ["real", 1, 0.8, L.GREEN], ["guess", 2, 0.5, INKC], ["real", 3, 0.84, L.GREEN]].forEach(([s, i, f, c]) => L.pop(ink, s, bx[i] + 55, FL4 - 205 - (i % 2 ? 210 : 420) - 16, 44, F("h5", f) + 0.2, c, "Patrick Hand", false));
  L.pop(ink, "ABOUT 2×", 540, Y4 - 480, 130, F("h5", 0.74), RED, "Anton", "bigslam", -3);
  const mo = mk(ink, "mo", 540, FL4, 0.6, S("h6") - 0.1); mo.face(0, "sad").key(0, "slump", 0).face(F("h6", 0.6), "wow").key(F("h6", 0.6), "look", 0.3);
  L.pop(ink, "GUESSING", 525, Y4 - 250, 48, F("h6", 0.5), INKC, "Anton", false); L.pop(ink, "TOO DARK", 525, Y4 - 180, 54, F("h6", 0.5) + 0.12, RED, "Anton", "pop");

  const shots = [[0, 540, Y0 - 120, 1.0], [0.02, 540, Y0 - 150, 1.08], [1.1, 580, Y0 - 300, 1.14, 1],
    [S("h2") - 0.2, 540, Y1 - 120, 1.05], [F("h2", 0.28), 330, Y1 - 300, 1.3, -1], [F("h2", 0.5), 760, Y1 - 60, 1.25, 1], [F("h2", 0.8), 540, Y1 - 140, 1.06, -1],
    [S("h3") - 0.2, 300, Y2 - 20, 1.3], [F("h3", 0.3), 720, Y2 - 80, 1.15, 1], [F("h3", 0.64), 600, Y2 - 180, 1.12, -1], [F("h3", 0.84), 300, Y2 + 0, 1.5, 1],
    [S("h4") - 0.15, 540, Y3 - 260, 1.05], [W("h4", 2), 540, Y3 - 340, 1.12, -1],
    [S("h5") - 0.2, 540, Y4 - 120, 1.05], [F("h5", 0.4), 400, Y4 - 150, 1.14, 1], [F("h5", 0.74), 540, Y4 - 220, 1.08, -1], [S("h6") + 0.05, 540, Y4 + 40, 1.3, 1], [tR, 540, Y0 - 120, 1.0]];
  K.run({ shots, drift: 0.02, glide: 0.5, loop: true, cutSound: true, events: [{ type: "bigslam", at: 0.02 }, { type: "riser", at: F("h3", 0.66) }, { type: "riser", at: W("h4", 2) }],
    punches: [{ t: F("h2", 0.78), z: 1.06 }, { t: F("h3", 0.68), z: 1.08 }, { t: F("h5", 0.74), z: 1.08 }], shakes: [{ t: W("h4", 2), a: 12 }], extra: N.tick });
})();
