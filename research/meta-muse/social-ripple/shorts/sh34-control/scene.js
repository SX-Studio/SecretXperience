/* Short 34: "You have no self-control." — Demon Slayer S1 E22 "Master of the Mansion" and E23 "Hashira Meeting" (manga ch. 45–47; ch. 47 is titled
   プイ, VIZ "Hmph!"). Urokodaki's letter: even starved, Nezuko has not eaten a human in more than two years. Sanemi (Wind Hashira) cuts his own arm
   and holds it out to her; she drools, pants, then turns her head away. E6 "Swordsman Accompanying a Demon" (ch. 11): while she slept, Urokodaki
   used suggestion on her: 人間は皆お前の家族だ。人間を守れ。 ("All humans are your family. Protect humans.").
   Gollwitzer & Sheeran (2006): meta-analysis, 94 independent tests, 8,461 participants; if-then plans ("If situation Y, then I will do X") had a
   medium-to-large effect on goal attainment (d = .65). Rule 21: her turned-away face and "Hmph!" are on screen from frame 0 and named in the final line. */
(function () {
  const K = SHORT({ keys: { "self-control.": 1, Nezuko: 1, demon: 1, eaten: 1, two: 1, years: 1, "years.": 1, Hashira: 1, cuts: 1, arm: 1, "drools.": 1, "pants.": 1, turns: 1, away: 1, "away.": 1, "94": 1, planned: 1, ahead: 1, goals: 1, more: 1, often: 1, "often.": 1, "one.": 1, slept: 1, "slept,": 1, teacher: 1, planted: 1, face: 1, chapter: 1, "“Hmph!”": 1 },
    noCap: ["n1", "nv"], capStyle: "big", capY: 1560, fix: { n2: { 1: "Slayer's", 2: "Nezuko" }, n3: { 1: "drools.", 2: "She", 3: "pants.", 4: "Then" }, n4: { 1: "94", 7: "—", 14: "—", 15: "reached" }, n5: { 2: "one.", 3: "While", 5: "slept," }, n6: { 4: "again.", 5: "That", 8: "titled:", 9: "“Hmph!”" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), D2 = DS2(K, N), D3 = DS3(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const tR = W("n6", 9) + 0.3, PINK = "#F7B6C8";
  const GR = { air: 0, lift: 0, root: 0, drop: 0 }, STAND = Object.assign({ torso: 0, head: 0, lL: 0, kL: 0, lR: 0, kR: 0, aL: 6, eL: -10, aR: -6, eR: 10, bL: 0, bR: 0 }, GR);
  const bubble = (p, x, y, w, h, lines, size, tail, font) => { el("path", { d: `M${x + tail - 26},${y + h / 2 - 4} l26,44 l26,-44 Z`, fill: "#FFFDF6", stroke: INKC, "stroke-width": 6, "stroke-linejoin": "round" }, p); D2.card(p, x, y, w, h, "#FFFDF6");
    el("rect", { x: x + tail - 22, y: y + h / 2 - 9, width: 44, height: 8, fill: "#FFFDF6" }, p); lines.forEach((s, i) => D2.txt(p, s, x, y + size * 0.34 + (i - (lines.length - 1) / 2) * size * 1.08, size, INKC, font || "Caveat")); };
  const out = (p, s, x, y, size, fill, rot = 0, font = "Anton") => { const t = el("text", { x, y, "text-anchor": "middle", "font-family": font, "font-size": size, fill, stroke: "#0D0D0D", "stroke-width": size * 0.16, "stroke-linejoin": "round", "paint-order": "stroke", transform: `rotate(${rot} ${x} ${y})` }, p); t.textContent = s; return t; };
  // ---------- B0: the master's mansion, in the shade. frame 0: Nezuko, eyes shut, head turned away, "Hmph!"
  const Y0 = Y(0), FL = Y0 + 560;
  el("rect", { x: -700, y: Y0 - 1900, width: 2500, height: 800, fill: "#3B2A22" }, ink); D3.veranda(ink, -500, 1600, Y0 - 1150, FL, {});
  const gG = el("g", {}, ink), g0G = el("g", {}, ink), tSc = W("n2", 13) - 0.08, bigOn = (t) => t < tSc || t >= S("n6") - 0.05;
  N.ups.push((t) => { g0G.setAttribute("display", bigOn(t) ? "inline" : "none"); gG.setAttribute("display", bigOn(t) ? "none" : "inline"); });
  const n0h = hero(g0G, "nezuko", 400, Y0 + 590, 1.9, -1); n0h.turn(0, 0.7, 0).face(0, "closed").key(0, "stand", 0).turn(S("n2") + 0.1, 0, 0.3).face(S("n2") + 0.2, "neutral").face(W("n2", 7), "sad").turn(S("n6") - 0.3, 0.7, 0).face(S("n6") - 0.3, "closed");
  const hm = el("g", {}, g0G); out(hm, "プイ", 850, Y0 - 520, 150, "#FFFDF6", 8, "Patrick Hand"); out(hm, "HMPH!", 850, Y0 - 400, 84, PINK, 8);
  N.ups.push((t) => hm.setAttribute("display", t < S("n2") + 0.1 || t >= S("n6") - 0.05 ? "inline" : "none"));
  N.plate(800, Y0 - 560, "NEZUKO", S("n2") + 0.15, { size: 70, until: tSc });
  const fa = N.win(W("n2", 7) - 0.05, tSc); el("path", { d: `M560,${Y0 - 330} H1040 L1020,${Y0 - 40} H540 Z`, fill: "#0D0D0D", opacity: 0.92 }, fa); L.pop(fa, "PEOPLE EATEN", 790, Y0 - 262, 60, W("n2", 7), "#FFFDF6", "Anton", "pop", -2); L.pop(fa, "0", 690, Y0 - 100, 150, W("n2", 9), RED, "Anton", "slap", -2); L.pop(fa, "IN 2 YEARS", 890, Y0 - 120, 62, W("n2", 11), "#F2C230", "Anton", "pop", -2);
  // the test: Sanemi cuts his own arm and holds it out; she drools, pants, turns away
  const sa = hero(gG, "sanemi", 290, FL, 1.3, -1); sa.turn(0, 0.5, 0).face(0, "smirk").key(0, "drawn", 0).sword(0, true, true).key(W("n2", 15) - 0.05, { torso: 8, aR: -100, eR: -30, aL: -70, eL: -40 }, 0.12).key(W("n2", 19), "point", 0.25).sword(W("n2", 19), false, false).face(W("n2", 19), "shout").face(W("n3", 6) + 0.2, "wow");
  const nz = hero(gG, "nezuko", 800, FL, 1.12, -1); nz.turn(0, -0.5, 0).face(0, "sad").key(0, "stand", 0).face(S("n3"), "strain").key(S("n3"), { torso: 8, head: 6, aL: 16, eL: -30, aR: -16, eR: 30 }, 0.3).key(W("n3", 6), STAND, 0.25).turn(W("n3", 6), 0.75, 0.22).face(W("n3", 6) + 0.1, "closed");
  N.plate(250, FL - 965, "SANEMI", W("n2", 14), { size: 60, sub: "Wind Hashira", until: W("n2", 19) - 0.05 });
  X.slash(430, FL - 420, 150, -60, 40, W("n2", 15), { p: gG });
  const bl = N.win(W("n2", 15) + 0.05, S("n4") - 0.08); gG.appendChild(bl); const BX = 548, BY = FL - 622;
  el("path", { d: `M${BX - 46},${BY - 6} L${BX + 6},${BY + 8}`, stroke: "#C2242E", "stroke-width": 9, "stroke-linecap": "round" }, bl);
  [0, 1, 2].forEach((i) => { const d = el("path", { d: "M0,-14 Q10,2 0,10 Q-10,2 0,-14 Z", fill: "#C2242E", stroke: "#5E0E16", "stroke-width": 3 }, bl); N.ups.push((t) => { const u = ((t - W("n2", 19) - i * 0.33) % 1 + 1) % 1; d.setAttribute("transform", `translate(${BX - 20 + i * 4},${(BY + 14 + u * u * 300).toFixed(1)})`); d.setAttribute("opacity", t < W("n2", 19) ? 0 : (1 - u * 0.7).toFixed(2)); }); });
  const dr = N.win(S("n3") + 0.1, W("n3", 6) + 0.05); gG.appendChild(dr); [0, 1].forEach((i) => { const d = el("path", { d: "M0,-22 Q15,4 0,16 Q-15,4 0,-22 Z", fill: "#CFEFFF", stroke: "#5B8FB0", "stroke-width": 4 }, dr); N.ups.push((t) => { const u = ((t - S("n3") - i * 0.4) % 0.8 + 0.8) % 0.8 / 0.8; d.setAttribute("transform", `translate(${786 + i * 26},${(FL - 492 + u * u * 230).toFixed(1)})`); d.setAttribute("opacity", (1 - u * 0.6).toFixed(2)); }); });
  const pu = N.win(W("n3", 6) + 0.12, S("n4") - 0.08); gG.appendChild(pu); out(pu, "プイ", 600, FL - 800, 150, "#FFFDF6", -6, "Patrick Hand"); out(pu, "HMPH!", 600, FL - 690, 84, PINK, -6);
  const lab = N.win(W("n2", 19), S("n3") - 0.05); gG.appendChild(lab); el("path", { d: `M40,${FL - 1010} H1040 L1020,${FL - 880} H60 Z`, fill: "#0D0D0D", opacity: 0.9 }, lab); L.pop(lab, "“IT'S TIME TO EAT!”", 540, FL - 912, 84, W("n2", 19), "#FFFDF6", "Anton", "slap", -1);
  const hookOn = (t) => t < S("n2") - 0.03 || t >= tR, c0 = ink.childNodes.length; N.band(Y0, ["YOU HAVE NO", 150], ["SELF-CONTROL.", 150], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(c0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  const ch = N.win(W("n6", 5) - 0.05, tR); el("path", { d: `M560,${Y0 - 770} H1060 L1040,${Y0 - 640} H540 Z`, fill: "#0D0D0D", opacity: 0.92 }, ch); L.pop(ch, "MANGA CHAPTER 47:", 800, Y0 - 680, 58, W("n6", 5), "#F2C230", "Anton", "pop", -1);
  // ---------- B2: the meta-analysis: if-then plans
  const Y2 = Y(2), FL2 = Y2 + 150; N.floor(Y2 - 150);
  L.pop(ink, "Gollwitzer & Sheeran, 2006 · 94 tests, 8,461 people", 540, Y2 - 900, 34, S("n4") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "THE IF-THEN PLAN", 540, Y2 - 790, 96, S("n4") - 0.06, INKC, "Anton", false, -2);
  const card = (x, y, w, h, fill, at) => { const g = el("g", { opacity: 0 }, ink); D2.card(g, x, y, w, h, fill); N.ups.push((t) => g.setAttribute("opacity", t >= at ? 1 : 0)); return g; };
  const c1 = card(300, Y2 - 610, 440, 170, "#FFE9A8", W("n4", 8) - 0.05); D2.txt(c1, "IF", 150, Y2 - 590, 70, RED, "Anton"); D2.txt(c1, "the alarm rings", 350, Y2 - 592, 54, INKC, "Caveat");
  const c2 = card(780, Y2 - 610, 440, 170, "#CDEBC4", W("n4", 11) - 0.05); D2.txt(c2, "THEN", 648, Y2 - 590, 62, "#2F6A22", "Anton"); D2.txt(c2, "shoes on", 860, Y2 - 592, 54, INKC, "Caveat");
  L.arrow(ink, 505, Y2 - 610, 575, Y2 - 610, W("n4", 11), { color: INKC, w: 9 });
  const bars = [["GOAL ONLY", 300, "#B9B4A6", W("n4", 15)], ["GOAL + IF-THEN PLAN", 760, RED, W("n4", 17)]];
  bars.forEach(([name, w, col, at], i) => { const y = Y2 - 420 + i * 120; L.pop(ink, name, 150, y - 8, 38, at - 0.1, INKC, "Anton", false).setAttribute("text-anchor", "start"); const r = el("rect", { x: 150, y, width: 0, height: 58, rx: 10, fill: col, stroke: INKC, "stroke-width": 5 }, ink); N.ups.push((t) => r.setAttribute("width", (w * ease(clamp((t - at) / 0.45, 0, 1))).toFixed(0))); });
  L.pop(ink, "reached the goal", 540, Y2 - 172, 44, W("n4", 17) + 0.2, INKC, "Caveat", false); L.pop(ink, "medium-to-large effect (d = 0.65)", 540, Y2 - 120, 36, W("n4", 18), L.GREY, "Patrick Hand", false);
  const kai = mk(ink, "kai", 300, Y2 + 215, 0.62, S("n4") + 0.1); kai.face(0, "think").face(W("n4", 15), "grin").key(W("n4", 17), "cheer", 0.3); const rue = mk(ink, "rue", 780, Y2 + 215, 0.62, S("n4") + 0.2); rue.face(0, "think").face(W("n4", 17), "grin").key(W("n4", 17) + 0.1, "cheer", 0.3);
  L.pop(N.win(W("n4", 1) - 0.05, W("n4", 8) - 0.08), "94 TESTS", 540, Y2 - 560, 150, W("n4", 1), RED, "Anton", "slap", -3);
  // ---------- B3: two years earlier: while she slept, Urokodaki planted hers
  const Y3 = Y(3), FL3 = Y3 + 300; DSK.room(ink, 540, Y3 - 60, 1700, 2100);
  el("rect", { x: -400, y: Y3 - 1100, width: 1900, height: 2000, fill: "#101A33", opacity: 0.38 }, ink);
  const ur = hero(ink, "urokodaki", 250, FL3, 1.25, -1); ur.turn(0, 0.5, 0).key(0, "kneel", 0).sword(0, false, false);
  const nzs = hero(ink, "nezuko", 780, FL3, 1.15, -1); nzs.turn(0, -0.3, 0).face(0, "closed").key(0, "kneel", 0); D3.zzz(ink, 900, FL3 - 500, S("n5") - 0.1, S("n6"));
  N.plate(270, FL3 - 720, "UROKODAKI", W("n5", 6), { size: 56, sub: "her teacher", subFill: "#FFFDF6", until: S("nv") - 0.05 });
  const say = N.win(S("nv") - 0.03, S("n6") - 0.06); bubble(say, 540, Y3 - 690, 900, 310, ["“ALL HUMANS ARE YOUR FAMILY.", "PROTECT HUMANS.”", ""], 68, -280, "Anton"); L.pop(say, "人間は皆お前の家族だ。人間を守れ。", 540, Y3 - 590, 42, S("nv") + 0.1, "#3B2A22", "Patrick Hand", false);
  const pl = N.win(W("nv", 5) - 0.05, S("n6") - 0.06); const pg = el("g", {}, pl); D2.card(pg, 320, Y3 + 470, 400, 130, "#FFE9A8"); D2.txt(pg, "IF", 180, Y3 + 492, 60, RED, "Anton"); D2.txt(pg, "a human", 360, Y3 + 490, 54, INKC, "Caveat"); D2.card(pg, 770, Y3 + 470, 400, 130, "#CDEBC4"); D2.txt(pg, "THEN", 650, Y3 + 492, 54, "#2F6A22", "Anton"); D2.txt(pg, "protect", 850, Y3 + 490, 54, INKC, "Caveat");
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("n2") - 0.05, 560, Y0 - 300, 1.22, -2, 1], [W("n2", 7) - 0.1, 620, Y0 - 260, 1.12, 1],
    [tSc, 540, Y0 + 60, 1.0, 0, 1], [W("n2", 15) - 0.05, 500, Y0 + 40, 1.08, -1], [W("n2", 19), 560, Y0 + 20, 1.05, 1],
    [S("n3") - 0.05, 740, Y0 + 60, 1.4, -1, 1], [W("n3", 3), 760, Y0 + 50, 1.5, 1], [W("n3", 6) - 0.05, 640, Y0 + 20, 1.18, 0, 1],
    [S("n4") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("n4", 8) - 0.1, 540, Y2 - 360, 1.06, -1], [W("n4", 15) - 0.1, 520, Y2 - 300, 1.04, 1],
    [S("n5") - 0.1, 540, Y3 + 40, 1.0, 0, 1], [W("n5", 6), 500, Y3 - 20, 1.06, -1], [S("nv") - 0.05, 540, Y3 - 140, 1.03, 1, 1], [W("nv", 5) - 0.05, 540, Y3 + 20, 1.0, -1],
    [S("n6") - 0.05, 560, Y0 - 300, 1.22, 1, 1], [W("n6", 5) - 0.05, 620, Y0 - 380, 1.12, -1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "pop", at: S("n2") + 0.15, gain: -8 }, { type: "slap", at: W("n2", 9), gain: -8 }, { type: "slash", at: W("n2", 15), gain: -9 }, { type: "drop", at: W("n2", 19) + 0.1, gain: -10 }, { type: "slap", at: W("n2", 19), gain: -9 },
      { type: "heart", at: S("n3") + 0.1, gain: -8 }, { type: "heart", at: W("n3", 3), gain: -8 }, { type: "slap", at: W("n3", 6) + 0.12, gain: -6 },
      { type: "slap", at: W("n4", 1), gain: -8 }, { type: "pop", at: W("n4", 8), gain: -8 }, { type: "pop", at: W("n4", 11), gain: -8 }, { type: "blip", at: W("n4", 15), gain: -9 }, { type: "chime", at: W("n4", 17), gain: -9 },
      { type: "pop", at: S("nv"), gain: -8 }, { type: "chime", at: W("nv", 5), gain: -9 }, { type: "pop", at: W("n6", 5), gain: -8 }],
    punches: [{ t: W("n2", 15), z: 1.06 }, { t: W("n3", 6) + 0.12, z: 1.07 }, { t: W("n4", 1), z: 1.05 }], shakes: [{ t: W("n2", 15), a: 8 }, { t: W("n3", 1), a: 5 }, { t: W("n3", 3), a: 6 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick && DSK.tick(t); } });
})();
