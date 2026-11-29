/* Short 19: "You can't save everyone." — Wasuke's "even if it's only one" (Jujutsu Kaisen ep 1) and Nobara dropping her
   hammer for one little boy, then Resonance (ep 3); Curry et al. (2018), J Exp Soc Psych: 27 experiments, kindness gives a modest lift.
   Care: the curse is a dark silhouette that never touches the boy's throat; Resonance bursts into light, no wound. */
(function () {
  const K = SHORT({ keys: { save: 1, everyone: 1, grandpa: 1, smaller: 1, reach: 1, one: 1, literally: 1, hammer: 1, boy: 1, small: 1, counts: 1, kindness: 1, happier: 1, modest: 1, enough: 1 }, noCap: ["n1"], capStyle: "big", capY: 1560,
    fix: { k3: { 0: "Nobara", 1: "", 14: "boy." }, k4: { 0: "And" }, k5: { 5: "if," } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), { F, mk } = N, ink = K.ink;
  const hero = (...a) => { const h = H.make(ink, ...a); N.cast.push(h); return h; };
  const tR = W("k5", 4), back = (t) => t >= tR - 0.3, D = window.DUR, d2 = W("k3", 6);
  // ---------- B0: the dark storage room — Nobara lets the hammer fall (frame 0)
  const Y0 = Y(0), FL0 = Y0 + 80;
  el("rect", { x: -300, y: Y0 - 1100, width: 1700, height: 1500, fill: "#3A403C" }, ink); el("rect", { x: -300, y: FL0, width: 1700, height: 1100, fill: "#2E3532" }, ink);
  el("path", { d: `M120,${FL0 + 40} l60,30 l-20,40 M700,${FL0 + 30} l-40,50 l30,30`, fill: "none", stroke: "#1A1E1C", "stroke-width": 4 }, ink);
  [[30, 220, 160], [190, 170, 120], [930, 200, 150]].forEach(([bx, bw, bh]) => { el("rect", { x: bx, y: FL0 - bh, width: bw, height: bh, fill: "#5A4A34", stroke: "#1A1610", "stroke-width": 5 }, ink); el("path", { d: `M${bx},${FL0 - bh + 30} h${bw}`, stroke: "#3E3222", "stroke-width": 4 }, ink); });
  // the curse: a looming silhouette behind the boy (never touching him)
  const cg = el("g", {}, ink); el("path", { d: `M40,${FL0} Q-10,${FL0 - 520} 150,${FL0 - 640} Q260,${FL0 - 700} 330,${FL0 - 600} Q400,${FL0 - 480} 380,${FL0} Z`, fill: "#141618", stroke: "#000", "stroke-width": 5 }, cg);
  [[190, -560], [260, -540]].forEach(([ex, ey]) => el("ellipse", { cx: ex, cy: FL0 + ey, rx: 14, ry: 8, fill: "#C8E05A" }, cg));
  N.ups.push((t) => { const hit = t >= S("n1") + 0.75 && !back(t), u = clamp((t - S("n1") - 0.75) / 0.5, 0, 1); cg.setAttribute("opacity", hit ? (1 - u).toFixed(2) : 1); cg.setAttribute("transform", hit ? `translate(${(Math.sin(t * 80) * 10 * (1 - u)).toFixed(1)},0)` : ""); });
  const boy = hero("boy", 250, FL0, 1.25, -1); boy.face(0, "wow").turn(0, 0.4, 0).key(0, { aR: -70, eR: -20, aL: 10 }, 0).hands(0, "open", "open").key(0.4, { aR: -80, eR: -10 }, 0.4)
    .face(S("k4") - 0.2, "smile").key(S("k4") - 0.2, { aR: -20, eR: -20 }, 0.3).face(tR - 0.3, "wow").key(tR - 0.3, { aR: -70, eR: -20, aL: 10 }, 0.01);
  const nb = hero("nobara", 760, FL0, 1.45, -1); nb.face(0, "determined").turn(0, -0.45, 0).key(0, { aL: 30, eL: -10, aR: 14, eR: -10 }, 0).hands(0, "open", "open").face(1.0, "strain")
    .hands(S("k3") - 0.1, "hammer", "open").key(S("k3") + 0.2, { aL: 30, eL: -10 }, 0.2).hands(d2, "open", "open").face(d2, "strain").face(S("n1") - 0.3, "shout").hands(S("n1") - 0.6, "hammer", "open").key(S("n1") - 0.6, { aL: 150, eL: 10 }, 0.25).key(S("n1") - 0.05, { aL: 40, eL: -40 }, 0.07)
    .face(S("k4") + 0.4, "smirk").key(S("k4") + 0.4, { aL: 30, eL: -10, aR: -14, eR: -10 }, 0.3).hands(S("k4") + 0.4, "hammer", "relax").hands(tR - 0.3, "hammer", "open").face(tR - 0.3, "determined").key(tR - 0.3, { aL: 30, eL: -10, aR: 14, eR: -10 }, 0.01);
  // the hammer: dropped at frame 0 (and again on "drops her hammer"); lies on the floor between; back in her hand before the loop
  const hpA = nb.handAt(0.01, 0, ink), hpB = nb.handAt(d2 + 0.01, 0, ink), ham = el("g", {}, ink);
  el("path", { d: "M-4,-34 L4,-34 L5,40 L-5,40 Z", fill: "#2A2A30", stroke: INKC, "stroke-width": 3 }, ham); el("path", { d: "M-22,-52 L22,-52 L24,-30 L-24,-30 Z", fill: "#D8D8E0", stroke: INKC, "stroke-width": 4 }, ham); el("path", { d: "M14,-44 l-4,-4 a3,3 0 0,1 4,4 a3,3 0 0,1 4,-4 z", fill: "#E04070" }, ham);
  const nails = [...Array(4)].map(() => el("path", { d: "M0,-24 L0,20 M-6,-24 L6,-24", stroke: "#B8BEC6", "stroke-width": 4, "stroke-linecap": "round" }, ink));
  const fall = (hp, u) => [hp[0] + 14 * u, hp[1] + 40 + (FL0 - 40 - hp[1] - 40) * u * u, u >= 1 ? 90 : 20 + 140 * u * u];
  N.ups.push((t) => { let st = null; if (t < 1.25) st = fall(hpA, t / 1.25); else if (t < S("k3") - 0.1) st = fall(hpA, 1); else if (t >= d2 && t < S("n1") - 0.6) st = fall(hpB, clamp((t - d2) / 1.0, 0, 1)); else if (t >= S("k4") + 0.4 && t < tR - 0.3) st = null;
    ham.setAttribute("display", st ? "inline" : "none"); if (st) ham.setAttribute("transform", `translate(${st[0].toFixed(1)},${st[1].toFixed(1)}) rotate(${st[2].toFixed(1)})`);
    nails.forEach((n2, i) => { const ui = clamp((t - 0.05 * i) / 1.1, 0, 1), on = t < S("k3") - 0.1; n2.setAttribute("display", on ? "inline" : "none"); if (on) n2.setAttribute("transform", `translate(${(hpA[0] + 40 + i * 22 + 30 * ui).toFixed(1)},${(hpA[1] + 20 + (FL0 - 12 - hpA[1] - 20) * ui * ui).toFixed(1)}) rotate(${(i * 50 + 200 * ui).toFixed(0)})`); }); });
  N.plate(760, Y0 - 1000, "NOBARA KUGISAKI", W("k3", 0) + 0.1, { size: 50, until: S("n1") - 0.4 });
  const hookOn = (t) => t < S("k2") + 0.25 || t >= tR - 0.25, n0 = ink.childNodes.length; N.band(Y0, ["YOU CAN'T", 168], ["SAVE EVERYONE.", 140], "JUJUTSU KAISEN", { dy: 10 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: Wasuke's smaller order (ep 1, a memory)
  const Y1 = Y(1), FL1 = Y1 + 140; el("rect", { x: -300, y: Y1 - 900, width: 1700, height: 1300, fill: "#E8D8B4", opacity: 0.45 }, ink);
  el("rect", { x: 40, y: FL1 - 520, width: 140, height: 230, rx: 40, fill: "#FBFAF6", stroke: INKC, "stroke-width": 5, transform: `rotate(-14 110 ${FL1 - 400})` }, ink);
  const wa = hero("wasuke", 250, FL1 - 270 + 300 * 1.35 * 0.9, 1.35, S("k2") - 0.3); wa.key(0, { air: 1, root: -16, torso: -4, lL: -86, kL: 84, lR: -84, kR: 80, aL: 10, eL: -12, aR: -6, eR: 10 }, 0).face(0, "gruff").turn(0, 0.35, 0).key(W("k2", 13), { head: -6 }, 0.3).face(W("k2", 18), "closed");
  el("path", { d: `M140,${FL1 - 330} Q380,${FL1 - 380} 640,${FL1 - 320} L640,${FL1 - 80} L130,${FL1 - 80} Z`, fill: "#D0C0A8", stroke: INKC, "stroke-width": 5 }, ink);
  N.plate(330, Y1 - 640, "WASUKE ITADORI", S("k2") + 0.2, { size: 46, sub: "Yuji's grandpa", until: W("k2", 6) });
  const ring = el("circle", { cx: 760, cy: FL1 - 400, r: 0, fill: "#F2C230", opacity: 0.25, stroke: "#C9A020", "stroke-width": 6, "stroke-dasharray": "18 12" }, ink);
  N.ups.push((t) => ring.setAttribute("r", (230 * ease(clamp((t - W("k2", 13)) / 0.5, 0, 1))).toFixed(1)));
  L.pop(ink, "within reach", 760, FL1 - 680, 56, W("k2", 16), INKC, "Caveat", false);
  [[700, -330], [800, -300], [760, -470]].forEach(([px, py], i) => { const g = el("g", { opacity: 0 }, ink); el("circle", { cx: px, cy: FL1 + py - 70, r: 22, fill: i === 2 ? "#F2C230" : "#B8B0A2", stroke: INKC, "stroke-width": 4 }, g); el("path", { d: `M${px - 26},${FL1 + py + 10} q26,-70 52,0 z`, fill: i === 2 ? "#F2C230" : "#B8B0A2", stroke: INKC, "stroke-width": 4 }, g); I.fill(ink, g, W("k2", 14) + i * 0.08, 0.15); });
  L.pop(ink, "EVEN IF IT'S ONLY ONE.", 540, Y1 - 820, 84, W("k2", 18), RED, "Anton", "pop", -2);
  // ---------- B2: Nobara takes it literally — Resonance
  const Y2 = Y(2); el("rect", { x: -300, y: Y2 - 1100, width: 1700, height: 1900, fill: "#3A403C" }, ink);
  N.plate(540, Y2 - 760, "NOBARA KUGISAKI", W("k3", 0) + 0.1, { size: 54, until: E("n1") + 0.3 });
  const doll = el("g", { opacity: 0 }, ink); el("path", { d: `M540,${Y2 - 360} v300 M440,${Y2 - 260} h200 M540,${Y2 - 60} l-70,120 M540,${Y2 - 60} l70,120`, stroke: "#C9A45A", "stroke-width": 26, "stroke-linecap": "round", fill: "none" }, doll); el("circle", { cx: 540, cy: Y2 - 400, r: 48, fill: "#C9A45A", stroke: INKC, "stroke-width": 4 }, doll);
  for (let i = 0; i < 7; i++) el("path", { d: `M${520 + i * 6},${Y2 - 350} l-6,30`, stroke: "#8A6A30", "stroke-width": 3 }, doll);
  I.fill(ink, doll, W("k3", 5), 0.25, { sound: false });
  const nail = el("path", { d: `M540,${Y2 - 520} v120 M524,${Y2 - 520} h32`, stroke: "#B8BEC6", "stroke-width": 8, "stroke-linecap": "round" }, ink);
  const bigHam = el("g", {}, ink); el("path", { d: "M-8,0 L8,0 L10,200 L-10,200 Z", fill: "#2A2A30", stroke: INKC, "stroke-width": 4 }, bigHam); el("path", { d: "M-60,-46 L60,-46 L64,4 L-64,4 Z", fill: "#D8D8E0", stroke: INKC, "stroke-width": 5 }, bigHam); el("path", { d: "M30,-26 l-8,-8 a6,6 0 0,1 8,8 a6,6 0 0,1 8,-8 z", fill: "#E04070" }, bigHam);
  const tHit = E("n1") + 0.03;
  N.ups.push((t) => { const on = t >= S("n1") - 0.3 && t < S("k4") + 0.6; nail.setAttribute("opacity", on || (t >= W("k3", 5) && t < S("k4") + 0.6) ? 1 : 0); bigHam.setAttribute("opacity", on ? 1 : 0);
    const u = clamp((t - (tHit - 0.18)) / 0.18, 0, 1), a = -80 + 80 * ease(u); bigHam.setAttribute("transform", `translate(${700 - 40 * u},${Y2 - 560}) rotate(${a.toFixed(1)} 0 200) translate(0,-150)`);
    nail.setAttribute("transform", `translate(0,${t >= tHit ? 40 : 0})`); });
  X.impact(tHit, { dur: 0.09, red: true }); X.radial(tHit, S("k4") + 0.5, { cx: 540, cy: 760, r0: 300, col: "#B0102A", op: 0.7 }); X.ring(540, Y2 - 200, tHit, { r: 600, col: "#FFFFFF" });
  L.pop(N.win(tHit - 0.02, S("k4") + 0.6), "RESONANCE!", 540, Y2 + 180, 130, tHit - 0.02, "#FFFDF6", "Anton", false, -4);
  // ---------- B3: kindness, a modest lift
  const Y3 = Y(3), FL3 = Y3 + 300; N.floor(Y3);
  L.pop(ink, "Curry et al., 2018 · 27 experiments, 4,045 people", 540, Y3 - 820, 38, W("k4", 3), L.GREY, "Patrick Hand", false);
  const grid = N.win(0, W("k4", 19)); for (let i = 0; i < 27; i++) { const gx = 150 + (i % 9) * 98, gy = Y3 - 720 + Math.floor(i / 9) * 92; I.fill(grid, el("rect", { x: gx, y: gy, width: 74, height: 64, rx: 8, fill: "#FFFDF6", stroke: INKC, "stroke-width": 3, opacity: 0 }), W("k4", 3) + i * 0.02, 0.1, { sound: i % 9 ? false : "pop" }); }
  const mo = mk(ink, "mo", 220, FL3, 0.72, W("k4", 9) - 0.2); mo.face(0, "smile").key(W("k4", 9), "point", 0.3);
  const nia = mk(ink, "nia", 470, FL3, 0.72, W("k4", 9) - 0.1); nia.face(0, "grin").key(W("k4", 13), "wave", 0.3);
  const kai = mk(ink, "kai", 730, FL3, 0.72, W("k4", 9)); kai.face(0, "smile").key(W("k4", 9), { aR: -70, eR: -40 }, 0.3);
  const rue = mk(ink, "rue", 920, FL3, 0.72, W("k4", 9)); rue.face(0, "grin").key(W("k4", 13), "cheer", 0.3);
  L.heart && L.heart(ink, 600, FL3 - 470, 40, W("k4", 12));
  N.ups.push(L.bars(ink, [{ x: 420, y: FL3 - 380, len: 120, thick: 110, fill: "#B8B0A2", at: W("k4", 15) }, { x: 560, y: FL3 - 380, len: 165, thick: 110, fill: "#7FB069", at: W("k4", 16) }]));
  L.pop(ink, "a little happier", 540, FL3 - 330, 44, W("k4", 16), L.GREEN, "Caveat", false);
  L.pop(ink, "A MODEST LIFT.", 540, Y3 - 600, 104, W("k4", 20), INKC, "Anton", "pop", -2);
  const mg = N.win(W("k4", 22), tR - 0.3); L.pop(mg, "NOT MAGIC", 540, Y3 - 470, 84, W("k4", 22), L.GREY, "Anton", false, 2); I.path(mg, `M330,${Y3 - 500} L760,${Y3 - 460}`, W("k4", 23), 0.2, { w: 10, color: RED });
  // ---------- camera
  const shots = [[0, 540, Y0 - 150, 1.0], [0.02, 540, Y0 - 170, 1.08], [S("k2") - 0.15, 380, Y1 - 300, 1.2, -1], [W("k2", 6) - 0.1, 400, Y1 - 360, 1.3, 1], [W("k2", 13) - 0.1, 700, Y1 - 380, 1.15, -1], [W("k2", 18) - 0.1, 600, Y1 - 560, 1.05, 1],
    [S("k3") - 0.1, 700, Y0 - 420, 1.3, 1], [W("k3", 5) - 0.1, 620, Y0 - 330, 1.12, -1], [W("k3", 12) - 0.1, 360, Y0 - 420, 1.3, 1],
    [S("n1") - 0.35, 560, Y2 - 300, 1.1], [tHit, 540, Y2 - 260, 1.3, 2], [S("k4") + 0.1, 640, Y0 - 360, 1.15, -1],
    [W("k4", 3) - 0.1, 540, Y3 - 500, 1.0], [W("k4", 9) - 0.15, 560, Y3 - 140, 1.0, 1], [W("k4", 15) - 0.1, 540, Y3 - 300, 1.15, -1], [W("k4", 20) - 0.1, 540, Y3 - 380, 1.1, 1], [S("k5"), 520, Y0 - 300, 1.15], [tR, 540, Y0 - 150, 1.0]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "creak", at: 0.0, gain: -4 }, { type: "clang", at: E("k1") + 0.02 }, { type: "tink", at: S("n1") - 0.08 }, { type: "heart", at: tHit }, { type: "riser", at: S("n1") - 0.2 }, { type: "chime", at: W("k4", 17) }],
    punches: [{ t: W("k2", 18), z: 1.08 }, { t: tHit, z: 1.14 }, { t: W("k4", 20), z: 1.08 }], shakes: [{ t: tHit, a: 20 }], extra: (t) => { N.tick(t); X.tick(t); } });
})();
