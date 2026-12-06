/* Short 25: "It's a dead end." — Overwatch, Hudson (comic "No Easy Answers", trailer "Shot in the Dark"): Null Sector took his partner Rigby; eighteen months on, the trail was cold;
   his one clue, a subjugation helmet, hid a message that seemed incomprehensible and the crew helping him abandoned it; he kept trying and, with help, decoded a geotag.
   Lucas & Nordgren (2015): across 7 studies people underestimated how productive they would be while persisting on creative tasks. Rule 21: the helmet's light in frame 0 -> "never went out". */
(function () {
  const K = SHORT({ keys: { end: 1, hudson: 1, months: 1, cold: 1, trail: 1, "null": 1, sector: 1, partner: 1, friend: 1, clue: 1, helmet: 1, message: 1, sense: 1, gave: 1, up: 1, kept: 1, going: 1, help: 1, cracked: 1, place: 1, seven: 1, underestimated: 1, persisting: 1, creative: 1, light: 1, never: 1, out: 1, keep: 1 },
    noCap: ["f1"], capStyle: "big", capY: 1560, fix: { f2: { 3: "eighteen" }, f3: { 5: "hid" }, f4: { 7: "it:", 8: "" }, f6: { 11: "say…" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), O = OW(K, N), { mk } = N, ink = K.ink;
  const hero = (...a) => { const h = H.make(ink, ...a); N.cast.push(h); return h; };
  const tR = W("f6", 8), GR = { air: 0, lift: 0, root: 0, drop: 0 }, MAG = "#FF4ADF";
  H.designs.hudsonJob = Object.assign({}, H.designs.hudson, { haori: null, katana: null, pads: null, jacket: "#F1EEE6", jacketSh: "#CFCAC0" });
  const STAND = Object.assign({ torso: 0, head: 0, aL: 8, eL: -4, aR: -8, eR: 4, lL: 3, kL: 0, lR: -3, kR: 0 }, GR), LOOK = Object.assign({}, STAND, { head: 20, torso: 5 });
  const LEAN = Object.assign({}, STAND, { torso: 14, head: 12, aR: -58, eR: -30, aL: 40, eL: -20 }), GRAB = Object.assign({}, STAND, { aL: -150, eL: -20, aR: 150, eR: 20, head: -10 }), LIMP = Object.assign({}, STAND, { head: 30, torso: 8, aL: 4, aR: -4 });
  const pulse = (h, f) => N.ups.push((t) => { const u = 0.5 + 0.5 * Math.sin(t * (f || 6)); h.glow.setAttribute("opacity", (0.3 + 0.45 * u).toFixed(2)); h.glow.setAttribute("r", (24 + 12 * u).toFixed(1)); });
  // ---------- B0: Hudson's office at night (frame 0: the helmet on his desk, its light on; later his line; the payoff; the loop)
  const Y0 = Y(0), FL0 = Y0 + 820;
  O.office(ink, 540, FL0, { wallH: 1900, doorX: 1700, winX: -1500 });
  O.card(ink, 830, Y0 - 520, 330, 430, "#6A4A30"); O.card(ink, 830, Y0 - 520, 280, 380, "#C9D4D8");
  const ph = hero("rigby", 830, Y0 - 350, 0.58, -1); ph.turn(0, -0.2, 0).face(0, "smile").key(0, STAND, 0); O.txt(ink, "RIGBY", 830, Y0 - 262, 40, "#E9D9B0");
  const hd = hero("hudson", 320, FL0, 2.1, -1); hd.turn(0, 0.45, 0).face(0, "tired").key(0, LOOK, 0).sword(0, false, false)
    .key(S("h1") - 0.05, STAND, 0.01).turn(S("h1") - 0.05, 0.15, 0.01).face(S("h1") - 0.05, "neutral").key(S("f6") - 0.05, LOOK, 0.01).turn(S("f6") - 0.05, 0.45, 0.01).face(S("f6") - 0.05, "tired")
    .key(W("f6", 6), STAND, 0.3).face(W("f6", 6), "determined").key(tR - 0.6, LOOK, 0.3).face(tR - 0.6, "tired");
  O.desk(ink, 800, FL0, 440); const hm0 = O.helmet(ink, 800, FL0 - 250 - 42, 1.6); pulse(hm0, 6);
  const mo = N.win(W("f2", 3) - 0.05, W("f2", 10) - 0.1); L.pop(mo, "18 MONTHS", 800, Y0 - 870, 110, W("f2", 3), "#F4E3A1", "Anton", "pop", -3); L.pop(mo, "the trail went cold", 800, Y0 - 780, 50, W("f2", 7), "#C9D4E0", "Patrick Hand", false, -3);
  const pay = N.win(W("f6", 2), tR - 0.3); L.pop(pay, "STILL ON.", 760, Y0 + 330, 96, W("f6", 3), MAG, "Anton", "chime", -4);
  const hookOn = (t) => t < S("f2") + 0.25 || t >= tR - 0.25, n0 = ink.childNodes.length; N.band(Y0, ["IT'S A", 150], ["DEAD END.", 176], "OVERWATCH", { dy: 100 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  N.plate(360, Y0 - 30, "HUDSON", W("f2", 1) - 0.05, { subFill: "#F4E3A1", size: 64, sub: "omnic detective, New York", until: W("f2", 3) - 0.1 });
  N.plate(330, Y0 - 60, "HUDSON", S("h1") + 0.05, { subFill: "#F4E3A1", size: 60, sub: "about Rigby", until: W("h1", 5) });
  X.ring(800, FL0 - 300, S("f6") + 0.1, { r: 200, col: MAG, dur: 0.7 }); X.ring(800, FL0 - 300, W("f6", 3), { r: 260, col: MAG, dur: 0.7 });
  // ---------- B1: Midtown, the Null Sector offensive: Rigby is taken
  const Y1 = Y(1), FL1 = Y1 + 620;
  O.city(ink, -400, 1500, Y1 - 980, FL1, { seed: 31, sky: ["#160A26", "#34134E", "#6A1F78"], far: "#24103A", near: "#120A1C", win: "#FF8AE8", ground: "#1A1020", fire: true });
  for (let i = 0; i < 3; i++) el("path", { d: `M${180 + i * 360},${Y1 - 980} l-150,1600 l300,0 Z`, fill: MAG, opacity: 0.07 }, ink);
  const rb = hero("rigby", 540, FL1, 1.7, W("f2", 10) - 0.3); rb.turn(0, 0.2, 0).face(0, "wow").key(0, GRAB, 0).key(W("f2", 12) + 0.2, Object.assign({}, STAND, { head: 4, torso: 2 }), 0.2).face(W("f2", 12) + 0.35, "neutral");
  const hmG = el("g", {}, ink), hm1 = O.helmet(hmG, 0, 0, 1.7); pulse(hm1, 9);
  N.ups.push((t) => { const u = ease(clamp((t - W("f2", 12) + 0.15) / 0.5, 0, 1)); hmG.setAttribute("display", t >= W("f2", 12) - 0.15 && t < S("h1") ? "inline" : "none"); hmG.setAttribute("transform", `translate(552,${Y1 - 560 + 275 * u})`); });
  L.pop(ink, "NULL SECTOR", 540, Y1 - 780, 110, W("f2", 10), MAG, "Anton", "slam", -3);
  const tk = N.win(W("f2", 12) + 0.3, S("h1")); L.pop(tk, "TAKEN.", 540, Y1 - 560, 130, W("f2", 12) + 0.4, "#FFFFFF", "Anton", "thud", -4);
  N.plate(820, Y1 - 60, "RIGBY", W("f2", 13), { subFill: "#F4E3A1", size: 56, sub: "his partner", until: S("h1") });
  // ---------- B2: the back room: the helmet and the message
  const Y2 = Y(2), FL2 = Y2 + 620;
  O.office(ink, 540, FL2, { wallH: 1700, doorX: 1700, winX: -1500, wall: "#1B1E2B", floor: "#2A2420" });
  const hj = hero("hudsonJob", 150, FL2, 1.55, S("f3") - 0.2); hj.turn(0, 0.5, 0).face(0, "neutral").key(0, "think", 0).key(W("f3", 12), LOOK, 0.3).face(W("f3", 12), "sad").key(W("f4", 1), LEAN, 0.25).face(W("f4", 1), "determined").key(W("f4", 6), STAND, 0.2).face(W("f4", 6), "wow");
  const sil = el("g", {}, ink); [[770, 1], [930, 0.9]].forEach(([x, s]) => el("path", { d: `M${x - 120 * s},${FL2 - 250} Q${x - 140 * s},${FL2 - 250 - 220 * s} ${x - 50 * s},${FL2 - 250 - 270 * s} Q${x - 80 * s},${FL2 - 250 - 390 * s} ${x},${FL2 - 250 - 400 * s} Q${x + 80 * s},${FL2 - 250 - 390 * s} ${x + 50 * s},${FL2 - 250 - 270 * s} Q${x + 140 * s},${FL2 - 250 - 220 * s} ${x + 120 * s},${FL2 - 250} Z`, fill: "#0C0E14" }, sil));
  N.ups.push((t) => { const u = ease(clamp((t - W("f3", 16)) / 0.9, 0, 1)); sil.setAttribute("display", t >= W("f3", 12) - 0.2 && t < W("f4", 3) ? "inline" : "none"); sil.setAttribute("transform", `translate(${700 * u},0)`); });
  O.desk(ink, 540, FL2, 940); const hm2 = O.helmet(ink, 520, FL2 - 250 - 70, 2.7); pulse(hm2, 6);
  const s1 = N.win(W("f3", 7) - 0.1, W("f4", 6)); O.card(s1, 800, Y2 - 420, 420, 330, "#0F1420", MAG); ["X7#Q?/ 9K@%", "&!Z3<>* 0VJ", "R$ 5^~W ??"].forEach((q, i) => O.txt(s1, q, 800, Y2 - 480 + i * 80, 54, MAG, "Anton"));
  L.pop(s1, "THE MESSAGE", 800, Y2 - 640, 70, W("f3", 7), "#E6EEF6", "Anton", "pop", -2); L.pop(s1, "made no sense", 800, Y2 - 215, 50, W("f3", 10), "#C9D4E0", "Patrick Hand", false, -2);
  const gu = N.win(W("f3", 16), S("f4")); L.pop(gu, "GAVE UP.", 780, Y2 - 60, 120, W("f3", 16), "#FF4A3A", "Anton", "slam", -5);
  const s2 = N.win(W("f4", 6), 1e9); O.card(s2, 800, Y2 - 420, 420, 330, "#0F2018", "#6EDC8C");
  el("path", { d: `M800,${Y2 - 330} C760,${Y2 - 380} 740,${Y2 - 420} 740,${Y2 - 450} A60,60 0 1 1 860,${Y2 - 450} C860,${Y2 - 420} 840,${Y2 - 380} 800,${Y2 - 330} Z`, fill: "#6EDC8C", stroke: INKC, "stroke-width": 6 }, s2); el("circle", { cx: 800, cy: Y2 - 452, r: 22, fill: "#0F2018" }, s2);
  L.pop(s2, "CRACKED.", 800, Y2 - 640, 96, W("f4", 6), "#6EDC8C", "Anton", "chime", -2); L.pop(s2, "a geotag: a place", 800, Y2 - 215, 54, W("f4", 9), "#DFF5E4", "Patrick Hand", false, -2);
  const kg = N.win(W("f4", 1), W("f4", 6)); L.pop(kg, "KEPT GOING", 300, Y2 - 640, 84, W("f4", 1), "#F4E3A1", "Anton", "pop", -3);
  // ---------- B3: what persisting gets you
  const Y3 = Y(3), FL3 = Y3 + 150; N.floor(Y3 - 150);
  L.pop(ink, "Lucas & Nordgren, 2015 · J. Personality & Social Psychology · 7 studies · creative tasks", 540, Y3 - 900, 28, S("f5") + 0.1, L.GREY, "Patrick Hand", false);
  L.pop(ink, "IF YOU KEEP GOING…", 540, Y3 - 800, 70, S("f5") + 0.15, INKC, "Anton", false, -2);
  const col = (x, t0, fill, title, sub, c, h1, tg) => { const g = N.win(t0, 1e9); O.card(g, x, Y3 - 400, 440, 560, fill); L.pop(g, title, x, Y3 - 595, 62, t0, c, "Anton", "pop"); L.pop(g, sub, x, Y3 - 530, 42, t0 + 0.1, INKC, "Caveat", false);
    const bar = el("rect", { x: x - 60, width: 120, rx: 10, fill: c, stroke: INKC, "stroke-width": 5 }, g); N.ups.push((t) => { const hh = 20 + (h1 - 20) * ease(clamp((t - tg) / 0.8, 0, 1)); bar.setAttribute("y", Y3 - 180 - hh); bar.setAttribute("height", hh); });
    L.pop(g, "ideas", x, Y3 - 140, 38, t0 + 0.2, L.GREY, "Patrick Hand", false); return g; };
  col(290, W("f5", 3) - 0.05, "#ECECEC", "THEY GUESSED", "what persisting would get", "#7A7A7A", 110, W("f5", 4)); col(790, W("f5", 7) - 0.05, "#E4F3E6", "THEY GOT", "more than they guessed", "#2E8B57", 300, W("f5", 10));
  const nia = mk(ink, "nia", 300, FL3, 0.5, S("f5") + 0.2); nia.face(0, "neutral").face(W("f5", 10), "wow"); const rue = mk(ink, "rue", 800, FL3, 0.5, S("f5") + 0.2); rue.face(0, "smile").key(W("f5", 10), "point", 0.3);
  // ---------- camera
  const shots = [[0, 540, Y0 + 100, 1.0], [0.02, 540, Y0 + 80, 1.05], [S("f2") - 0.1, 380, Y0 - 250, 1.15, 1], [W("f2", 3) - 0.1, 780, Y0 - 560, 1.4, -1, 1],
    [W("f2", 10) - 0.1, 540, Y1 - 200, 1.05, 1, 1], [W("f2", 12) - 0.05, 540, Y1 - 210, 1.15, -1], [S("h1") - 0.05, 340, Y0 - 330, 1.45, 0, 1], [W("h1", 5) - 0.05, 800, Y0 - 500, 1.6, -1, 1],
    [S("f3") - 0.1, 500, Y2 - 180, 1.05, 0, 1], [W("f3", 7) - 0.1, 660, Y2 - 250, 1.2, 1], [W("f3", 12) - 0.1, 600, Y2 - 150, 1.08, -1], [S("f4") - 0.1, 520, Y2 - 200, 1.1, 1, 1], [W("f4", 6) - 0.05, 700, Y2 - 330, 1.35, -1, 1],
    [S("f5") - 0.1, 540, Y3 - 330, 1.0, 0, 1], [W("f5", 7) - 0.1, 540, Y3 - 330, 1.06, 1], [S("f6") - 0.1, 780, Y0 + 430, 1.9, 0, 1], [W("f6", 6) - 0.1, 400, Y0 - 250, 1.15, 1], [tR - 0.7, 540, Y0 + 100, 1.0]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "thud", at: 0.0, gain: -10 }, { type: "slam", at: W("f2", 12) + 0.35, gain: -7 }, { type: "heart", at: S("h1") - 0.25, gain: -9 }, { type: "chime", at: E("f4") + 0.02, gain: -9 }, { type: "heart", at: W("f6", 6) - 0.12, gain: -9 }],
    punches: [{ t: W("f2", 12) + 0.35, z: 1.1 }, { t: W("f3", 16), z: 1.06 }, { t: W("f4", 6), z: 1.1 }, { t: W("f6", 3), z: 1.06 }], shakes: [{ t: W("f2", 12) + 0.35, a: 12 }], extra: (t) => { N.tick(t); X.tick(t); } });
})();
