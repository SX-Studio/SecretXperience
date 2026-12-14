/* Short 37: "You're never good enough." — Demon Slayer, Mugen Train arc E7 "Set Your Heart Ablaze" (film: Mugen Train).
   Rengoku, dying after shielding the juniors (「柱ならば…後輩の盾となるのは当然だ」), tells Tanjiro:
   「己の弱さやふがいなさに…どれだけ打ちのめされようと…心を燃やせ。」 ("No matter how devastated you may be by your own weakness or uselessness… set your heart ablaze.")
   Tanjiro, afterwards: 「何かひとつできるようになっても…またすぐ…目の前に分厚い壁があるんだ…」 (he masters one thing and there is another thick wall in front of him).
   The wall is our picture of his line, not a thing in the scene. Tanjiro beheads Gyutaro in a group effort (Entertainment District E11);
   Muzan calls it the first Upper Rank killed in 113 years (Swordsmith Village E1).
   Breines & Chen (2012), study 3: students who failed a hard test and were then prompted to be self-compassionate studied longer for the next one.
   Rule 21: THE WALL is on screen from frame 0 and is where the final line lands. Care: his death is one plain clause; no wound, no blood. */
(function () {
  const K = SHORT({ keys: { never: 1, "enough.": 1, Tanjiro: 1, "A Hashira": 1, died: 1, shielding: 1, master: 1, another: 1, thick: 1, "wall.": 1, dying: 1, answered: 1, failed: 1, hard: 1, kind: 1, "themselves,": 1, longer: 1, helped: 1, "Upper": 1, "Rank.": 1, always: 1, heart: 1, ablaze: 1, "anyway.": 1 },
    noCap: ["t1", "rv"], capStyle: "big", capY: 1390, fix: { t2: { 2: "Tanjiro", 5: "A Hashira" }, t3: { 14: "answered:" }, t5: { 5: "test," }, t6: { 6: "Upper", 7: "Rank." } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), D2 = DS2(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const tR = W("t7", 8) + 0.3, GOLD = "#F2C230", FLAME = "#FFB24A";
  H.designs.tanjiroMT = Object.assign({}, H.designs.tanjiro, { box: null });
  const STAND = { torso: 0, head: 0, lL: 0, kL: 0, lR: 0, kR: 0, aL: 6, eL: -10, aR: -6, eR: 10, bL: 0, bR: 0 }, BOWED = Object.assign({}, STAND, { torso: 7, head: 20, aL: 10, aR: -10 });
  const wreck = (p, fl, all) => { if (all) D2.carriage(p, 930, fl + 60, 0.85, 82); D2.carriage(p, 560, fl + 36, 0.8, 7); D2.train(p, 150, fl + 44, 0.85, { tilt: -15 });
    [[90, -330, 60], [40, -430, 80], [110, -540, 100]].forEach(([x, y, r], i) => el("circle", { cx: x, cy: fl + y, r, fill: "#8A8FA0", opacity: 0.22 - i * 0.05 }, p)); };
  // a thick stone wall: front face of blocks, a darker side face that shows how deep it is
  const wall = (p, x, top, bot, depth) => { const g = el("g", {}, p); el("path", { d: `M${x},${top} l${-depth},${-70} V${bot - 50} L${x},${bot} Z`, fill: "#4A4658", stroke: INKC, "stroke-width": 6, "stroke-linejoin": "round" }, g);
    el("rect", { x, y: top, width: 900, height: bot - top, fill: "#77738A", stroke: INKC, "stroke-width": 6 }, g);
    for (let r = 0, y = top; y < bot; y += 150, r++) { el("path", { d: `M${x},${y} H${x + 900}`, stroke: "#3B3748", "stroke-width": 5 }, g); for (let bx = x + (r % 2 ? 110 : 220); bx < x + 900; bx += 220) el("path", { d: `M${bx},${y} v150`, stroke: "#3B3748", "stroke-width": 5 }, g);
      el("path", { d: `M${x - depth},${y - 70} L${x},${y}`, stroke: "#2E2A3A", "stroke-width": 4 }, g); }
    return g; };
  // ---------- B0: frame 0: Tanjiro, head down, in front of a thick wall. Also where the wall line (t3) and the last line (t7) play
  const Y0 = Y(0), FL0 = Y0 + 340, WX = 760;
  D2.dawn(ink, -700, 1900, Y0 - 1900, FL0, { sunX: 300, gh: 770, u: () => 1 }); wreck(ink, FL0, false); wall(ink, WX, Y0 - 2100, FL0 + 90, 120);
  el("rect", { x: -700, y: FL0 + 88, width: 2600, height: 580, fill: "#3E4A3A" }, ink);
  const t0 = hero(ink, "tanjiroMT", 380, FL0 + 30, 1.7, -1); t0.turn(0, 0.5, 0).face(0, "sad").key(0, BOWED, 0).sword(0, false, false).hands(0, "fist", "fist").cry(0, S("t3") + 0.3)
    .face(S("t3"), "strain").key(S("t3") - 0.05, STAND, 0.25).key(W("t3", 5) - 0.16, "windup", 0.12).key(W("t3", 5), "punch", 0.08).face(W("t3", 5), "shout").key(W("t3", 8) + 0.1, BOWED, 0.4).face(W("t3", 8) + 0.1, "sad")
    .key(S("t7") - 0.1, BOWED, 0).face(S("t7") - 0.1, "sad").key(W("t7", 4) - 0.1, Object.assign({}, STAND, { head: -8, aL: 20, eL: -100, aR: -20, eR: 100 }), 0.3).face(W("t7", 4) - 0.1, "determined").face(W("t7", 8), "shout")
    .key(tR, BOWED, 0).face(tR, "sad").cry(tR, 1e9);
  N.plate(400, Y0 - 800, "TANJIRO", S("t2") + 0.05, { size: 70, until: W("t2", 5) - 0.1 });
  const wq = N.win(S("t3") - 0.05, W("t3", 9) - 0.06); el("rect", { x: 40, y: Y0 - 1075, width: 700, height: 250, rx: 22, fill: "#0D0D0D", opacity: 0.9 }, wq);
  L.pop(wq, "MASTER ONE THING…", 390, Y0 - 975, 74, S("t3"), "#FFFDF6", "Anton", "pop", -2); L.pop(wq, "ANOTHER THICK WALL.", 390, Y0 - 870, 78, W("t3", 5), GOLD, "Anton", "slap", -2);
  ["分", "厚", "い", "壁"].forEach((k, i) => L.pop(wq, k, 930, Y0 - 760 + i * 124, 112, W("t3", 7) + i * 0.05, "#E9E6F2", "Patrick Hand", false));
  X.impact(W("t3", 5) + 0.02, { dur: 0.06 }); X.dust(WX - 130, Y0 - 330, W("t3", 5) + 0.02, { n: 7 });
  const fin = N.win(S("t7") - 0.05, tR); const aw = N.win(W("t7", 2) - 0.05, W("t7", 4) - 0.06); el("rect", { x: 790, y: Y0 - 1290, width: 560, height: 150, rx: 16, fill: "#0D0D0D", opacity: 0.92, transform: `rotate(-3 1070 ${Y0 - 1215})` }, aw); L.pop(aw, "ANOTHER WALL.", 1070, Y0 - 1184, 84, W("t7", 2), GOLD, "Anton", "slap", -3);
  const hb = el("g", {}, fin); el("rect", { x: 20, y: Y0 - 1010, width: 700, height: 230, rx: 22, fill: "#1A0E08", opacity: 0.88 }, hb); N.ups.push((t) => hb.setAttribute("display", t >= W("t7", 4) - 0.05 ? "inline" : "none"));
  L.pop(fin, "SET YOUR HEART", 370, Y0 - 920, 84, W("t7", 4), "#FFFDF6", "Anton", "pop", -2); L.pop(fin, "ABLAZE ANYWAY.", 370, Y0 - 822, 92, W("t7", 7), FLAME, "Anton", "slap", -2);
  // the flame over his heart
  const fl = el("g", {}, fin), fcx = 404, fcy = Y0 - 300; const f1 = el("path", { d: "M0,56 C-52,30 -44,-26 -12,-58 C-10,-30 6,-26 10,-48 C44,-14 54,30 0,56 Z", fill: "#FF7A2E", stroke: INKC, "stroke-width": 5, "stroke-linejoin": "round" }, fl), f2 = el("path", { d: "M0,46 C-26,30 -22,0 -4,-18 C0,0 12,2 12,-10 C28,12 28,34 0,46 Z", fill: "#FFD66B" }, fl);
  N.ups.push((t) => { const on = t >= W("t7", 6) - 0.05 && t < tR, u = clamp((t - W("t7", 6) + 0.05) / 0.25, 0, 1), k = (0.4 + 0.9 * u) * (1 + 0.08 * Math.sin(t * 26)); fl.setAttribute("display", on ? "inline" : "none"); fl.setAttribute("transform", `translate(${fcx},${fcy}) scale(${k.toFixed(3)},${(k * (1 + 0.06 * Math.sin(t * 19 + 1))).toFixed(3)})`); });
  X.flame(400, Y0 - 300, 330, -200, -20, W("t7", 6), { dur: 0.9, w: 70 });
  const hookOn = (t) => t < S("t2") - 0.03 || t >= tR, n0 = ink.childNodes.length; N.band(Y0, ["YOU'RE NEVER", 138], ["GOOD ENOUGH.", 150], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: sunrise by the wreck: the Hashira who shielded him, and what he said before he went
  const Y1 = Y(1), FL1 = Y1 + 200, tB = W("t3", 9) - 0.06; D2.dawn(ink, -700, 1900, Y1 - 1195, FL1, { sunX: 500, gh: 690, u: () => 1 }); wreck(ink, FL1, true);
  const tj = hero(ink, "tanjiroMT", 130, FL1 + 120, 1.3, -1); tj.turn(0, 0.5, 0).face(0, "sad").key(0, "kneel", 0).sword(0, false, false).cry(0, 1e9).face(W("rv", 13), "wow");
  const rg = hero(ink, "rengoku", 840, FL1 + 110, 1.45, -1); rg.turn(0, -0.4, 0).face(0, "closed").key(0, "kneel", 0).sword(0, false, false).face(tB, "smile").face(S("rv"), "talk").face(W("rv", 16) + 0.7, "smile");
  N.plate(640, Y1 - 500, "RENGOKU", W("t2", 5), { size: 62, sub: "Flame Hashira", subFill: "#FFFDF6", until: S("t3") - 0.1 });
  const h2 = N.win(W("t2", 5) - 0.08, S("t3") - 0.05); el("path", { d: `M-200,${Y1 - 1000} H1300 V${Y1 - 640} L-200,${Y1 - 590} Z`, fill: "#0D0D0D", opacity: 0.94 }, h2);
  L.pop(h2, "A HASHIRA JUST DIED", 540, Y1 - 850, 96, W("t2", 5), "#FFFDF6", "Anton", "slap", -2); L.pop(h2, "SHIELDING HIM.", 540, Y1 - 690, 140, W("t2", 9), RED, "Anton", "slap", -2);
  const me = N.win(tB, S("rv") - 0.05); el("rect", { x: 430, y: Y1 - 880, width: 580, height: 120, rx: 16, fill: "#0D0D0D", opacity: 0.92, transform: `rotate(-3 720 ${Y1 - 820})` }, me); L.pop(me, "MOMENTS EARLIER", 720, Y1 - 796, 76, tB, GOLD, "Anton", "slap", -3);
  const kq = N.win(S("rv") - 0.05, S("t5") - 0.08); { const nb = ink.childNodes.length; N.burst(540, Y1 - 700, 120, 900, 26, FLAME, 0.2); Array.from(ink.childNodes).slice(nb).forEach((nd) => { if (nd !== kq) kq.appendChild(nd); }); }
  el("rect", { x: 50, y: Y1 - 1010, width: 980, height: 560, rx: 26, fill: "#1A0E08", opacity: 0.86 }, kq);
  L.pop(kq, "NO MATTER HOW DEVASTATED", 540, Y1 - 910, 72, S("rv"), "#FFFDF6", "Anton", "pop", -2); L.pop(kq, "BY YOUR OWN WEAKNESS", 540, Y1 - 820, 72, W("rv", 7), "#FFFDF6", "Anton", "pop", -2); L.pop(kq, "OR USELESSNESS…", 540, Y1 - 730, 72, W("rv", 11), "#FFFDF6", "Anton", "pop", -2);
  L.pop(kq, "SET YOUR HEART ABLAZE.", 540, Y1 - 595, 100, W("rv", 13), FLAME, "Anton", "slap", -2); L.pop(kq, "己の弱さやふがいなさに…どれだけ打ちのめされようと…心を燃やせ", 540, Y1 - 510, 30, W("rv", 13) + 0.1, "#F4E3A1", "Patrick Hand", false);
  X.flame(760, Y1 - 60, 300, -200, 10, W("rv", 13), { dur: 0.9, w: 70 }); X.flash(W("rv", 13), { dur: 0.18, col: "#FFE2A8" });
  // ---------- B2: the study: failed a hard test, a prompt to be kind to themselves, time spent studying for the next one
  const Y2 = Y(2); N.floor(Y2 - 150);
  L.pop(ink, "Breines & Chen, 2012 · university students", 540, Y2 - 900, 36, S("t5") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "AFTER FAILING A HARD TEST…", 540, Y2 - 790, 76, S("t5") - 0.06, INKC, "Anton", false, -2);
  const paper = (p, x, y, rot) => { const g = el("g", { transform: `rotate(${rot} ${x} ${y})` }, p); el("rect", { x: x - 100, y: y - 130, width: 200, height: 260, rx: 8, fill: "#FFFDF6", stroke: INKC, "stroke-width": 5 }, g); [0, 1, 2, 3, 4].forEach((i) => el("path", { d: `M${x - 70},${y - 40 + i * 32} h${i % 2 ? 110 : 140}`, stroke: "#B9B4A6", "stroke-width": 6, "stroke-linecap": "round" }, g));
    el("circle", { cx: x + 46, cy: y - 78, r: 40, fill: "none", stroke: RED, "stroke-width": 7 }, g); D2.txt(g, "F", x + 46, y - 56, 62, RED, "Anton"); return g; };
  const st1 = N.win(S("t5") - 0.02, W("t5", 14) - 0.06); { const pg = el("g", { transform: `translate(290 ${Y2 - 500}) scale(1.45) translate(-290 ${-(Y2 - 500)})` }, st1); paper(pg, 290, Y2 - 500, -6); } L.pop(st1, "FAILED", 290, Y2 - 250, 76, W("t5", 2), RED, "Anton", "slap", -3);
  const note = el("g", {}, st1); N.ups.push((t) => note.setAttribute("display", t >= W("t5", 8) - 0.05 ? "inline" : "none")); D2.card(note, 745, Y2 - 500, 470, 380, "#E6F4DC"); D2.txt(note, "then, a prompt:", 745, Y2 - 610, 46, "#3B2A22", "Patrick Hand");
  L.pop(st1, "BE KIND", 745, Y2 - 490, 104, W("t5", 10), "#2F6A22", "Anton", "pop", -2); L.pop(st1, "TO YOURSELF", 745, Y2 - 390, 78, W("t5", 12), "#2F6A22", "Anton", false, -2);
  const st2 = N.win(W("t5", 14) - 0.06, S("t6")); L.pop(st2, "TIME SPENT STUDYING FOR THE NEXT TEST", 540, Y2 - 690, 50, W("t5", 14) - 0.05, INKC, "Anton", false);
  [["NO KINDNESS PROMPT", 0.52, "#B9B4A6", W("t5", 14) - 0.05], ["KIND TO THEMSELVES", 0.92, "#8BC46A", W("t5", 15)]].forEach(([name, v, col, at], i) => { const y = Y2 - 640 + i * 170; const r = el("rect", { x: 190, y, width: 0, height: 116, rx: 12, fill: col, stroke: INKC, "stroke-width": 5 }, st2), lab = D2.txt(st2, name, 212, y + 76, 50, INKC, "Anton"); lab.setAttribute("text-anchor", "start");
    N.ups.push((t) => { const u = ease(clamp((t - at) / 0.5, 0, 1)); r.setAttribute("width", t >= at ? (160 + v * 560 * u).toFixed(0) : 0); lab.setAttribute("opacity", t >= at ? 1 : 0); }); });
  L.pop(st2, "LONGER ↑", 560, Y2 - 240, 104, W("t5", 15), "#2F6A22", "Anton", "slap", -3); L.pop(st2, "one experiment · direction shown, not the size", 540, Y2 - 172, 34, W("t5", 15) + 0.2, L.GREY, "Patrick Hand", false);
  L.pop(ink, "never feel good enough?", 540, Y2 - 112, 42, W("t5", 8), "#2F6A22", "Patrick Hand", false); L.pop(ink, "talk to someone you trust", 540, Y2 - 64, 42, W("t5", 8) + 0.05, "#2F6A22", "Patrick Hand", false);
  const kai = mk(ink, "kai", 105, Y2 + 10, 0.5, S("t5") + 0.1); kai.face(0, "sad").face(W("t5", 10), "neutral").face(W("t5", 15), "smile"); const rue = mk(ink, "rue", 980, Y2 + 10, 0.5, W("t5", 8)); rue.face(0, "smile").key(W("t5", 15), "cheer", 0.3);
  // ---------- B3: later: the Entertainment District, an Upper Rank goes down (a team effort; no blade on a neck is shown)
  const Y3 = Y(3), FL3 = Y3 + 200, tCut = W("t6", 3); D2.night(ink, -700, 1900, Y3 - 1400, FL3, { moon: [820, Y3 - 900, 90], seed: 5 });
  [[-80, 520], [240, 380], [520, 600], [800, 440], [1060, 540]].forEach(([x, h], i) => { el("rect", { x, y: FL3 - h, width: 250, height: h, fill: "#141A30", stroke: "#0A0E1C", "stroke-width": 5 }, ink); el("path", { d: `M${x - 30},${FL3 - h} h310 l-40,-46 h-230 Z`, fill: "#0E1326" }, ink); [0, 1].forEach((c) => el("rect", { x: x + 46 + c * 100, y: FL3 - h + 70, width: 58, height: 84, fill: "#F2B25A", opacity: 0.5 + 0.2 * ((i + c) % 2) }, ink)); });
  el("rect", { x: -700, y: FL3, width: 2600, height: 900, fill: "#232A3C" }, ink); el("path", { d: `M-700,${FL3} H1900`, stroke: INKC, "stroke-width": 6 }, ink);
  const gyG = el("g", {}, ink), gy = hero(gyG, "gyutaro", 810, FL3 + 90, 1.3, -1); gy.turn(0, -0.5, 0).face(0, "smirk").key(0, "slump", 0).face(tCut, "wow"); N.ups.push((t) => gyG.setAttribute("opacity", (1 - clamp((t - tCut - 0.25) / 0.7, 0, 1)).toFixed(2)));
  DSK.ash(ink, 810, FL3 - 300, 300, tCut + 0.2, S("t7"), { n: 40 });
  const t3h = hero(ink, "tanjiroMT", 250, FL3 + 100, 1.35, -1); t3h.turn(0, 0.5, 0).face(0, "determined").key(0, "kamae", 0).sword(0, true, true).key(tCut - 0.3, "sweepBack", 0.14).key(tCut - 0.12, "sweep", 0.1).face(tCut - 0.1, "shout").move(tCut - 0.2, 470, 0.3, { run: null }).key(tCut + 0.5, "drawn", 0.3).face(tCut + 0.6, "tired");
  X.flame(520, FL3 - 420, 380, -160, -10, tCut - 0.14, { dur: 0.7, w: 90 }); X.flash(tCut, { dur: 0.2, col: "#FFE2A8" }); X.impact(tCut + 0.02, { dur: 0.07 }); X.afterimage(t3h, tCut - 0.2, tCut + 0.12, { n: 3, gap: 0.04 });
  N.plate(800, Y3 - 760, "GYUTARO", S("t6"), { size: 58, sub: "Upper Rank Six", subFill: "#F4E3A1", until: tCut + 0.3 });
  const up = N.win(W("t6", 6) - 0.05, S("t7") - 0.05); el("path", { d: `M-200,${Y3 - 1010} H1300 V${Y3 - 650} L-200,${Y3 - 610} Z`, fill: "#0D0D0D", opacity: 0.94 }, up);
  L.pop(up, "AN UPPER RANK: DOWN.", 540, Y3 - 850, 100, W("t6", 6), GOLD, "Anton", "slap", -2); L.pop(up, "FIRST IN 113 YEARS", 540, Y3 - 730, 84, W("t6", 7), "#FFFDF6", "Anton", "pop", -2); L.pop(up, "with Uzui, Zenitsu, Inosuke and Nezuko", 540, Y3 - 660, 46, W("t6", 7) + 0.1, "#FFFDF6", "Patrick Hand", false);
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("t2") - 0.05, 430, Y0 - 500, 1.3, -2, 1], [W("t2", 3), 460, Y0 - 520, 1.36, 1],
    [W("t2", 5) - 0.08, 540, Y1 - 232, 1.0, 0, 1], [W("t2", 9), 580, Y1 - 270, 1.07, 1],
    [S("t3") - 0.05, 540, Y0 - 330, 1.0, 0, 1], [W("t3", 5) - 0.05, 560, Y0 - 350, 1.06, 1], [W("t3", 7), 580, Y0 - 370, 1.0, -1],
    [tB, 720, Y1 - 200, 1.18, -1, 1], [S("rv") - 0.05, 540, Y1 - 232, 1.0, 0, 1], [W("rv", 7), 550, Y1 - 280, 1.04, 1], [W("rv", 13) - 0.05, 540, Y1 - 310, 1.08, -1, 1],
    [S("t5") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("t5", 8) - 0.05, 580, Y2 - 350, 1.05, -1], [W("t5", 14) - 0.06, 540, Y2 - 330, 1.03, 1, 1],
    [S("t6") - 0.1, 540, Y3 - 250, 1.0, 0, 1], [tCut - 0.05, 600, Y3 - 240, 1.08, 1], [W("t6", 6) - 0.05, 540, Y3 - 290, 1.02, -1, 1],
    [S("t7") - 0.05, 800, Y0 - 520, 1.0, 0, 1], [W("t7", 2), 840, Y0 - 900, 1.0, 1], [W("t7", 4) - 0.05, 440, Y0 - 430, 1.12, 0, 1], [W("t7", 7), 440, Y0 - 450, 1.2, -1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "chime", at: 0.0, gain: -14 }, { type: "pop", at: S("t2") + 0.05, gain: -9 }, { type: "slap", at: W("t2", 5), gain: -7 }, { type: "thud", at: W("t2", 9), gain: -7 }, { type: "heart", at: W("t2", 9) + 0.3, gain: -9 },
      { type: "pop", at: S("t3"), gain: -9 }, { type: "thud", at: W("t3", 5), gain: -6 }, { type: "slap", at: tB, gain: -8 }, { type: "pop", at: S("rv"), gain: -11 }, { type: "flame", at: W("rv", 13), gain: -10 },
      { type: "drop", at: W("t5", 2), gain: -10 }, { type: "pop", at: W("t5", 10), gain: -9 }, { type: "blip", at: W("t5", 14) - 0.05, gain: -9 }, { type: "chime", at: W("t5", 15), gain: -9 },
      { type: "flame", at: tCut - 0.14, gain: -8 }, { type: "slash", at: tCut, gain: -8 }, { type: "slap", at: W("t6", 6), gain: -8 }, { type: "thud", at: W("t7", 2), gain: -8 }, { type: "flame", at: W("t7", 6), gain: -10 }, { type: "chime", at: W("t7", 7), gain: -9 }],
    punches: [{ t: W("t2", 5), z: 1.06 }, { t: W("t2", 9), z: 1.07 }, { t: W("t3", 5), z: 1.08 }, { t: W("rv", 13), z: 1.06 }, { t: tCut, z: 1.08 }, { t: W("t6", 6), z: 1.05 }, { t: W("t7", 7), z: 1.06 }],
    shakes: [{ t: W("t2", 9), a: 8 }, { t: W("t3", 5), a: 12 }, { t: tCut, a: 9 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick && DSK.tick(t); } });
})();
