/* Short 22: "They don't deserve your pity." — Mount Natagumo (Demon Slayer eps 20-21): Giyu's Dead Calm, Rui gone (empty robe only),
   Giyu's foot on what is left, "Don't waste your sympathy", Tanjiro over sleeping Nezuko: "Please step off of him", his creed
   (without mercy / never trample). Witvliet, Ludwig & Vander Laan (2001): grudge imagery raised heart rate and blood pressure; empathy kept them lower.
   Care: no beheading (threads fall, a water arc, a white flash, flakes); the foot is on empty cloth. Rule 21: Nezuko under his arm in frame 0 -> "guard your own". */
(function () {
  const K = SHORT({ keys: { pity: 1, giyu: 1, rui: 1, killed: 1, sister: 1, foot: 1, left: 1, shielding: 1, nothing: 1, demon: 1, mercy: 1, trample: 1, beaten: 1, grudge: 1, heart: 1, blood: 1, empathy: 1, lower: 1, guard: 1, own: 1 },
    noCap: ["c1", "g2", "t1"], capStyle: "big", capY: 1560,
    fix: { c2: { 2: "Giyu" }, c6: { 5: "grudge raised" }, c7: { 0: "You", 11: "when…" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), { mk } = N, ink = K.ink;
  const hero = (...a) => { const h = H.make(ink, ...a); N.cast.push(h); return h; };
  const tR = W("c7", 10), D = window.DUR;
  const SKY = ["#071313", "#0F1E1D", "#16302C"], WOOD = { trunk: "#0E2220", far: "#173430", ground: "#12201E" };
  H.designs.tanjiroN = Object.assign({}, H.designs.tanjiro, { box: null });
  const GR = { air: 0, lift: 0 }, LIE = { root: 84, drop: 236, torso: 4, head: -30, lL: -6, kL: 10, lR: 8, kR: 16, aL: -150, eL: -20, aR: -120, eR: -40 };
  const COVER = { root: 80, drop: 196, torso: 6, head: -40, lL: -10, kL: 30, lR: 14, kR: 40, aL: -170, eL: -10, aR: -150, eR: -30 };
  const STOMP = { torso: 2, head: 18, lL: -40, kL: 46, lR: 6, kR: 2, aL: 6, eL: -6, aR: -20, eR: -10 };
  // the sleeping sister and her brother over her (used in B0 and B1)
  const pair = (x, fl, s) => { const nz = hero("nezuko", x + 120 * s, fl + 10, s, -1); nz.turn(0, 0.5, 0).face(0, "closed").key(0, LIE, 0);
    const tj = hero("tanjiroN", x, fl - 20, s, -1); tj.turn(0, 0.5, 0).face(0, "sad").key(0, COVER, 0).sword(0, false, false); return { nz, tj }; };
  // ---------- B0: the clearing after: Giyu's foot on the empty robe, Tanjiro over Nezuko (frame 0, the stomp, the plea, the loop)
  const Y0 = Y(0), FL0 = Y0 + 800;
  DSK.forest(ink, -300, 1380, Y0 - 1300, FL0, Object.assign({ moon: [820, Y0 - 760, 90], n: 8, seed: 21, sky: SKY, web: [[180, Y0 - 620, 170], [930, Y0 - 300, 130]] }, WOOD));
  el("rect", { x: -300, y: FL0 + 300, width: 1700, height: 900, fill: WOOD.ground }, ink);
  const robe = el("g", {}, ink); DSK.robe(robe, 600, FL0 + 40, 0.75, "#F3F4F7", { obi: "#6D2143" });
  [[-60, -14], [40, -20], [110, 4]].forEach(([dx, dy]) => el("path", { d: `M${600 + dx - 14},${FL0 + 40 + dy} l10,-6 l10,6 l-10,6 Z`, fill: "#4A4446" }, robe)); // web pattern hint
  const P0 = pair(150, FL0 + 60, 0.95);
  const gy = hero("giyu", 790, FL0 + 40, 1.75, -1); gy.turn(0, -0.45, 0).face(0, "cold").key(0, STOMP, 0).sword(0, true, false)
    .key(S("c2") + 0.3, "drawn", 0.01).key(W("c3", 2) - 0.2, STOMP, 0.2).key(tR - 0.8, STOMP, 0.01);
  N.plate(560, Y0 - 900, "GIYU TOMIOKA", W("c2", 2) - 0.05, { size: 56, sub: "Water Hashira", until: W("c2", 4) });
  const gw = N.win(S("g2") - 0.05, S("c4")); L.pop(gw, "DON'T WASTE", 540, Y0 - 1010, 112, S("g2"), "#E6EEF6", "Anton", "slap", -3); L.pop(gw, "YOUR SYMPATHY.", 540, Y0 - 890, 112, W("g2", 2), "#E6EEF6", "Anton", false, -3);
  N.plate(300, Y0 + 300, "NEZUKO", W("c4", 3), { size: 48, sub: "his sister", until: S("t1") });
  const pl = N.win(S("t1") - 0.05, S("c5") + 0.3); N.burst(300, FL0 - 60, 80, 600, 22, "#9DC8F0", 0.25); pl.appendChild(ink.lastChild); L.pop(pl, "PLEASE STEP", 470, Y0 + 210, 108, S("t1"), "#FFFDF6", "Anton", "pop", -3); L.pop(pl, "OFF OF HIM.", 470, Y0 + 330, 108, W("t1", 2), RED, "Anton", false, -3);
  L.pop(N.win(W("c5", 12), S("c6")), "NEVER TRAMPLE.", 600, Y0 + 300, 88, W("c5", 13), "#FFFDF6", "Anton", "slap", -3);
  X.ring(220, FL0 - 20, W("c7", 4), { r: 220, col: "#F1A8B0", dur: 0.8 });
  const hookOn = (t) => t < S("c2") + 0.25 || t >= tR - 0.25, n0 = ink.childNodes.length; N.band(Y0, ["THEY DON'T DESERVE", 120], ["YOUR PITY.", 168], "DEMON SLAYER", { dy: 150 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: Dead Calm — Giyu walks through Rui's threads; Rui is gone, the robe drops; the pair inside the fallen cage
  const Y1 = Y(1), FL1 = Y1 + 640, tDC = W("c2", 4) - 0.05, tCut = W("c2", 9) + 0.05;
  DSK.forest(ink, -300, 1380, Y1 - 1300, FL1, Object.assign({ moon: [880, Y1 - 900, 70], n: 8, seed: 5, sky: SKY, web: [[120, Y1 - 700, 150], [1000, Y1 - 820, 160], [560, Y1 - 980, 120]] }, WOOD));
  el("rect", { x: -300, y: FL1 + 300, width: 1700, height: 900, fill: WOOD.ground }, ink);
  const calm = el("ellipse", { cx: 0, cy: FL1 + 20, rx: 300, ry: 60, fill: "#9DC8F0", opacity: 0, stroke: "#E6F2FF", "stroke-width": 6 }, ink);
  const P1 = pair(90, FL1 + 70, 0.85);
  const rui = hero("rui", 880, FL1, 1.25, -1); rui.turn(0, -0.45, 0).face(0, "cold").key(0, "threads", 0).hands(0, "open", "open");
  N.ups.push((t) => rui.root.setAttribute("opacity", (1 - clamp((t - tCut - 0.15) / 0.5, 0, 1)).toFixed(2)));
  const rr = el("g", { opacity: 0 }, ink); DSK.robe(rr, 880, FL1 + 20, 0.6, "#F3F4F7", { obi: "#6D2143" }); I.fill(ink, rr, tCut + 0.4, 0.3, { sound: false });
  DSK.ash(ink, 880, FL1 - 200, 220, tCut + 0.15, tCut + 1.6, { n: 30, col: "#E6E2EE", col2: "#B9A6C2", rise: 360 });
  const gy1 = hero("giyu", 360, FL1, 1.3, -1); gy1.turn(0, 0.45, 0).face(0, "cold").key(0, "drawn", 0).sword(0, true, false).move(tDC, 640, 1.0, { run: "walk" }).key(tCut - 0.1, "sweep", 0.1).key(tCut + 0.4, "drawn", 0.3);
  N.ups.push((t) => { const u = clamp((t - tDC) / 0.25, 0, 1), f = 1 - clamp((t - tCut - 0.4) / 0.4, 0, 1), x = 360 + 280 * ease(clamp((t - tDC) / 1.0, 0, 1)); calm.setAttribute("cx", x.toFixed(1)); calm.setAttribute("opacity", (0.5 * u * f).toFixed(2)); });
  const th = []; for (let i = 0; i < 14; i++) { const a = (-50 + i * 7.5) * Math.PI / 180; th.push([880 - 40, FL1 - 420, 880 - 40 - Math.cos(a) * 760, FL1 - 420 - Math.sin(a) * 520]); }
  X.threads(th, tDC - 0.45, tCut + 1, { cut: tDC + 0.15, col: "#FFD8D8", glow: "#C21E2E", w: 3 });
  const cage = []; for (let i = 0; i < 9; i++) cage.push([-60 + i * 50, FL1 - 520, 40 + i * 30, FL1 + 60]); X.threads(cage, 0.5, D, { cut: W("c2", 11), col: "#FF9AA0", glow: "#9E1222", w: 4 });
  L.pop(N.win(tDC, W("c2", 8)), "凪", 300, Y1 - 560, 200, tDC, "#E6F2FF", "Patrick Hand", false); L.pop(N.win(tDC, W("c2", 8)), "ELEVENTH FORM: DEAD CALM", 540, Y1 - 360, 66, tDC + 0.05, "#E6F2FF", "Anton", false, -2);
  N.plate(860, Y1 - 640, "RUI", W("c2", 8) - 0.05, { size: 60, sub: "Lower Rank Five", until: tCut + 0.2 });
  X.water(700, FL1 - 300, 300, -150, -20, tCut - 0.08, { dur: 0.7, w: 70 }); X.flash(tCut, { dur: 0.25 }); X.impact(tCut + 0.02, { dur: 0.07 });
  // ---------- B2: his rule — "without mercy"
  const Y2 = Y(2), FL2 = Y2 + 460;
  DSK.forest(ink, -300, 1380, Y2 - 1300, FL2, Object.assign({ moon: [540, Y2 - 560, 130], n: 7, seed: 13, sky: SKY }, WOOD)); N.burst(540, FL2 - 420, 160, 900, 24, "#9DC8F0", 0.2);
  const tj2 = hero("tanjiroN", 380, FL2, 1.4, -1); tj2.turn(0, 0.45, 0).face(0, "determined").key(0, "kamae", 0).sword(0, true, true).key(W("c5", 7) - 0.15, "sweepBack", 0.15).key(W("c5", 8), "sweep", 0.1).face(W("c5", 8), "shout");
  X.water(620, FL2 - 380, 380, -140, -10, W("c5", 8) - 0.05, { dur: 0.8, w: 90 });
  L.pop(ink, "ANY DEMON.", 540, Y2 - 760, 120, W("c5", 7), "#FFFDF6", "Anton", "pop", -3); L.pop(ink, "WITHOUT MERCY.", 540, Y2 - 620, 120, W("c5", 9), RED, "Anton", "slap", -3);
  // ---------- B3: the lab — grudge vs empathy
  const Y3 = Y(3), FL3 = Y3 + 420; N.floor(Y3 + 120);
  L.pop(ink, "Witvliet, Ludwig & Vander Laan, 2001 · 71 students · 16 s of imagining", 540, Y3 - 900, 32, S("c6") + 0.1, L.GREY, "Patrick Hand", false);
  L.pop(ink, "PICTURE SOMEONE WHO HURT YOU", 540, Y3 - 800, 56, S("c6") + 0.15, INKC, "Anton", false, -2);
  const mon = (y, lab, col, t0, rise) => { const g = el("g", {}, ink); el("rect", { x: 90, y: y - 150, width: 900, height: 260, rx: 18, fill: "#18222A", stroke: INKC, "stroke-width": 6 }, g);
    const tx = el("text", { x: 120, y: y - 104, "font-family": "Anton", "font-size": 40, fill: col }, g); tx.textContent = lab;
    const ln = el("path", { d: "", fill: "none", stroke: col, "stroke-width": 7, "stroke-linejoin": "round" }, g);
    N.ups.push((t) => { const u = clamp((t - t0) / 3.4, 0, 1), n = Math.floor(u * 60); let d = ""; for (let i = 0; i <= n; i++) { const x = 120 + i * 14, b = y + 60 - rise * (i / 60), beat = i % 8 === 4 ? -70 : i % 8 === 5 ? 30 : 0; d += (i ? " L" : "M") + x + "," + (b + beat * (1 + rise / 200)).toFixed(1); } ln.setAttribute("d", d); });
    I.fill(ink, g, t0 - 0.3, 0.15, { pop: [540, y], sound: false }); return g; };
  mon(Y3 - 520, "REPLAYING THE GRUDGE", "#FF6B5E", W("c6", 3), 110); mon(Y3 - 110, "SEEING THEM AS HUMAN", "#6EDC8C", W("c6", 11) - 0.2, 0);
  L.pop(N.win(W("c6", 6), S("c7")), "↑ HEART RATE  ↑ BLOOD PRESSURE", 540, Y3 - 312, 44, W("c6", 6), "#C0392B", "Anton", "pop");
  L.pop(N.win(W("c6", 12), S("c7")), "KEPT LOWER", 820, Y3 + 70, 56, W("c6", 12), "#2E8B4A", "Anton", "pop", -2);
  const kai = mk(ink, "kai", 300, FL3, 0.62, S("c6") + 0.2); kai.face(0, "gruff");
  const nia = mk(ink, "nia", 760, FL3, 0.62, S("c6") + 0.25); nia.face(0, "smile").key(W("c6", 11), "wave", 0.3);
  // ---------- camera
  const shots = [[0, 540, Y0 + 150, 1.0], [0.02, 540, Y0 + 130, 1.04], [S("c2") - 0.1, 640, Y0 - 330, 1.25, -1], [tDC - 0.5, 420, Y1 - 120, 1.05, 1], [W("c2", 8) - 0.1, 700, Y1 - 120, 1.1, -1],
    [W("c2", 11) - 0.15, 260, Y1 + 300, 1.35, 1], [S("c3") - 0.1, 600, Y0 + 520, 1.4], [S("g2") - 0.1, 580, Y0 - 480, 1.2, -1], [S("c4") - 0.1, 280, Y0 + 520, 1.45, 1], [S("t1") - 0.1, 360, Y0 + 400, 1.2, -1],
    [W("c5", 3) - 0.1, 540, Y2 - 260, 1.02, 0, 1], [W("c5", 10) - 0.15, 600, Y0 + 520, 1.35, 1, 1], [S("c6") - 0.1, 540, Y3 - 380, 1.0, 0, 1], [W("c6", 11) - 0.1, 540, Y3 - 260, 1.12, -1],
    [S("c7") - 0.1, 260, Y0 + 520, 1.5, 0, 1], [W("c7", 7) - 0.1, 600, Y0 + 560, 1.35, -1], [tR - 0.7, 540, Y0 + 150, 1.0]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "thud", at: 0.0, gain: -10 }, { type: "twang", at: tDC - 0.45, gain: -8 }, { type: "drop", at: tDC + 0.1, gain: -4 }, { type: "slash", at: tCut }, { type: "hit", at: tCut + 0.02, gain: -5 },
      { type: "thud", at: W("c3", 2) - 0.05, gain: -3 }, { type: "slam", at: S("g2") - 0.08, gain: -10 }, { type: "chime", at: S("t1") - 0.05, gain: -9 }, { type: "water", at: W("c5", 8) - 0.05, gain: -6 }, { type: "slash", at: W("c5", 8), gain: -6 },
      { type: "heart", at: W("c6", 6), gain: -6 }, { type: "heart", at: W("c6", 7) + 0.1, gain: -8 }, { type: "chime", at: W("c6", 12), gain: -9 }, { type: "heart", at: W("c7", 4), gain: -9 }],
    punches: [{ t: W("c3", 2), z: 1.08 }, { t: S("g2"), z: 1.08 }, { t: tCut, z: 1.1 }, { t: W("c5", 9), z: 1.08 }], shakes: [{ t: tCut, a: 14 }, { t: W("c3", 2), a: 8 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick(t); } });
})();
