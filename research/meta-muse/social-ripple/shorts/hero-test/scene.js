/* Hero-rig motion test (no narration): AoT action beats with anime timing, effects and synthesised foley. */
(function () {
  const K = SHORT({ capStyle: "big" }); const { I, Y, el, INKC, RED, clamp } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), ink = K.ink;
  const hero = (...a) => { const h = H.make(ink, ...a); N.cast.push(h); return h; };
  const ground = (y) => el("path", { d: `M-400,${y} H1500`, stroke: "#8A847A", "stroke-width": 6 }, ink);
  const roofs = (y) => { for (let i = 0; i < 7; i++) { const x = -120 + i * 200, h = 160 + ((i * 53) % 90); el("path", { d: `M${x},${y} v${-h} l90,-70 l90,70 v${h} Z`, fill: "#E9DCC4", stroke: "#8A847A", "stroke-width": 5 }, ink); el("path", { d: `M${x - 6},${y - h} l96,-76 l96,76`, fill: "none", stroke: "#B5523A", "stroke-width": 12, "stroke-linejoin": "round" }, ink); } };
  // ---------- A: Levi draws his blades (0–2.0)
  const yA = Y(0) + 560; ground(yA);
  const lv = hero("levi", 540, yA, 1.65, -1); lv.key(0, "armsCross", 0).face(0, "cold").turn(0, -0.4, 0).blades(0.55, true).key(0.55, "reverse", 0.14).turn(0.55, -0.55, 0.12);
  X.radial(0.55, 1.5, { cx: 540, cy: 760, r0: 380 }); N.plate(540, Y(0) - 640, "LEVI", 0.75, { size: 70 });
  // ---------- B: Eren's ODM swing over the rooftops (2.0–4.4)
  const yB = Y(1) + 700; roofs(yB);
  const er = hero("eren", -260, Y(1) + 520, 1.25, 1.95); er.key(0, "fly", 0).blades(0, true).face(0, "determined").turn(0, 0.75, 0).move(2.0, 1380, 1.45, { y: Y(1) + 140, run: null, ease: "out" }).face(2.7, "shout");
  const hipE = (t) => er.hip(t);
  X.wire(hipE, 1350, Y(1) - 620, 2.0, 3.25, { w: 6 }); X.wire((t) => { const [x, y] = hipE(t); return [x + 10, y + 8]; }, 1480, Y(1) - 480, 2.05, 3.25, { w: 6 });
  X.streaks(2.05, 3.4, { ang: -14, n: 54, op: 0.55 }); X.afterimage(er, 2.2, 3.2, { n: 3, gap: 0.05 });
  // ---------- C: Mikasa's slash (4.4–6.6)
  const yC = Y(2) + 560; ground(yC);
  const mk2 = hero("mikasa", 470, yC, 1.55, 4.3); mk2.key(0, "ready", 0).blades(0, true).face(0, "determined").turn(0, 0.55, 0).key(4.85, "windup", 0.2).key(5.12, "slash", 0.07).key(5.9, "cross", 0.25).turn(5.9, 0.15, 0.2).face(5.9, "neutral");
  X.slash(560, Y(2) - 120, 360, -170, 25, 5.12, { dur: 0.36, w: 64 }); X.impact(5.18, { dur: 0.1 }); X.radial(5.18, 5.85, { cx: 540, cy: 860, r0: 420 }); N.plate(540, Y(2) - 700, "MIKASA", 6.0, { size: 64 });
  // ---------- D: Levi's spinning attack and landing (6.6–8.8)
  const yD = Y(3) + 600; ground(yD);
  const lv2 = hero("levi", 150, Y(3) - 260, 1.45, 6.5); lv2.key(0, Object.assign({}, H.POSES.fly, { root: 40, bL: 170, bR: 170 }), 0).blades(0, true).face(0, "cold").turn(0, 0.7, 0)
    .move(6.6, 760, 0.62, { y: yD, run: null }).key(6.6, { root: 720, air: 1, lL: -60, kL: 100, lR: -40, kR: 110, aL: -100, aR: -80, eL: -20, eR: -20 }, 0.62).key(7.22, Object.assign({}, H.POSES.land, { root: 720, air: 0 }), 0.08).key(7.7, "reverse", 0.3);
  [[6.62, 300, -240], [6.8, 460, -60], [6.98, 640, 140]].forEach(([t, x, dy], i) => X.slash(x, Y(3) + dy, 230, i * 120, i * 120 + 300, t, { dur: 0.3, w: 48 }));
  X.afterimage(lv2, 6.62, 7.2, { n: 4, gap: 0.035 }); X.dust(760, yD, 7.22, { size: 2.2, n: 12 }); X.impact(7.22, { dur: 0.08 }); X.ring(760, yD, 7.22, { r: 560 }); X.radial(7.7, 8.7, { cx: 560, cy: 820, r0: 420 });
  // ---------- E: Eren's shout, close (8.8–10)
  const yE = Y(4) + 1100; const er2 = hero("eren", 540, yE, 2.6, 8.7); er2.key(0, "shout", 0).face(0, "determined").face(8.95, "shout").turn(0, 0.2, 0).hands(0, "fist", "fist");
  X.radial(8.95, 10, { cx: 540, cy: 700, r0: 360, col: "#B5302A" }); X.impact(8.95, { dur: 0.09, red: true });
  const fol = []; for (let t = 2.0; t < 3.5; t += 0.12) { const [hx, hy] = er.hip(t + 0.08); fol.push([t, clamp(hx, 300, 1280), hy - 40, 1.0 + (t - 2) * 0.12, t > 3 ? -1 : 0]); }
  const shots = [[0, 540, Y(0) - 260, 1.75], [0.02, 540, Y(0) - 280, 1.8], [0.55, 540, Y(0) - 120, 1.15], [1.3, 540, Y(0) - 160, 1.22, -1],
    [1.9, 300, Y(1) + 60, 1.0], ...fol, [3.5, 1060, Y(1) - 260, 1.3],
    [4.35, 520, Y(2) - 60, 1.2], [4.85, 560, Y(2) - 160, 1.35, 1], [5.12, 560, Y(2) - 120, 1.05, -2], [5.9, 540, Y(2) - 200, 1.2], [6.2, 540, Y(2) - 240, 1.28],
    [6.55, 420, Y(3) - 60, 0.95], [7.22, 700, Y(3) + 140, 1.15, 2], [7.7, 680, Y(3) + 40, 1.25, -1],
    [8.7, 540, Y(4) - 360, 1.3], [8.95, 540, Y(4) - 380, 1.6, 2], [9.5, 540, Y(4) - 380, 1.7]];
  K.run({ shots, glide: 0.22, drift: 0.03, musicDb: -26, punches: [{ t: 0.55, z: 1.1 }, { t: 5.15, z: 1.14 }, { t: 7.22, z: 1.12 }, { t: 8.95, z: 1.12 }],
    shakes: [{ t: 3.45, a: 16 }, { t: 5.18, a: 22 }, { t: 7.22, a: 26 }, { t: 8.95, a: 22 }],
    events: [{ type: "shing", at: 0.55 }, { type: "riser", at: 1.95 }, { type: "zip", at: 2.0 }, { type: "zip", at: 2.06, pan: 0.3 }, { type: "dash", at: 2.1, dur: 1.1 }, { type: "hit", at: 3.42 },
      { type: "dash", at: 4.85, dur: 0.3 }, { type: "slash", at: 5.1 }, { type: "hit", at: 5.18 }, { type: "shing", at: 5.9 },
      { type: "slash", at: 6.62 }, { type: "slash", at: 6.8, pan: 0.2 }, { type: "slash", at: 6.98, pan: -0.2 }, { type: "land", at: 7.22 }, { type: "hit", at: 7.22 }, { type: "shing", at: 7.7, gain: -3 },
      { type: "burst", at: 8.95 }, { type: "voice", at: 8.97, file: "assets/vo/c_eren.wav", gain: 1 }, { type: "powerup", at: 8.2, dur: 0.75 }],
    extra: (t) => { N.tick(t); X.tick(t); } });
})();
