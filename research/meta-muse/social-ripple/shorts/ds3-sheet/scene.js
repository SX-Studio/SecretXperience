(function () {
  const K = SHORT({ keys: {}, noCap: ["c1", "c2", "c3", "g2", "c4", "t1", "c5", "c6", "c7"], capStyle: "big", capY: 1560 });
  const { S, E, W, T, I, Y, el } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), ink = K.ink;
  const hero = (...a) => { const h = H.make(ink, ...a); N.cast.push(h); return h; };
  const Y0 = Y(0);
  el("rect", { x: -400, y: Y0 - 1400, width: 1900, height: 2600, fill: "#3A4254" }, ink);
  el("rect", { x: -400, y: Y0 + 100, width: 1900, height: 20, fill: "#1A1F2A" }, ink); el("rect", { x: -400, y: Y0 + 860, width: 1900, height: 20, fill: "#1A1F2A" }, ink);
  const a = hero("zenitsu", 170, Y0 + 100, 1.0, -1); a.turn(0, 0, 0).face(0, "sad").key(0, "stand", 0).sword(0, false, false);
  const b = hero("zenitsu", 450, Y0 + 100, 1.0, -1); b.turn(0, 0.5, 0).face(0, "closed").key(0, "drawn", 0).sword(0, true, true);
  const c = hero("kanao", 720, Y0 + 100, 1.0, -1); c.turn(0, 0, 0).face(0, "smile").key(0, "stand", 0).sword(0, false, false);
  const c2 = hero("kanao", 950, Y0 + 100, 1.0, -1); c2.turn(0, -0.5, 0).face(0, "neutral").key(0, "think", 0).sword(0, false, false);
  const d = hero("sabito", 170, Y0 + 860, 1.0, -1); d.turn(0, 0, 0).face(0, "determined").key(0, "stand", 0).sword(0, false, false);
  const d2 = hero("sabito", 430, Y0 + 860, 1.0, -1); d2.turn(0, 0.5, 0).face(0, "shout").key(0, "point", 0).sword(0, false, false);
  const e = hero("giyu", 690, Y0 + 860, 1.0, -1); e.turn(0, 0, 0).face(0, "cold").key(0, "stand", 0).sword(0, false, false);
  const f = hero("jigoro", 930, Y0 + 860, 1.0, -1); f.turn(0, -0.3, 0).face(0, "gruff").key(0, "armsCross", 0);
  K.run({ shots: [[0, 540, Y0 - 100, 1.0], [0.02, 540, Y0 - 100, 1.0]], drift: 0, glide: 0.45, loop: false, cutSound: false, events: [], punches: [], shakes: [], extra: (t) => { N.tick(t); X.tick(t); } });
})();
