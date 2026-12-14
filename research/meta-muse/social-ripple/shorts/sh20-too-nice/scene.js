/* Short 20: "You're too nice." — Urokodaki's silent thought (Demon Slayer ep 2), two years, the Hand Demon at Final Selection,
   Water Surface Slash (ep 4), the held hand and the prayer (ep 5); Axelrod (1980) computer tournament.
   Care: no beheading (an arc of water and a white flash); the demon turns to flakes; the thirteen are thirteen fox masks. */
(function () {
  const K = SHORT({ keys: { nice: 1, kind: 1, teacher: 1, monster: 1, "13": 1, cut: 1, hand: 1, both: 1, prays: 1, human: 1, computer: 1, eight: 1, back: 1, dangerous: 1, squeezes: 1 },
    noCap: ["a1", "u1", "t1"], capStyle: "big", capY: 1560, fix: { a3: { 4: "Final", 5: "Selection," }, a4: { 0: "One" }, a6: { 9: "Still", 10: "think…" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), { mk } = N, ink = K.ink;
  const hero = (...a) => { const h = H.make(ink, ...a); N.cast.push(h); return h; };
  const tR = W("a6", 9), back = (t) => t >= tR - 0.3, D = window.DUR;
  // Tanjiro, episode 1-2 look: off-white robe, checkered haori, sky-blue scarf, pale scar patch (before training)
  H.designs.tanjiroEp1 = Object.assign({}, H.designs.tanjiro, { outfit: "kimono", top: "#E6DFCF", topSh: "rgba(90,80,60,0.22)", inner: "#F4F1EA", obi: "#3D3A34", robe: 0,
    shirt: "#E6DFCF", shirtSh: "#C8BFAA", pants: "#3A3A40", pantsSh: "#222226", baggy: true, wraps: "#D9D2C2", wrapLine: "#9A917F", zori: { sole: "#C9A36B", strap: "#782D37", tabi: "#5A4038" },
    scarf: "#5CA2C6", scarfSh: "#426F8F", scar: { u: 0.5, v: -0.52, size: 0.15, col: "#D8A595", line: "#C08A78" }, katana: null, box: null });
  const HOLD = { torso: 22, head: 20, lL: -88, kL: 92, lR: 12, kR: 98, aL: -62, eL: -34, aR: -70, eR: -22 };
  const BOW = { torso: 40, head: 30, lL: -88, kL: 92, lR: 12, kR: 98, aL: -40, eL: -54, aR: -48, eR: -44 };
  const REACH0 = { torso: 14, head: 10, lL: -88, kL: 92, lR: 12, kR: 98, aL: -6, eL: -10, aR: -80, eR: -12 };
  const CUT = { torso: 26, head: -14, lL: -56, kL: 70, lR: 34, kR: 16, aR: -96, eR: -4, aL: -84, eL: -24, bR: -90, bL: -90 };
  const night = (top) => ["#0E1326", "#1B2140", "#2A2F55"];
  const tPray = W("a4", 13), tSq = W("a6", 7), tTake = W("a4", 4);
  // ---------- B0: under the wisteria — Tanjiro holds the Hand Demon's last hand (frame 0, the prayer, the squeeze)
  const Y0 = Y(0), FL0 = Y0 - 170;
  DSK.forest(ink, -300, 1380, Y0 - 1400, FL0, { moon: [830, Y0 - 960, 70], wisteria: true, n: 8, seed: 3, sky: night(), trunk: "#2A2B52", far: "#3B3C6C", ground: "#2D2F47" }); el("rect", { x: -300, y: FL0 + 600, width: 1700, height: 1000, fill: "#2D2F47" }, ink);
  const tj0 = hero("tanjiroFS", 330, FL0, 1.4, -1); tj0.acc(0, "none").face(0, "sad").turn(0, 0.62, 0).key(0, HOLD, 0).hands(0, "grip", "grip");
  const hp0 = tj0.handAt(0.01, 0, ink), hp1 = tj0.handAt(0.01, 1, ink), hx = (hp0[0] + hp1[0]) / 2, hy = (hp0[1] + hp1[1]) / 2;
  // the demon's arm comes in from the right; the hand rests in his two hands (open, then gripping on "squeezes back")
  const armG = el("g", {}, ink); ink.insertBefore(armG, tj0.root);
  DSK.limb(armG, hx + 150, hy + 6, hx + 520, hy + 60, 1500, hy - 120, 46, "#B9BB8A", "#84875F");
  const handOpen = DSK.bigHand(armG, hx + 36, hy + 4, 180, 0.52, { flip: -1, curl: 0.3 }), handGrip = DSK.bigHand(armG, hx + 36, hy + 4, 180, 0.52, { flip: -1, curl: 0.85 });
  X.ring(hx + 36, hy + 20, tSq, { r: 170, col: "#F4E3A1", dur: 0.55 }); N.ups.push((t) => { const g = t >= tSq && !back(t); handGrip.g.setAttribute("display", g ? "inline" : "none"); handOpen.g.setAttribute("display", g ? "none" : "inline"); });
  [[-1.5, 2.6], [tTake, tPray + 2], [24.6, D + 0.5]].forEach(([a, b]) => DSK.ash(ink, hx - 40, hy, 120, a, b, { n: 18, col: "#D5D5A1", col2: "#8F8E66", rise: 300, drift: 30 }));
  tj0.key(14.3, REACH0, 0.01).face(14.3, "sad").hands(14.3, "open", "open").key(tTake, HOLD, 0.6).hands(W("a4", 9), "grip", "grip").key(tPray - 0.1, BOW, 0.5).face(tPray - 0.1, "closed")
    .key(W("a6", 3) - 0.3, HOLD, 0.01).face(W("a6", 3) - 0.3, "sad").face(tSq + 0.05, "wow").key(tSq + 0.05, { head: 12 }, 0.3).key(tR - 0.3, HOLD, 0.01).face(tR - 0.3, "sad");
  // the broken fox mask on the ground (below the band)
  const fm = (x, y, r, half) => { const g = el("g", { transform: `translate(${x},${y}) rotate(${r})` }, ink); el("path", { d: half < 0 ? "M0,-62 Q-52,-58 -58,-6 Q-54,44 -6,64 L6,20 L-8,-10 L4,-40 Z" : "M2,-62 Q54,-58 58,-6 Q54,44 0,64 L10,20 L-4,-10 L8,-40 Z", fill: "#F3EFE6", stroke: INKC, "stroke-width": 5 }, g);
    el("path", { d: half < 0 ? "M-36,-24 q12,-8 22,0 M-40,20 l6,6" : "M16,-24 q12,-8 22,0 M40,20 l-6,6", fill: "none", stroke: "#9D2223", "stroke-width": 5, "stroke-linecap": "round" }, g); return g; };
  fm(330, Y0 + 300, -18, -1); fm(450, Y0 + 340, 24, 1);
  [[620, 300], [760, 380], [880, 260], [180, 420], [980, 450]].forEach(([px, py], i) => el("ellipse", { cx: px, cy: Y0 + py, rx: 14, ry: 9, fill: ["#9983FA", "#C7B0FE", "#6F62E2"][i % 3], opacity: 0.85, transform: `rotate(${i * 40} ${px} ${Y0 + py})` }, ink));
  N.plate(540, Y0 - 1010, "TANJIRO KAMADO", W("a2", 2) - 0.05, { size: 52, until: W("a2", 6) });
  const gp = N.win(tPray, S("a5")); L.pop(gp, "GOD, PLEASE…", 560, Y0 - 900, 92, tPray, "#FFFDF6", "Caveat", false, -3);
  const hookOn = (t) => t < S("a2") + 0.25 || t >= tR - 0.25, n0 = ink.childNodes.length; N.band(Y0, ["YOU'RE", 168], ["TOO NICE.", 168], "DEMON SLAYER", { dy: -150 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: the temple at night, ep 2 — Tanjiro can't bring the rock down; Urokodaki thinks: too kind
  const Y1 = Y(1), FL1 = Y1 + 260;
  DSK.forest(ink, -300, 1380, Y1 - 1300, FL1, { moon: [190, Y1 - 940, 60], n: 7, seed: 11, sky: ["#070B18", "#111A30", "#1C2740"], trunk: "#0C1322", far: "#16223A", ground: "#1A2030" });
  el("path", { d: `M420,${FL1 - 360} L980,${FL1 - 360} L1040,${FL1 - 430} L360,${FL1 - 430} Z M440,${FL1 - 360} V${FL1} M960,${FL1 - 360} V${FL1}`, fill: "#0A0E18", stroke: "#0A0E18", "stroke-width": 16 }, ink);
  const pin = el("g", {}, ink); el("path", { d: `M150,${FL1} Q140,${FL1 - 140} 230,${FL1 - 170} Q320,${FL1 - 150} 330,${FL1} Z`, fill: "#120E14", stroke: "#000", "stroke-width": 5 }, pin);
  [[210, -120], [250, -116]].forEach(([ex, ey]) => el("ellipse", { cx: ex, cy: FL1 + ey, rx: 9, ry: 5, fill: "#D8303A" }, pin));
  const tj1 = hero("tanjiroEp1", 440, FL1, 1.15, -1); tj1.face(0, "sad").turn(0, -0.5, 0).key(0, { torso: 18, head: 16, lL: -60, kL: 70, lR: 20, kR: 50, aR: 160, eR: 20, aL: 10, eL: -10 }, 0).hands(0, "relax", "fist")
    .key(W("a2", 11), { aR: 120, eR: 30, head: 24 }, 0.6);
  const rock = el("ellipse", { rx: 50, ry: 38, fill: "#7A7C86", stroke: INKC, "stroke-width": 5 }, ink); N.ups.push((t) => { if (t < 2.5 || t > S("a3")) return; const p = tj1.handAt(t, 1, ink); rock.setAttribute("cx", p[0].toFixed(1)); rock.setAttribute("cy", (p[1] - 18).toFixed(1)); });
  const uro = hero("urokodaki", 840, FL1 + 120, 1.55, -1); uro.face(0, "neutral").turn(0, -0.45, 0).key(0, { aL: 6, eL: -10, aR: -6, eR: 10, head: 6 }, 0);
  N.plate(760, Y1 - 980, "SAKONJI UROKODAKI", W("a2", 6) + 0.05, { size: 46, until: S("a3") });
  const bub = N.win(W("a2", 11), S("a3")), bx = 560, by = Y1 - 760;
  I.fill(bub, el("ellipse", { cx: bx, cy: by, rx: 300, ry: 150, fill: "#FFFDF6", stroke: INKC, "stroke-width": 7, opacity: 0 }), W("a2", 11), 0.2, { pop: [bx, by], sound: "pop" });
  [[760, by + 190, 30], [810, by + 250, 18]].forEach(([cx, cy, r], i) => I.fill(bub, el("circle", { cx, cy, r, fill: "#FFFDF6", stroke: INKC, "stroke-width": 6, opacity: 0 }), W("a2", 11) + 0.08 * (i + 1), 0.15, { sound: false }));
  L.pop(bub, "TOO KIND", bx, by + 40, 132, S("u1"), RED, "Anton", false, -3);
  // ---------- B2: two years (the boulder), then Final Selection — the Hand Demon, thirteen fox masks, Water Surface Slash
  const Y2 = Y(2), FL2 = Y2 + 640, tCut = W("t1", 2) - 0.02;
  DSK.forest(ink, -300, 1380, Y2 - 1000, FL2, { moon: [900, Y2 - 220, 50], wisteria: true, n: 8, seed: 7, sky: night(), trunk: "#2A2B52", far: "#3B3C6C", ground: "#2D2F47" });
  const hd = DSK.handDemon(ink, 790, FL2, 0.62), tGone = tCut + 0.25;
  N.ups.push((t) => { const u = clamp((t - tGone) / 0.7, 0, 1); hd.g.setAttribute("opacity", (1 - u).toFixed(2)); });
  DSK.ash(ink, 790, FL2 - 260, 520, tGone, tGone + 1.0, { n: 40, col: "#D5D5A1", col2: "#8F8E66", rise: 420 });
  N.plate(700, Y2 - 200, "THE HAND DEMON", W("a3", 9), { size: 50, until: W("a3", 12) });
  const masks = N.win(W("a3", 12), S("t1"));
  for (let i = 0; i < 13; i++) { const a = -160 + i * 11.7, mx = 790 + Math.cos(a * Math.PI / 180) * 470, my = FL2 - 330 + Math.sin(a * Math.PI / 180) * 520, g = el("g", { opacity: 0 }, masks);
    el("ellipse", { cx: mx, cy: my, rx: 30, ry: 38, fill: "#F3EFE6", stroke: INKC, "stroke-width": 4 }, g); el("path", { d: `M${mx - 24},${my - 30} l6,-16 l8,12 M${mx + 24},${my - 30} l-6,-16 l-8,12 M${mx - 14},${my - 4} q6,-5 10,0 M${mx + 4},${my - 4} q6,-5 10,0`, fill: "none", stroke: "#9D2223", "stroke-width": 3.5 }, g);
    I.fill(masks, g, W("a3", 12) + i * 0.07, 0.12, { pop: [mx, my], sound: i % 4 ? false : "tink" }); }
  L.pop(masks, "13", 790, FL2 - 500, 210, W("a3", 13), RED, "Anton", "pop", -4);
  const tj2 = hero("tanjiroFS", 250, FL2, 1.25, W("a3", 6) - 0.4); tj2.face(0, "determined").turn(0, 0.62, 0).key(0, "kamae", 0).sword(0, true, true).acc(0, "fox")
    .acc(S("t1") - 0.25, "none").face(S("t1") - 0.2, "shout").key(S("t1") - 0.1, "sweepBack", 0.2).move(S("t1") + 0.1, 560, 0.4, { run: null }).key(tCut - 0.12, CUT, 0.12).face(tCut + 0.6, "determined");
  const shards = [0, 1].map((i) => { const g = el("g", {}, ink); el("path", { d: i ? "M2,-34 Q30,-32 32,-4 Q30,24 0,34 L6,10 L-2,-6 L4,-22 Z" : "M0,-34 Q-28,-32 -32,-4 Q-30,24 -4,34 L4,10 L-4,-6 L2,-22 Z", fill: "#F3EFE6", stroke: INKC, "stroke-width": 4 }, g); return g; });
  N.ups.push((t) => { const u = (t - (S("t1") - 0.25)) / 0.8; shards.forEach((g, i) => { if (u < 0 || u > 1) { g.setAttribute("display", "none"); return; } g.setAttribute("display", "inline"); g.setAttribute("transform", `translate(${(200 + (i ? 60 : -30) * u).toFixed(1)},${(FL2 - 560 + 520 * u * u).toFixed(1)}) rotate(${((i ? 1 : -1) * 260 * u).toFixed(0)})`); }); });
  X.afterimage(tj2, S("t1") + 0.1, tCut + 0.15, { n: 3, gap: 0.04 });
  X.water(620, FL2 + 500, 960, -125, -55, tCut - 0.1, { dur: 0.95, w: 120 }); X.flash(tCut, { dur: 0.3 }); X.impact(tCut + 0.02, { dur: 0.08 });
  const sg = N.win(S("t1") - 0.05, W("a4", 2)); el("rect", { x: -40, y: Y2 - 250, width: 1160, height: 210, fill: "rgba(8,10,26,0.62)" }, sg); L.pop(sg, "WATER SURFACE SLASH!", 450, Y2 - 170, 92, S("t1") - 0.05, "#FFFDF6", "Anton", false, -3); L.pop(sg, "水面斬り · water breathing, first form", 450, Y2 - 85, 44, S("t1") + 0.1, "#C4DCF8", "Patrick Hand", false, -3);
  const bg = el("g", {}, ink);
  el("rect", { x: -300, y: Y2 - 1900, width: 1350, height: 3000, fill: "#9DB6C0" }, bg); el("rect", { x: -300, y: Y2 - 560, width: 1350, height: 1500, fill: "#3D5543" }, bg); el("path", { d: `M-300,${Y2 - 520} Q200,${Y2 - 760} 540,${Y2 - 600} T1050,${Y2 - 640} V${Y2 - 380} H-300 Z`, fill: "#3D5543" }, bg);
  el("rect", { x: -300, y: Y2 - 560, width: 1350, height: 200, fill: "#8AA6A4", opacity: 0.6 }, bg);
  const rockL = el("g", {}, bg), rockR = el("g", {}, bg);
  el("path", { d: `M540,${Y2 - 1000} Q400,${Y2 - 990} 340,${Y2 - 860} Q300,${Y2 - 700} 360,${Y2 - 560} L540,${Y2 - 560} Z`, fill: "#7C7F86", stroke: INKC, "stroke-width": 7 }, rockL);
  el("path", { d: `M540,${Y2 - 1000} Q680,${Y2 - 990} 740,${Y2 - 860} Q780,${Y2 - 700} 720,${Y2 - 560} L540,${Y2 - 560} Z`, fill: "#6A6D74", stroke: INKC, "stroke-width": 7 }, rockR);
  [rockL, rockR].forEach((g, i) => el("path", { d: `M${i ? 540 : 330},${Y2 - 800} Q${i ? 640 : 440},${Y2 - 760} ${i ? 760 : 540},${Y2 - 800}`, fill: "none", stroke: "#E8DFC4", "stroke-width": 14 }, g));
  const tSplit = W("a3", 1);
  N.ups.push((t) => { const u = ease(clamp((t - tSplit - 0.1) / 0.5, 0, 1)); rockL.setAttribute("transform", `translate(${-40 * u},${10 * u}) rotate(${-4 * u} 540 ${Y2 - 560})`); rockR.setAttribute("transform", `translate(${40 * u},${10 * u}) rotate(${4 * u} 540 ${Y2 - 560})`); });
  X.slash(540, Y2 - 780, 260, -100, -80, tSplit, { dur: 0.3, w: 30, p: bg }); L.pop(bg, "2 YEARS LATER", 540, Y2 - 1240, 110, W("a3", 0), "#FFFDF6", "Anton", false, -2);
  bg.setAttribute("transform", "translate(-1250,820)");
  // ---------- B3: the computer tournament
  const Y3 = Y(3), FL3 = Y3 + 400; N.floor(Y3 + 100);
  L.pop(ink, "Axelrod, 1980 · a computer tournament · 14 programs + 1 random", 540, Y3 - 880, 34, S("a5") + 0.1, L.GREY, "Patrick Hand", false);
  const scr = []; for (let i = 0; i < 15; i++) { const c = i % 5, r = Math.floor(i / 5), sx = 120 + c * 180, sy = Y3 - 760 + r * 190, g = el("g", { opacity: 0 }, ink);
    el("rect", { x: sx, y: sy, width: 150, height: 110, rx: 10, fill: "#2A2F3A", stroke: INKC, "stroke-width": 5 }, g); el("rect", { x: sx + 55, y: sy + 110, width: 40, height: 22, fill: "#5A5F6A", stroke: INKC, "stroke-width": 4 }, g);
    const face = el("rect", { x: sx + 12, y: sy + 12, width: 126, height: 86, rx: 6, fill: "#5E6676" }, g); const n = el("text", { x: sx + 75, y: sy + 70, "text-anchor": "middle", "font-family": "Anton", "font-size": 44, fill: "#FFFDF6" }, g); n.textContent = "#" + (i + 1);
    I.fill(ink, g, S("a5") + 0.15 + i * 0.04, 0.12, { pop: [sx + 75, sy + 55], sound: i % 5 ? false : "blip" }); scr.push({ g, face, sx, sy }); }
  N.ups.push((t) => scr.forEach((s, i) => s.face.setAttribute("fill", t >= W("a5", 6) + i * 0.06 && i < 8 ? "#4E8A3A" : t >= W("a5", 9) && i >= 8 ? "#6A5050" : "#5E6676")));
  L.pop(ink, "TOP 8: NEVER STRUCK FIRST", 540, Y3 - 200, 64, W("a5", 9), L.GREEN, "Anton", "pop", -2);
  const crown = el("path", { d: `M140,${Y3 - 780} l20,-46 l26,30 l29,-44 l29,44 l26,-30 l20,46 Z`, fill: "#F2C230", stroke: INKC, "stroke-width": 5, opacity: 0 }, ink); I.fill(ink, crown, W("a5", 11), 0.15, { pop: [195, Y3 - 800], sound: "chime" });
  L.pop(ink, "TIT FOR TAT", 195, Y3 - 830, 30, W("a5", 12), INKC, "Anton", false);
  L.arrow(N.win(W("a5", 14), S("a6")), 270, Y3 - 760, 480, Y3 - 760, W("a5", 14), { curve: [375, Y3 - 900], color: RED, w: 12 });
  L.pop(N.win(W("a5", 14), S("a6")), "HIT BACK!", 430, Y3 - 990, 80, W("a5", 14) + 0.05, RED, "Anton", false, -4);
  const mo = mk(ink, "mo", 220, FL3, 0.66, S("a5") + 0.2); mo.face(0, "smile").key(W("a5", 6), "point", 0.3);
  const nia = mk(ink, "nia", 470, FL3, 0.66, S("a5") + 0.25); nia.face(0, "wow").key(W("a5", 11), "wave", 0.3);
  const kai = mk(ink, "kai", 720, FL3, 0.66, S("a5") + 0.3); kai.face(0, "smile").key(W("a5", 14), "cheer", 0.3);
  const rue = mk(ink, "rue", 930, FL3, 0.66, S("a5") + 0.3); rue.face(0, "grin").key(W("a5", 9), { aR: -70, eR: -40 }, 0.3);
  // ---------- B4: kind and dangerous
  const Y4 = Y(4), FL4 = Y4 + 430;
  DSK.forest(ink, -300, 1380, Y4 - 1300, FL4, { moon: [540, Y4 - 520, 120], wisteria: true, n: 8, seed: 19, sky: night(), trunk: "#2A2B52", far: "#3B3C6C", ground: "#2D2F47" });
  N.burst(540, FL4 - 420, 160, 900, 24, "#9DC8F0", 0.22);
  const tj4 = hero("tanjiroFS", 540, FL4, 1.45, -1); tj4.acc(0, "none").face(0, "determined").turn(0, 0.3, 0).key(0, "kamae", 0).sword(0, true, true);
  X.water(540, FL4 - 430, 380, -210, 150, S("a6") - 0.05, { dur: 1.4, w: 90 });
  L.pop(ink, "KIND", 540, Y4 - 820, 150, S("a6"), "#FFFDF6", "Anton", "pop", -3); L.pop(ink, "& DANGEROUS.", 540, Y4 - 660, 128, W("a6", 2), RED, "Anton", "pop", -3);
  // ---------- camera
  const shots = [[0, 520, Y0 - 300, 1.15], [0.02, 520, Y0 - 320, 1.2], [W("a2", 0) - 0.1, 470, Y0 - 360, 1.18, -1], [W("a2", 6) - 0.15, 560, Y1 - 330, 1.02, 1], [S("u1") - 0.1, 640, Y1 - 600, 1.22, -1],
    [S("a3") - 0.1, -710, Y2 + 60, 1.1], [W("a3", 4) - 0.15, 540, Y2 + 180, 1.0, 1], [W("a3", 9) - 0.1, 700, Y2 + 120, 1.12, -1], [W("a3", 12) - 0.1, 640, Y2 + 40, 1.02],
    [S("t1") - 0.1, 400, Y2 + 260, 1.15, 2], [tCut - 0.05, 560, Y2 + 160, 1.0, -2], [W("a4", 2) - 0.15, 500, Y0 - 400, 1.22, 0, 1], [tPray - 0.1, 500, Y0 - 440, 1.42, 1],
    [S("a5") - 0.1, 540, Y3 - 330, 1.0, 0, 1], [W("a5", 11) - 0.1, 420, Y3 - 520, 1.2, -1], [S("a6") - 0.1, 540, Y4 - 280, 1.02, 1], [W("a6", 3) - 0.1, 520, Y0 - 420, 1.45, 0, 1], [tSq - 0.35, hx + 30, hy + 40, 2.8], [tR - 0.65, 520, Y0 - 300, 1.15]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "heart", at: 0.0, gain: -6 }, { type: "chime", at: S("u1"), gain: -6 }, { type: "rumble", at: tSplit - 0.4, gain: -6 }, { type: "slash", at: tSplit }, { type: "growl", at: W("a3", 9), gain: -4 },
      { type: "shing", at: W("a3", 6) - 0.3, gain: -4 }, { type: "water", at: S("t1") + 0.05 }, { type: "slash", at: tCut }, { type: "hit", at: tCut + 0.02, gain: -3 }, { type: "chime", at: tPray, gain: -4 },
      { type: "blip", at: W("a5", 6) }, { type: "blip", at: W("a5", 9) }, { type: "hit", at: W("a5", 14), gain: -6 }, { type: "water", at: S("a6") - 0.05, gain: -5 }, { type: "shing", at: W("a6", 2), gain: -4 }, { type: "heart", at: tSq }],
    punches: [{ t: S("u1"), z: 1.08 }, { t: W("a3", 13), z: 1.1 }, { t: tCut, z: 1.14 }, { t: tSq, z: 1.08 }], shakes: [{ t: tCut, a: 18 }, { t: tSplit + 0.1, a: 8 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick(t); } });
})();
