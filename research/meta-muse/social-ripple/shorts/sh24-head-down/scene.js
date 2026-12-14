/* Short 24: "Keep your head down." — Overwatch, Hudson (comic "No Easy Answers"): as a police investigator he threatened to expose corruption and was fired;
   wandering Midtown he met Rigby, a fellow omnic who had seen him help ordinary people; together they founded Hudson Investigations and brought the corruption to justice.
   Gilovich & Medvec (1995): actions bring more regret in the short term, inactions more in the long run. Rule 21: the name on the door in frame 0 -> "Read the door". */
(function () {
  const K = SHORT({ keys: { down: 1, hudson: 1, "didn't": 1, police: 1, expose: 1, corruption: 1, fired: 1, midtown: 1, rigby: 1, watched: 1, help: 1, together: 1, investigations: 1, exposed: 1, anyway: 1, regret: 1, now: 1, longer: 1, door: 1, name: 1 },
    noCap: ["e1"], capStyle: "big", capY: 1560, fix: { e6: { 2: "regret:", 5: "now.", 6: "Not" }, e7: { 2: "door:", 3: "his", 11: "say…" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), O = OW(K, N), { mk } = N, ink = K.ink;
  const hero = (...a) => { const h = H.make(ink, ...a); N.cast.push(h); return h; };
  const heroIn = (g, ...a) => { const h = H.make(g, ...a); N.cast.push(h); return h; };
  const tR = W("e7", 8), GR = { air: 0, lift: 0, root: 0, drop: 0 };
  H.designs.hudsonJob = Object.assign({}, H.designs.hudson, { haori: null, katana: null, pads: null, jacket: "#F1EEE6", jacketSh: "#CFCAC0" });
  const STAND = Object.assign({ torso: 0, head: 0, aL: 8, eL: -4, aR: -8, eR: 4, lL: 3, kL: 0, lR: -3, kR: 0 }, GR), DOWN = Object.assign({}, STAND, { head: 26, torso: 6 }), SLUMP = Object.assign({}, STAND, { torso: 12, head: 30, drop: 8 });
  const POINT = Object.assign({}, STAND, { aR: -78, eR: -8, head: -4, torso: 6 }), ARMS = Object.assign({}, STAND, { aL: -26, eL: -112, aR: 26, eR: 112, head: -4 });
  // ---------- B0: the office of Hudson Investigations (frame 0: head down beside the door with his name on it; later the founding; the payoff; the loop)
  const Y0 = Y(0), FL0 = Y0 + 820;
  const of = O.office(ink, 540, FL0, { wallH: 1900, doorH: 1500, doorX: -290, winX: 420 });
  const hd = hero("hudson", 770, FL0, 2.1, -1); hd.turn(0, -0.45, 0).face(0, "tired").key(0, DOWN, 0).sword(0, true, false).key(S("e2") + 0.25, STAND, 0.3).face(S("e2") + 0.25, "determined").key(S("e5"), ARMS, 0.01).sword(S("e5"), false, false)
    .key(S("e7"), DOWN, 0.01).sword(S("e7"), true, false).face(S("e7"), "tired").key(W("e7", 3), STAND, 0.3).face(W("e7", 3), "determined").key(tR - 0.6, DOWN, 0.3).face(tR - 0.6, "tired");
  const fg = N.win(S("e5") - 0.1, S("e6")); const rb0 = heroIn(fg, "rigby", 500, FL0, 1.85, -1); rb0.turn(0, 0.4, 0).face(0, "smile").key(0, STAND, 0).key(W("e5", 2), "wave", 0.3);
  L.pop(fg, "EXPOSED.", 620, Y0 - 760, 150, W("e5", 6), "#6EDC8C", "Anton", "slam", -4); L.pop(fg, "the corruption, brought to justice", 620, Y0 - 670, 44, W("e5", 6) + 0.15, "#DFF5E4", "Patrick Hand", false, -4);
  const hookOn = (t) => t < S("e2") + 0.25 || t >= tR - 0.25, n0 = ink.childNodes.length; N.band(Y0, ["KEEP YOUR", 150], ["HEAD DOWN.", 168], "OVERWATCH", { dy: 100 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  N.plate(800, Y0 - 30, "HUDSON", W("e2", 1) - 0.05, { subFill: "#F4E3A1", size: 64, sub: "omnic detective, New York", until: W("e2", 3) - 0.1 });
  X.ring(of.dx, of.dy + 250, W("e7", 2) - 0.1, { r: 300, col: "#F4E3A1", dur: 0.6 });
  // ---------- B1: the police station: the case file, then the door
  const Y1 = Y(1), FL1 = Y1 + 620;
  O.office(ink, 540, FL1, { wallH: 1560, sign: ["POLICE", "INVESTIGATIONS"], doorX: -330, winX: 520, wall: "#33404A", floor: "#3E3A36" });
  O.desk(ink, 800, FL1, 460);
  el("path", { d: `M${760},${FL1 - 250} Q${740},${FL1 - 470} ${830},${FL1 - 520} Q${800},${FL1 - 640} ${880},${FL1 - 650} Q${960},${FL1 - 640} ${930},${FL1 - 520} Q${1020},${FL1 - 470} ${1000},${FL1 - 250} Z`, fill: "#10151A" }, ink); // the chief, a shape behind the desk
  const cop = hero("hudsonJob", 330, FL1, 1.6, W("e2", 3) - 0.3); cop.turn(0, 0.5, 0).face(0, "determined").key(0, STAND, 0).key(W("e2", 7), POINT, 0.25).key(S("e3") + 0.1, SLUMP, 0.3).face(S("e3") + 0.1, "sad");
  const file = N.win(W("e2", 7), S("e3") - 0.05); O.card(file, 890, Y1 - 190, 250, 170, "#D9C28A"); L.pop(file, "CASE FILE", 890, Y1 - 200, 40, W("e2", 7), INKC, "Anton", "paper"); L.pop(file, "CORRUPTION", 890, Y1 - 145, 44, W("e2", 11), RED, "Anton", "slap", -8);
  L.pop(ink, "POLICE INVESTIGATOR", 520, Y1 - 700, 70, W("e2", 5), "#E6EEF6", "Anton", "pop", -2);
  const fw = N.win(S("e3"), S("e4")); L.pop(fw, "FIRED.", 430, Y1 - 500, 200, S("e3") + 0.2, "#FF4A3A", "Anton", "slam", -6);
  const badge = el("path", { d: "M0,-34 L26,-22 L22,14 L0,34 L-22,14 L-26,-22 Z", fill: "#C9A24E", stroke: INKC, "stroke-width": 5, display: "none" }, ink);
  N.ups.push((t) => { const u = clamp((t - S("e3") - 0.1) / 0.5, 0, 1); badge.setAttribute("display", t >= S("e3") + 0.1 && t < S("e4") ? "inline" : "none"); badge.setAttribute("transform", `translate(${470 + 90 * u},${FL1 - 620 + 590 * u * u}) rotate(${(u * 200).toFixed(0)}) scale(1.5)`); });
  // ---------- B2: Midtown in the rain: Rigby
  const Y2 = Y(2), FL2 = Y2 + 620;
  O.city(ink, -400, 1500, Y2 - 1000, FL2, { seed: 17 });
  const wan = hero("hudsonJob", 120, FL2, 1.5, S("e4") - 0.2); wan.turn(0, 0.5, 0).face(0, "sad").key(0, SLUMP, 0).move(S("e4"), 400, 1.5, { run: "walk" }).key(W("e4", 4), STAND, 0.3).face(W("e4", 4), "wow").face(W("e4", 11), "neutral");
  const rb = hero("rigby", 800, FL2, 1.35, S("e4") - 0.2); rb.turn(0, -0.5, 0).face(0, "smile").key(0, STAND, 0).key(W("e4", 4), "wave", 0.3).key(W("e4", 9), POINT, 0.3);
  N.plate(760, Y2 - 420, "RIGBY", W("e4", 5) - 0.05, { subFill: "#F4E3A1", size: 60, sub: "fellow omnic", until: W("e4", 8) });
  L.pop(ink, "he'd watched Hudson help ordinary people", 540, Y2 - 640, 46, W("e4", 9), "#E6EEF6", "Patrick Hand", false, -2);
  O.rain(ink, -400, 1500, Y2 - 1000, FL2 + 400, { op: 0.4 });
  // ---------- B3: regret over time
  const Y3 = Y(3), FL3 = Y3 + 150; N.floor(Y3 - 150);
  L.pop(ink, "Gilovich & Medvec, 1995 · Psychological Review · a review of regret research", 540, Y3 - 900, 30, S("e6") + 0.1, L.GREY, "Patrick Hand", false);
  L.pop(ink, "WHAT DO PEOPLE REGRET?", 540, Y3 - 800, 64, S("e6") + 0.15, INKC, "Anton", false, -2);
  const col = (x, t0, fill, title, sub, c, h0, h1, tg) => { const g = N.win(t0, 1e9); O.card(g, x, Y3 - 400, 440, 560, fill); L.pop(g, title, x, Y3 - 590, 74, t0, c, "Anton", "pop"); L.pop(g, sub, x, Y3 - 520, 44, t0 + 0.1, INKC, "Caveat", false);
    const bar = el("rect", { x: x - 60, width: 120, rx: 10, fill: c, stroke: INKC, "stroke-width": 5 }, g); N.ups.push((t) => { const hh = h0 + (h1 - h0) * ease(clamp((t - tg) / 0.8, 0, 1)); bar.setAttribute("y", Y3 - 180 - hh); bar.setAttribute("height", hh); });
    L.pop(g, "the sting", x, Y3 - 140, 38, t0 + 0.2, L.GREY, "Patrick Hand", false); return g; };
  col(290, W("e6", 3) - 0.05, "#F1E6E4", "ACTING", "stings now…", RED, 300, 80, W("e6", 5) + 0.1); col(790, W("e6", 6) - 0.05, "#E4ECF3", "NOT ACTING", "…stings longer", "#3E6FA8", 80, 300, W("e6", 7) + 0.1);
  const nia = mk(ink, "nia", 300, FL3, 0.5, S("e6") + 0.2); nia.face(0, "smile"); const kai = mk(ink, "kai", 800, FL3, 0.5, S("e6") + 0.2); kai.face(0, "neutral").face(W("e6", 8), "sad");
  // ---------- camera
  const shots = [[0, 540, Y0 + 100, 1.0], [0.02, 540, Y0 + 80, 1.05], [S("e2") - 0.1, 720, Y0 - 250, 1.15, -1], [W("e2", 3) - 0.1, 520, Y1 - 150, 1.05, 1, 1], [W("e2", 7) - 0.1, 600, Y1 - 160, 1.2, -1],
    [S("e3") - 0.05, 460, Y1 - 120, 1.15, 2, 1], [S("e4") - 0.1, 420, Y2 - 150, 1.1, 0, 1], [W("e4", 3) - 0.1, 700, Y2 - 180, 1.25, -1], [W("e4", 8) - 0.1, 560, Y2 - 170, 1.1, 1],
    [S("e5") - 0.1, 540, Y0 - 150, 1.0, 0, 1], [W("e5", 5) - 0.1, 580, Y0 - 420, 1.15, -1], [S("e6") - 0.1, 540, Y3 - 330, 1.0, 0, 1], [W("e6", 6) - 0.1, 540, Y3 - 330, 1.06, 1],
    [S("e7") - 0.1, 300, Y0 - 400, 1.7, 0, 1], [W("e7", 3) - 0.1, 700, Y0 - 300, 1.2, -1], [tR - 0.7, 540, Y0 + 100, 1.0]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "thud", at: 0.0, gain: -10 }, { type: "slam", at: S("e3") + 0.2, gain: -6 }, { type: "thud", at: S("e3") + 0.62, gain: -8 }, { type: "chime", at: W("e4", 5), gain: -9 }, { type: "chime", at: W("e7", 2) - 0.1, gain: -8 }, { type: "heart", at: W("e7", 4), gain: -9 }],
    punches: [{ t: S("e3") + 0.2, z: 1.1 }, { t: W("e5", 6), z: 1.08 }, { t: W("e7", 2), z: 1.06 }], shakes: [{ t: S("e3") + 0.2, a: 12 }], extra: (t) => { N.tick(t); X.tick(t); } });
})();
