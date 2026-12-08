/* Short 31: "You can't decide anything." — Demon Slayer S1 E26 ("New Mission"), the Butterfly Mansion: Kanao decides anything she isn't ordered to do
   by flipping a coin marked 表 (heads) and 裏 (tails): "Nothing matters to me, so I can't decide for myself." Tanjiro borrows it:
   表が出たら カナヲは 心のままに生きる ("If it comes up heads, Kanao, you're going to follow your heart!"), throws it too high, catches it: 表だ！ ("It's heads!")
   人は心が原動力だから ("It's the heart that drives people."). After he leaves she hugs the coin to her chest.
   Levitt (2021): online field experiment, 20,000+ coin flips by people stuck on a decision; for important decisions those whose coin said
   "make a change" were more likely to change, more satisfied, and happier six months later than those told to keep the status quo.
   Rule 21: the coin is in the air at frame 0 and at her heart in the final line. */
(function () {
  const K = SHORT({ keys: { coin: 1, every: 1, choice: 1, borrows: 1, heads: 1, own: 1, heart: 1, experiment: 1, stuck: 1, big: 1, decisions: 1, twenty: 1, thousand: 1, change: 1, happier: 1, six: 1, months: 1, leaves: 1, holds: 1 },
    noCap: ["k1", "tv"], capStyle: "big", capY: 1560, fix: { k2: { 2: "Kanao" }, k3: { 2: "it:", 3: "heads," }, k4: { 9: "twenty thousand" }, k5: { 0: "Kanao's", 1: "coin", 2: "said", 3: "change." }, k6: { 4: "leaves:", 5: "she" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), D2 = DS2(K, N), D3 = DS3(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const tR = W("k6", 10) - 0.06, PINK = "#F7A8C8", GOLD = "#FFD75A";
  const GR = { air: 0, lift: 0, root: 0, drop: 0 }, STAND = Object.assign({ torso: 0, head: 0, lL: 0, kL: 0, lR: 0, kR: 0, aL: 6, eL: -10, aR: -6, eR: 10, bL: 0, bR: 0 }, GR);
  const HOLD = Object.assign({}, STAND, { aR: -36, eR: -112, head: -4 }), CHEST = Object.assign({}, STAND, { torso: 4, head: 14, aL: -30, eL: -112, aR: 26, eR: 112 }), OFFER = Object.assign({}, STAND, { aR: -84, eR: -20, torso: 6 }), TOSS = Object.assign({}, STAND, { aR: -160, eR: 10, torso: -8, head: -16 });
  const bubble = (p, x, y, w, h, lines, size, tail, font) => { el("path", { d: `M${x + tail - 26},${y + h / 2 - 4} l26,44 l26,-44 Z`, fill: "#FFFDF6", stroke: INKC, "stroke-width": 6, "stroke-linejoin": "round" }, p); D2.card(p, x, y, w, h, "#FFFDF6");
    el("rect", { x: x + tail - 22, y: y + h / 2 - 9, width: 44, height: 8, fill: "#FFFDF6" }, p); lines.forEach((s, i) => D2.txt(p, s, x, y + size * 0.34 + (i - (lines.length - 1) / 2) * size * 1.08, size, INKC, font || "Caveat")); };
  // ---------- B0: the Butterfly Mansion veranda. frame 0: Kanao, her coin in the air
  const Y0 = Y(0), FL = Y0 + 560;
  el("rect", { x: -700, y: Y0 - 1900, width: 2500, height: 800, fill: "#3B2A22" }, ink); D3.veranda(ink, -500, 1600, Y0 - 1150, FL, {});
  const sG = el("g", {}, ink), k0G = el("g", {}, ink), tSc = W("k2", 5) - 0.08, tC1 = W("k3", 10) - 0.05, tBack = W("tv", 2) - 0.08;
  N.ups.push((t) => { const big = t < tSc || t >= tR; k0G.setAttribute("display", big ? "inline" : "none"); sG.setAttribute("display", big ? "none" : "inline"); });
  const k0 = hero(k0G, "kanao", 380, Y0 + 620, 2.1, -1); k0.turn(0, 0.3, 0).face(0, "smile").key(0, HOLD, 0).sword(0, false, false);
  const c0 = D3.coin(k0G, 760, Y0 - 620, 120); N.ups.push((t) => { const tt = t >= tR ? t - tR : t; c0.set(760, Y0 - 620 - 60 * Math.sin(tt * 2.4), tt * 1.5 + 0.05, "表", 1); });
  N.plate(735, Y0 - 370, "KANAO", S("k2") + 0.05, { size: 70, until: tSc });
  // the scene: every choice by coin; Tanjiro borrows it
  const kn = hero(sG, "kanao", 300, FL, 1.3, -1); kn.turn(0, 0.5, 0).face(0, "smile").key(0, HOLD, 0).sword(0, false, false).key(W("k3", 1), STAND, 0.3).face(W("k3", 3), "neutral").face(tBack, "wow");
  const tj = hero(sG, "tanjiro", 800, FL, 1.25, -1); tj.turn(0, -0.5, 0).face(0, "smile").key(0, STAND, 0).sword(0, false, false).key(W("k3", 1) - 0.1, OFFER, 0.25).face(W("k3", 3), "grin").key(W("k3", 9) - 0.2, STAND, 0.15).key(W("k3", 9), TOSS, 0.12).face(W("k3", 9), "shout")
    .key(tBack - 0.01, OFFER, 0.01).face(tBack, "grin");
  const H1 = [440, FL - 520], H2 = [650, FL - 500], tF0 = W("k2", 6), tF1 = W("k2", 9), tB = W("k3", 1), tT = W("k3", 9) + 0.08, cn = D3.coin(sG, H1[0], H1[1], 40);
  N.ups.push((t) => { if (t < tF0) return cn.set(H1[0], H1[1], 0, "表", 1); if (t < tF1) { const u = (t - tF0) / (tF1 - tF0); return cn.set(H1[0] + 20 * Math.sin(u * 3.14), H1[1] - 430 * Math.sin(u * 3.14), u * 3.5, "裏", 1); }
    if (t < tB) return cn.set(H1[0], H1[1], 0, "裏", 1.15); if (t < tT) { const u = ease(clamp((t - tB) / 0.4, 0, 1)); return cn.set(H1[0] + (H2[0] - H1[0]) * u, H1[1] + (H2[1] - H1[1]) * u - 60 * Math.sin(u * 3.14), 0, "表", 1.15); }
    if (t < tBack) { const u = (t - tT) / 0.5; return cn.set(H2[0] - 30 * u, H2[1] - 200 - 2600 * u, u * 5, "表", 1.15); } cn.set(H2[0] - 20, H2[1] - 30, 0, "表", 1.5); });
  const lab = N.win(tF0 - 0.05, tF1 + 0.25); [["表 HEADS: DON'T TALK", 250, "#E9E4DA", INKC], ["裏 TAILS: TALK", 300, GOLD, INKC]].forEach(([s2, w, f, c], i) => { const g = el("g", {}, lab); D2.card(g, 700, Y0 - 520 + i * 110, 520, 90, f); D2.txt(g, s2, 700, Y0 - 500 + i * 110, 50, c, "Anton"); if (i) N.ups.push((t) => g.setAttribute("opacity", t >= tF1 ? 1 : 0.35)); });
  L.pop(lab, "SHOULD I TALK TO HIM?", 620, Y0 - 620, 60, tF0, INKC, "Anton", "pop", -2);
  const nm = N.win(tF1 + 0.25, W("k3", 3) - 0.05); bubble(nm, 470, Y0 - 330, 760, 170, ["“NOTHING MATTERS TO ME,", "SO I CAN'T DECIDE FOR MYSELF.”"], 48, -150, "Anton");
  const hd = N.win(W("k3", 3) - 0.05, tC1); el("path", { d: `M-200,${Y0 - 760} H1300 V${Y0 - 420} L-200,${Y0 - 380} Z`, fill: "#0D0D0D", opacity: 0.9 }, hd); L.pop(hd, "表 HEADS:", 540, Y0 - 640, 96, W("k3", 3), GOLD, "Anton", "slap", -2);
  L.pop(hd, "FOLLOW YOUR OWN HEART", 540, Y0 - 520, 86, W("k3", 6), "#FFFDF6", "Anton", "pop", -2); L.pop(hd, "表が出たら カナヲは 心のままに生きる", 540, Y0 - 445, 40, W("k3", 6) + 0.1, GOLD, "Patrick Hand", false);
  const ht = N.win(tBack, S("k4") - 0.08); el("path", { d: `M-200,${Y0 - 800} H1300 V${Y0 - 440} L-200,${Y0 - 400} Z`, fill: "#0D0D0D", opacity: 0.9 }, ht); L.pop(ht, "“IT'S THE HEART", 540, Y0 - 660, 104, tBack, "#FFFDF6", "Anton", "slap", -2); L.pop(ht, "THAT DRIVES PEOPLE.”", 540, Y0 - 540, 96, W("tv", 5), PINK, "Anton", "pop", -2);
  L.pop(ht, "人は心が原動力だから", 540, Y0 - 465, 42, W("tv", 5) + 0.1, "#FFFDF6", "Patrick Hand", false);
  const hookOn = (t) => t < S("k2") - 0.03 || t >= tR, n0 = ink.childNodes.length; N.band(Y0, ["YOU CAN'T DECIDE", 128], ["ANYTHING.", 176], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: the sky: thrown too high, it comes down heads
  const Y1 = Y(1), tH = S("tv") - 0.1;
  el("rect", { x: -700, y: Y1 - 1100, width: 2500, height: 2000, fill: D3.grad([[0, "#4E9BE0"], [0.6, "#9CCFF2"], [1, "#DDF1FA"]]) }, ink);
  [[160, -620, 1.2], [860, -380, 0.9], [300, 260, 1.4], [900, 420, 1.0], [120, -120, 0.8]].forEach(([cx, dy, k], i) => { const c = el("path", { d: `M${cx - 150 * k},${Y1 + dy} q${40 * k},${-70 * k} ${110 * k},${-34 * k} q${50 * k},${-70 * k} ${140 * k},${-14 * k} q${70 * k},${-8 * k} ${60 * k},${48 * k} Z`, fill: "#FFFFFF", opacity: 0.85 }, ink); N.ups.push((t) => c.setAttribute("transform", `translate(0,${(clamp((t - tC1) / (tH - tC1), 0, 1) * 500 - 250).toFixed(1)})`)); });
  N.burst(540, Y1 - 150, 240, 880, 26, "#FFF3B0", 0.0); const rays = ink.lastChild; N.ups.push((t) => rays.setAttribute("opacity", t >= tH && t < tBack + 0.2 ? 0.5 : 0));
  const c1 = D3.coin(ink, 540, Y1 - 150, 200); N.ups.push((t) => { const u = clamp((t - tC1) / (tH - tC1), 0, 1); if (u < 1) c1.set(540 + 40 * Math.sin(u * 5), Y1 + 500 - 650 * ease(u), (t - tC1) * 2.6, "表", 0.6 + 0.4 * u); else c1.set(540, Y1 - 150, 0, "表", 1 + 0.06 * Math.sin((t - tH) * 10) * Math.max(0, 1 - (t - tH) * 3)); });
  L.pop(N.win(tC1 + 0.1, tH), "TOO HIGH!", 540, Y1 - 620, 110, tC1 + 0.15, "#FFFDF6", "Anton", "pop", -4);
  const ih = N.win(tH, tBack + 0.2); L.pop(ih, "IT'S HEADS!", 540, Y1 - 560, 160, S("tv"), INKC, "Anton", "slap", -3); L.pop(ih, "表だ！", 540, Y1 + 230, 110, S("tv") + 0.08, INKC, "Patrick Hand", false, 3);
  // ---------- B2: the experiment: people stuck on big decisions flipped coins; those told to change were happier six months on
  const Y2 = Y(2), FL2 = Y2 + 150; N.floor(Y2 - 150);
  L.pop(ink, "Levitt, 2021 · online experiment, 20,000+ coin flips", 540, Y2 - 900, 36, S("k4") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "STUCK ON A BIG DECISION?", 540, Y2 - 790, 78, S("k4") - 0.06, INKC, "Anton", false, -2);
  const ch = N.win(S("k4") + 0.4, W("k4", 11) - 0.1); [["QUIT THE JOB?", 290, -620, -3], ["END THE RELATIONSHIP?", 660, -500, 2]].forEach(([s2, x, dy, r], i) => { const g = el("g", { transform: `rotate(${r} ${x} ${Y2 + dy})` }, ch); D2.card(g, x, Y2 + dy, s2.length * 30 + 70, 96, "#FFFDF6"); L.pop(g, s2, x, Y2 + dy + 20, 54, S("k4") + 0.5 + i * 1.6, INKC, "Anton", "pop"); N.ups.push((t) => g.setAttribute("opacity", t >= S("k4") + 0.45 + i * 1.6 ? 1 : 0)); });
  [...Array(18)].forEach((_, i) => { const cx = 110 + (i * 197) % 880, c = D3.coin(ch, cx, Y2, 30), t0 = W("k4", 8) + (i % 9) * 0.1; N.ups.push((t) => { const u = (t - t0) / 1.3; c.g.setAttribute("opacity", u > 0 && u < 1 ? 1 : 0); c.set(cx, Y2 - 760 + u * 720, u * 3 + i * 0.3, "表", 1); }); });
  L.pop(ch, "20,000 COINS", 540, Y2 - 300, 130, W("k4", 9), RED, "Anton", "slap", -3);
  const cl = N.win(W("k4", 11) - 0.1, S("k5") - 0.08); D2.card(cl, 300, Y2 - 400, 440, 560, "#E9E4DA"); L.pop(cl, "COIN SAID", 300, Y2 - 610, 50, W("k4", 11), "#6A6A72", "Anton", "pop"); L.pop(cl, "STAY", 300, Y2 - 500, 110, W("k4", 11) + 0.05, "#6A6A72", "Anton", false); L.pop(cl, "…", 300, Y2 - 250, 110, W("k4", 17), "#6A6A72", "Anton", false);
  const cr = N.win(W("k4", 13) - 0.05, S("k5") - 0.08); D2.card(cr, 780, Y2 - 400, 440, 560, "#E3F0D8"); L.pop(cr, "COIN SAID", 780, Y2 - 610, 50, W("k4", 13), "#3F7A2E", "Anton", "pop"); L.pop(cr, "CHANGE", 780, Y2 - 500, 110, W("k4", 15), "#3F7A2E", "Anton", "slap");
  L.pop(cr, "HAPPIER ✓", 780, Y2 - 330, 76, W("k4", 17), "#3F7A2E", "Anton", "slap", -4); L.pop(cr, "6 MONTHS LATER", 780, Y2 - 240, 54, W("k4", 18), "#3F7A2E", "Anton", "pop", -2);
  const mo = mk(ink, "mo", 300, FL2, 0.5, S("k4") + 0.1); mo.face(0, "sad").key(S("k4") + 0.2, "think", 0.3); const rue = mk(ink, "rue", 780, FL2, 0.5, S("k4") + 0.25); rue.face(0, "sad").key(S("k4") + 0.35, "think", 0.3).face(W("k4", 17), "grin").key(W("k4", 17), "cheer", 0.3);
  // ---------- B3: dusk at the mansion: he leaves; she holds the coin to her heart
  const Y3 = Y(3), FL3 = Y3 + 600; el("rect", { x: -700, y: Y3 - 1500, width: 2500, height: 400, fill: "#3B2A22" }, ink); D3.veranda(ink, -500, 1600, Y3 - 1120, FL3, { dusk: true });
  const tj3 = hero(ink, "tanjiro", 880, FL3, 1.2, -1); tj3.turn(0, -0.5, 0).face(0, "grin").key(0, "wave", 0).sword(0, false, false).turn(W("k6", 2), 0.6, 0.3).key(W("k6", 2), STAND, 0.3).move(W("k6", 2) + 0.2, 1500, 1.6);
  const k3 = hero(ink, "kanao", 380, FL3, 1.45, -1); k3.turn(0, 0.4, 0).face(0, "wow").key(0, HOLD, 0).sword(0, false, false).key(W("k6", 5), CHEST, 0.5).turn(W("k6", 5), 0.15, 0.5).face(W("k6", 5), "smile").face(W("k6", 8), "closed");
  const P3a = [570, FL3 - 640], P3b = [425, FL3 - 560], c3 = D3.coin(ink, P3a[0], P3a[1], 54); N.ups.push((t) => { const u = ease(clamp((t - W("k6", 5)) / 0.5, 0, 1)); c3.set(P3a[0] + (P3b[0] - P3a[0]) * u, P3a[1] + (P3b[1] - P3a[1]) * u, 0, "表", 1.1 - 0.25 * u); });
  const sc3 = N.win(S("k5") - 0.03, S("k6") - 0.05); el("path", { d: `M-200,${Y3 - 700} H1300 V${Y3 - 440} L-200,${Y3 - 400} Z`, fill: "#0D0D0D", opacity: 0.9 }, sc3); L.pop(sc3, "表 = CHANGE", 540, Y3 - 510, 150, W("k5", 1), GOLD, "Anton", "slap", -2);
  X.ring(430, FL3 - 560, W("k6", 9), { r: 200, col: PINK, dur: 0.6 }); X.ring(430, FL3 - 560, W("k6", 9) + 0.25, { r: 260, col: PINK, dur: 0.6 });
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("k2") - 0.05, 480, Y0 - 440, 1.3, -2, 1], [tSc, 540, Y0 + 60, 1.0, 0, 1], [tF0, 520, Y0 - 40, 1.04, -1], [tF1 + 0.2, 430, Y0 + 60, 1.2, 1],
    [W("k3", 1) - 0.1, 560, Y0 + 80, 1.12, -1, 1], [W("k3", 3) - 0.05, 540, Y0 - 20, 1.0, 0, 1], [W("k3", 9) - 0.1, 640, Y0 - 120, 1.08, 2], [tC1, 540, Y1 - 60, 1.0, 0, 1], [tH, 540, Y1 - 140, 1.12, -2], [tBack, 540, Y0 - 20, 1.0, 0, 1], [W("tv", 5), 520, Y0 + 20, 1.08, 1],
    [S("k4") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("k4", 4), 520, Y2 - 380, 1.06, -1], [W("k4", 8) - 0.05, 540, Y2 - 330, 1.0, 1], [W("k4", 11) - 0.1, 520, Y2 - 330, 1.0, 0, 1], [W("k4", 13), 560, Y2 - 330, 1.0, 1], [W("k4", 17), 600, Y2 - 320, 1.04, -1],
    [S("k5") - 0.1, 540, Y3 + 100, 1.0, 0, 1], [W("k5", 2), 500, Y3 + 60, 1.08, -1], [S("k6") - 0.05, 600, Y3 + 160, 1.0, 1, 1], [W("k6", 5) - 0.1, 440, Y3 + 60, 1.45, -1, 1], [W("k6", 8), 430, Y3 + 40, 1.8, 1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "chime", at: 0.0, gain: -14 }, { type: "pop", at: S("k2") + 0.05, gain: -8 }, { type: "shing", at: tF0, gain: -12 }, { type: "blip", at: tF1, gain: -8 }, { type: "pop", at: tB, gain: -7 }, { type: "slap", at: W("k3", 3), gain: -7 }, { type: "dash", at: tT, gain: -9 }, { type: "shing", at: tT, gain: -11 },
      { type: "aura", at: tC1, gain: -15 }, { type: "slap", at: tH, gain: -6 }, { type: "chime", at: tH + 0.05, gain: -8 }, { type: "pop", at: tBack, gain: -7 }, { type: "heart", at: W("tv", 4), gain: -9 },
      { type: "pop", at: S("k4") + 0.5, gain: -7 }, { type: "pop", at: S("k4") + 2.1, gain: -7 }, { type: "shing", at: W("k4", 8), gain: -12 }, { type: "slap", at: W("k4", 9), gain: -7 }, { type: "blip", at: W("k4", 11), gain: -8 }, { type: "blip", at: W("k4", 13), gain: -8 }, { type: "chime", at: W("k4", 17), gain: -9 },
      { type: "slap", at: W("k5", 1), gain: -7 }, { type: "heart", at: W("k6", 9), gain: -6 }, { type: "heart", at: W("k6", 9) + 0.3, gain: -8 }, { type: "chime", at: W("k6", 6), gain: -10 }],
    punches: [{ t: W("k3", 3), z: 1.06 }, { t: tT, z: 1.06 }, { t: tH, z: 1.12 }, { t: W("k4", 9), z: 1.06 }, { t: W("k4", 17), z: 1.05 }, { t: W("k5", 1), z: 1.06 }], shakes: [{ t: tH, a: 10 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick(t); } });
})();
