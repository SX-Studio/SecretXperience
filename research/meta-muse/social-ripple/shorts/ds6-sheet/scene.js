(function () {
  const K = SHORT({ keys: {}, noCap: ["c1", "c2", "c3", "g2", "c4", "t1", "c5", "c6", "c7"], capStyle: "big", capY: 1560 });
  const { S, E, W, T, I, Y, el } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), ink = K.ink;
  const hero = (...a) => { const h = H.make(ink, ...a); N.cast.push(h); return h; };
  const Y0 = Y(0);
  el("rect", { x: -400, y: Y0 - 1400, width: 1900, height: 2600, fill: "#3A4254" }, ink);
  el("rect", { x: -400, y: Y0 + 100, width: 1900, height: 20, fill: "#1A1F2A" }, ink); el("rect", { x: -400, y: Y0 + 860, width: 1900, height: 20, fill: "#1A1F2A" }, ink);
  const P = [["gyomei", 170, 100, 0.3, "sad", "pray"], ["gyomeiYoung", 450, 100, -0.3, "sad", "stand"], ["sayo", 640, 100, -0.3, "wow", "stand"], ["uzui", 880, 100, -0.3, "shout", "kamae"],
    ["shinjuro", 150, 860, 0.5, "cold", "armsCross"], ["ruka", 400, 860, 0.3, "smile", "stand"], ["kyojuroKid", 600, 860, -0.3, "smile", "stand"], ["rengoku", 860, 860, -0.3, "smile", "stand"]];
  P.forEach(([d, x, y, tv, f, k]) => { const h = hero(d, x, Y0 + y, 0.82, -1); h.turn(0, tv, 0).face(0, f).key(0, k, 0).sword(0, d === "uzui", d === "uzui"); });
  K.run({ shots: [[0, 540, Y0 - 100, 1.0], [0.02, 540, Y0 - 100, 1.0]], drift: 0, glide: 0.45, loop: false, cutSound: false, events: [], punches: [], shakes: [], extra: (t) => { N.tick(t); X.tick(t); } });
})();
