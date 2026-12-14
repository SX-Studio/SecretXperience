/* Short 14: "They're all the same." — Titans turn out to be people (AoT eps 2, 37, 57); blatant dehumanisation (Kteily, Bruneau, Waytz & Cotterill 2015).
   Rulebook: centred band = spoken hook, voice at 0.00, camera moving on frame one, story first, one study, no names or years, ends on an unfinished clause that runs into line one.
   Care: no armband, nothing graphic; Titans are faceless silhouettes. Rewatch detail: one Titan wears a yellow hairpin. */
(function () {
  const K = SHORT({ keys: { same: 1, eren: 1, titans: 1, name: 1, faceless: 1, monsters: 1, every: 1, last: 1, truth: 1, person: 1, real: 1, attack: 1, human: 1, hurting: 1, monster: 1, close: 1 }, capStyle: "big", capY: 1480, fix: { g2: { 0: "Eren" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), { F, mk, person } = N, ink = K.ink;
  const tR = W("g6", -4), back = (t) => t >= tR - 0.5;
  const flash = (cx, cy, at, r = 700) => { const c = el("circle", { cx, cy, r: 10, fill: "#FFFDF0", opacity: 0 }, ink); N.ups.push((t) => { const u = clamp((t - at) / 0.5, 0, 1); c.setAttribute("opacity", u > 0 && u < 1 ? (1 - u) * 0.95 : 0); c.setAttribute("r", (40 + r * u).toFixed(0)); }); };
  const titan = (p, x, fl, s, pin) => { const g = el("g", {}, p), col = "#DDBFB0"; el("path", { d: `M${x - 95 * s},${fl} Q${x - 130 * s},${fl - 250 * s} ${x - 60 * s},${fl - 300 * s} H${x + 60 * s} Q${x + 130 * s},${fl - 250 * s} ${x + 95 * s},${fl} Z`, fill: col, stroke: INKC, "stroke-width": 5 }, g); el("circle", { cx: x, cy: fl - 385 * s, r: 100 * s, fill: col, stroke: INKC, "stroke-width": 5 }, g);
    el("path", { d: `M${x - 62 * s},${fl - 362 * s} Q${x},${fl - 318 * s} ${x + 62 * s},${fl - 362 * s} Q${x},${fl - 340 * s} ${x - 62 * s},${fl - 362 * s} Z`, fill: "#FFFDF6", stroke: INKC, "stroke-width": 4 }, g); for (let k = -2; k <= 2; k++) el("path", { d: `M${x + k * 20 * s},${fl - 352 * s} v${12 * s}`, stroke: INKC, "stroke-width": 2.5 }, g);
    if (pin) el("path", { d: `M${x + 40 * s},${fl - 470 * s} l${34 * s},${-14 * s}`, stroke: "#F2C230", "stroke-width": 9 * s, "stroke-linecap": "round" }, g); return g; };
  const human = (p, x, fl, s, body, tag, pin) => { const g = el("g", {}, p); el("path", { d: `M${x - 70 * s},${fl} Q${x - 80 * s},${fl - 250 * s} ${x},${fl - 268 * s} Q${x + 80 * s},${fl - 250 * s} ${x + 70 * s},${fl} Z`, fill: body, stroke: INKC, "stroke-width": 5 }, g); el("circle", { cx: x, cy: fl - 335 * s, r: 66 * s, fill: "#F2CFA8", stroke: INKC, "stroke-width": 5 }, g);
    [-1, 1].forEach((d) => el("circle", { cx: x + d * 22 * s, cy: fl - 345 * s, r: 6 * s, fill: INKC }, g)); el("path", { d: `M${x - 20 * s},${fl - 312 * s} Q${x},${fl - 296 * s} ${x + 20 * s},${fl - 312 * s}`, fill: "none", stroke: INKC, "stroke-width": 4, "stroke-linecap": "round" }, g); el("path", { d: `M${x - 64 * s},${fl - 356 * s} Q${x},${fl - 440 * s} ${x + 64 * s},${fl - 356 * s}`, fill: "#5A3A26", stroke: INKC, "stroke-width": 4 }, g);
    if (pin) el("path", { d: `M${x + 26 * s},${fl - 400 * s} l${30 * s},${-12 * s}`, stroke: "#F2C230", "stroke-width": 9 * s, "stroke-linecap": "round" }, g); const t = el("text", { x, y: fl - 440 * s, "text-anchor": "middle", "font-family": "Caveat", "font-weight": 700, "font-size": 46, fill: INKC }, g); t.textContent = tag; return g; };

  // ---------- B0: first frame — eyes over the Wall, already rising ----------
  const Y0 = Y(0), WY = Y0 - 770, FLh = Y0 + 60;
  const tg = el("g", {}, ink); el("path", { d: `M250,${WY + 40} V${WY - 120} Q250,${WY - 430} 540,${WY - 440} Q830,${WY - 430} 830,${WY - 120} V${WY + 40} Z`, fill: "#B5483E", stroke: INKC, "stroke-width": 8 }, tg);
  el("path", { d: `M300,${WY - 250} Q540,${WY - 400} 780,${WY - 250} M330,${WY - 150} Q540,${WY - 250} 750,${WY - 150}`, fill: "none", stroke: "#E8A090", "stroke-width": 10, "stroke-linecap": "round" }, tg);
  [-1, 1].forEach((d) => { el("ellipse", { cx: 540 + d * 130, cy: WY - 215, rx: 46, ry: 30, fill: "#3A1E1E", stroke: INKC, "stroke-width": 5 }, tg); el("circle", { cx: 540 + d * 130, cy: WY - 215, r: 12, fill: "#F2E36B" }, tg); });
  el("path", { d: `M520,${WY - 150} l20,-34 l20,34 z`, fill: "#3A1E1E" }, tg); el("rect", { x: 360, y: WY - 110, width: 360, height: 90, fill: "#FFFDF6", stroke: INKC, "stroke-width": 6 }, tg); for (let k = 1; k < 9; k++) el("path", { d: `M${360 + k * 40},${WY - 110} v90`, stroke: INKC, "stroke-width": 4 }, tg); el("path", { d: `M360,${WY - 65} h360`, stroke: INKC, "stroke-width": 4 }, tg);
  const steam = [0, 1, 2, 3, 4, 5].map((i) => el("circle", { cx: 300 + i * 96, cy: WY - 380, r: 46 + (i % 3) * 14, fill: "#FFFFFF", opacity: 0.5 }, ink));
  // the Wall (drawn after the Titan, so it hides everything below its top edge) and the fingers gripping it
  el("rect", { x: -300, y: WY, width: 1680, height: 1700, fill: "#DAD3C2", stroke: INKC, "stroke-width": 8 }, ink); for (let r = 1; r < 9; r++) el("path", { d: `M-300,${WY + r * 150} H1380`, stroke: "#B8B0A0", "stroke-width": 3 }, ink); el("path", { d: `M-300,${WY + 34} H1380`, stroke: "#8A847A", "stroke-width": 5 }, ink);
  const hand = el("g", {}, ink); [0, 1, 2, 3].forEach((k) => el("rect", { x: 40 + k * 46, y: WY - 46, width: 40, height: 110, rx: 18, fill: "#B5483E", stroke: INKC, "stroke-width": 6 }, hand));
  N.ups.push((t) => { const tt = back(t) ? 0 : t, u = 1 - Math.pow(1 - clamp(tt / 0.55, 0, 1), 3), dy = 205 * (1 - u); tg.setAttribute("transform", `translate(0,${dy.toFixed(1)})`); hand.setAttribute("opacity", u > 0.35 ? 1 : 0); steam.forEach((c, i) => { const p = ((t * 0.5 + i * 0.17) % 1); c.setAttribute("cy", (WY - 300 + dy - p * 260).toFixed(1)); c.setAttribute("opacity", (0.55 * (1 - p)).toFixed(2)); }); });
  el("path", { d: `M-300,${FLh} H1380`, stroke: "#8A847A", "stroke-width": 5 }, ink);
  const mi = mk(ink, "mikasaCloak", 220, FLh, 1.5, -2); mi.face(0, "determined");
  const ar = mk(ink, "arminCloak", 860, FLh, 1.5, -2); ar.face(0, "wow").key(0.6, { head: -6 }, 0.3).key(S("g6"), { head: 0 }, 0);
  const er = mk(ink, "erenCloak", 540, FLh, 1.5, -2); er.face(0, "determined").face(0.7, "strain").key(0.7, { head: -8 }, 0.3).face(S("g6"), "determined").key(S("g6"), { head: 0 }, 0);
  N.band(Y0, ["THEY'RE ALL", 150], ["THE SAME.", 176], "ATTACK ON TITAN");

  // ---------- B1: faceless — every last one; then: once a person ----------
  const Y1 = Y(1), FL1 = Y1 + 300, TF = Y1 + 60, tF = F("g4", 0.42); N.floor(Y1);
  const xs = [150, 400, 650, 900], tw = N.win(0, tF + 0.1), pw = N.win(tF + 0.1, 1e9);
  xs.forEach((x, i) => { const g = titan(tw, x, TF, 1.05, i === 2); g.setAttribute("opacity", 0); I.fill(tw, g, S("g2") - 0.2 + i * 0.05, 0.2, { sound: false }); });
  const nw = N.win(0, S("g3") - 0.05); I.circle(nw, 650, TF - 400, 150, F("g2", 0.55), 0.3, { w: 9, color: "#F2C230" }); L.pop(nw, "a name?", 650, TF - 590, 70, F("g2", 0.7), INKC, "Caveat", "pop");
  const e1 = mk(ink, "eren", 240, FL1, 0.8, S("g2") - 0.2); e1.face(0, "determined").key(F("g3", 0.45), "fist", 0.25).face(F("g3", 0.45), "strain").key(tF + 0.2, "stand", 0.3).face(tF + 0.2, "wow");
  xs.forEach((x, i) => I.path(tw, `M${x - 70},${TF - 470} L${x + 70},${TF - 300} M${x + 70},${TF - 470} L${x - 70},${TF - 300}`, F("g3", 0.62) + i * 0.07, 0.12, { w: 12, color: RED, silent: i > 0 }));
  L.pop(tw, "EVERY LAST ONE", 540, Y1 - 560, 120, F("g3", 0.6), RED, "Anton", "bigslam", -3);
  flash(540, TF - 250, tF); [["a mother", "#C97B6B"], ["a farmer", "#7FB069"], ["a neighbour", "#5B8DB8"], ["a kid", "#E0A030"]].forEach(([tag, c], i) => { const j = [2, 0, 1, 3][i]; human(pw, xs[j], TF + (tag === "a kid" ? 0 : 0), tag === "a kid" ? 0.78 : 1.05, c, tag, j === 2); });
  L.pop(pw, "ONCE A PERSON.", 540, Y1 - 560, 116, tF + 0.25, INKC, "Anton", "slap", -2);

  // ---------- B2: how human are "they"? ----------
  const Y2 = Y(2), FL2 = Y2 + 300; N.floor(Y2);
  const nia = mk(ink, "nia", 170, FL2, 0.82, S("g5") - 0.3); nia.face(0, "neutral").say("g5").key(F("g5", 0.2), { aR: -110, eR: 0 }, 0.3).face(F("g5", 0.7), "sad");
  L.pop(ink, "how human are “they”?", 420, Y2 - 640, 56, F("g5", 0.12), INKC, "Caveat", false);
  [0, 1, 2, 3, 4].forEach((i) => person(430 + i * 100, Y2 - 330, 0.5, F("g5", 0.14) + i * 0.03, "#A9A39A"));
  I.path(ink, `M330,${Y2 - 220} H960 M330,${Y2 - 250} v60 M960,${Y2 - 250} v60`, F("g5", 0.2), 0.4, { w: 8 }); L.pop(ink, "less than human", 330, Y2 - 140, 40, F("g5", 0.24), RED, "Patrick Hand", false, 0, "start"); L.pop(ink, "fully human", 960, Y2 - 140, 40, F("g5", 0.24), L.GREEN, "Patrick Hand", false, 0, "end");
  const mkr = el("path", { d: "M0,0 l-26,-50 h52 z", fill: RED, stroke: INKC, "stroke-width": 5, opacity: 0 }, ink); N.ups.push((t) => { const u = ease(clamp((t - F("g5", 0.4)) / 1.0, 0, 1)); mkr.setAttribute("opacity", t >= F("g5", 0.22) ? 1 : 0); mkr.setAttribute("transform", `translate(${(900 - 330 * u).toFixed(1)},${Y2 - 232})`); });
  L.pop(ink, "!", 950, Y2 - 560, 150, F("g5", 0.3), RED, "Anton", "bigslam", 8); L.pop(ink, "after an attack", 790, Y2 - 530, 44, F("g5", 0.34), RED, "Patrick Hand", false);
  L.arrow(ink, 600, Y2 - 90, 600, Y2 + 30, F("g5", 0.72), { w: 9, color: RED }); L.sign(ink, "predicts who backs hurting them", 640, Y2 + 110, 760, 96, F("g5", 0.78), { size: 48, rot: -2, fill: "#FFD9C9", color: RED });

  // ---------- B3: far away, anyone looks like a monster ----------
  const Y3 = Y(3), FL3 = Y3 + 300; N.floor(Y3);
  const rue = mk(ink, "rue", 540, FL3, 0.5, S("g6") - 0.3); rue.face(0, "smile").key(F("g6", 0.5), "wave", 0.3);
  const sh = el("g", {}, ink); el("path", { d: `M470,${FL3 + 4} Q450,${FL3 - 150} 540,${FL3 - 160} Q630,${FL3 - 150} 610,${FL3 + 4} Z`, fill: "#1E1B2E" }, sh); el("circle", { cx: 540, cy: FL3 - 205, r: 60, fill: "#1E1B2E" }, sh); el("path", { d: `M500,${FL3 - 250} l-30,-50 l44,26 z M580,${FL3 - 250} l30,-50 l-44,26 z`, fill: "#1E1B2E" }, sh);
  N.ups.push((t) => sh.setAttribute("opacity", (1 - ease(clamp((t - F("g6", 0.36)) / 0.5, 0, 1))).toFixed(2)));
  L.pop(N.win(0, F("g6", 0.4)), "a monster?", 540, FL3 - 330, 60, S("g6") + 0.1, INKC, "Caveat", false);

  const shots = [[0, 540, Y0 - 120, 1.0], [0.02, 540, Y0 - 150, 1.08], [1.7, 540, Y0 - 330, 1.22, 1],
    [S("g2") - 0.25, 540, Y1 - 120, 1.05], [F("g2", 0.5), 640, Y1 - 220, 1.3, -1], [S("g3") - 0.05, 420, Y1 - 60, 1.15, 1], [F("g3", 0.55), 540, Y1 - 200, 1.08, -1], [S("g4") - 0.05, 540, Y1 - 120, 1.05], [tF + 0.15, 540, Y1 - 200, 1.1, 1],
    [S("g5") - 0.25, 540, Y2 - 120, 1.05], [F("g5", 0.28), 640, Y2 - 360, 1.18, -1], [F("g5", 0.5), 600, Y2 - 230, 1.12, 1], [F("g5", 0.72), 600, Y2 - 60, 1.15, -1],
    [S("g6") - 0.25, 540, Y3 - 120, 1.0], [F("g6", 0.34), 540, Y3 + 110, 2.3], [tR, 540, Y0 - 120, 1.0]];
  K.run({ shots, drift: 0.02, glide: 0.5, loop: true, cutSound: true, events: [{ type: "bigslam", at: 0.02 }, { type: "riser", at: tF }, { type: "slam", at: tF }, { type: "riser", at: F("g6", 0.36) }],
    punches: [{ t: F("g3", 0.6), z: 1.08 }, { t: tF, z: 1.1 }, { t: F("g5", 0.3), z: 1.08 }], shakes: [{ t: 0.3, a: 14 }, { t: F("g3", 0.6), a: 12 }, { t: tF, a: 12 }], extra: N.tick });
})();
