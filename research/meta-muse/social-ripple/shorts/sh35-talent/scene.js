/* Short 35: "You have no talent." — Demon Slayer, Swordsmith Village arc E6 "Aren't You Going to Become a Hashira?" (overall ep. 50).
   Genya's sword snaps on the neck of Hantengu's main body (Upper Rank Four). He says:
   「俺、才能なかったよ、兄ちゃん。呼吸も使えないし、柱にはなれない。」 ("I have no talent, Big Brother. I can't use breathing techniques, and I'll never become a Hashira.")
   Tanjiro: 「柱になるんじゃないのか！不死川玄弥！」 ("Aren't you going to become a Hashira, Genya Shinazugawa?!"). Genya does not make the cut himself
   (「今回だけは…お前に…譲る！」): the ending says "fights on", not "wins". He fights with a double-barrelled gun.
   Tsay & Banaji (2011): professional musicians rated a pianist described as a "natural" above one described as a "striver" with equal achievements.
   The file card ("BREATHING STYLE: NONE") is ours, a picture of his line. Rule 21: the card is on screen from frame 0 and read again in the final line. */
(function () {
  const K = SHORT({ keys: { no: 1, "talent.": 1, Genya: 1, too: 1, chasing: 1, Upper: 1, Rank: 1, sword: 1, "snaps.": 1, musicians: 1, two: 1, equal: 1, "natural,": 1, hard: 1, "worker.": 1, natural: 1, "higher.": 1, Talent: 1, "label.": 1, fights: 1, "gun.": 1, card: 1, "none.": 1, Still: 1, "fight.": 1 },
    noCap: ["g1", "gv", "tv"], capStyle: "big", capY: 1390, fix: { g2: { 1: "Slayer's", 9: "Upper", 10: "Rank" }, g5: { 3: "label." }, g6: { 3: "again:", 6: "none.", 7: "Still" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), D2 = DS2(K, N), D3 = DS3(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const tR = W("g6", 10) + 0.3, GOLD = "#F2C230", PURPLE = "#B79BE8";
  H.designs.genyaSw = Object.assign({}, H.designs.genya, { katana: { blade: "#9AA6B4", edge: "#E6ECF2", guard: "#8A8E96", saya: "#1C212B", grip: "#2A2A2E" } }); H.designs.tanjiroSV = Object.assign({}, H.designs.tanjiro, { box: null });
  const STAND = { torso: 0, head: 0, lL: 0, kL: 0, lR: 0, kR: 0, aL: 6, eL: -10, aR: -6, eR: 10, bL: 0, bR: 0 }, AIM = Object.assign({}, STAND, { aR: -92, eR: -4, torso: 4 }), RECOIL = Object.assign({}, STAND, { aR: -104, eR: -14, torso: -3, head: -4 });
  // ---------- B0: frame 0: Genya with the gun, and his file card. Also where "fights on" (g5) and the last line (g6) play
  const Y0 = Y(0), FL0 = Y0 + 340, CX = 760, CY = Y0 - 285, tFire = W("g5", 9), tFire2 = W("g6", 7) + 0.18, tBack = W("g5", 4) - 0.08;
  DSK.forest(ink, -700, 1900, Y0 - 1900, FL0, { moon: [860, Y0 - 760, 80] }); el("rect", { x: -700, y: FL0 + 60, width: 2600, height: 600, fill: "#141C22" }, ink);
  const g0 = hero(ink, "genya", 240, FL0 + 30, 1.6, -1); g0.turn(0, 0.5, 0).face(0, "determined").key(0, AIM, 0).sword(0, true, false)
    .face(S("g2"), "sad").key(S("g2"), Object.assign({}, STAND, { head: 12, aR: -30, eR: -20 }), 0.3)
    .key(tBack, AIM, 0).face(tBack, "determined").key(tFire, RECOIL, 0.06).face(tFire, "shout").key(tFire + 0.25, AIM, 0.25).face(S("g6") - 0.05, "determined").key(tFire2, RECOIL, 0.06).face(tFire2, "shout").key(tFire2 + 0.22, AIM, 0.2).key(tR, AIM, 0).face(tR, "determined");
  N.plate(260, Y0 - 900, "GENYA", S("g2") + 0.05, { size: 72, until: W("g2", 6) - 0.1 });
  // the file card (ours): BREATHING STYLE: NONE
  const card = el("g", { transform: `rotate(3 ${CX} ${CY})` }, ink); el("rect", { x: CX - 190, y: CY - 125, width: 380, height: 250, rx: 16, fill: "#FFFDF6", stroke: INKC, "stroke-width": 7 }, card);
  el("path", { d: `M${CX - 190},${CY - 65} V${CY - 109} a16,16 0 0 1 16,-16 H${CX + 174} a16,16 0 0 1 16,16 V${CY - 65} Z`, fill: "#1E1B2E" }, card); D2.txt(card, "FILE: GENYA", CX, CY - 80, 38, "#FFFDF6", "Anton");
  D2.txt(card, "BREATHING STYLE", CX, CY - 14, 44, INKC, "Anton"); el("rect", { x: CX - 150, y: CY + 2, width: 300, height: 106, rx: 12, fill: "#3A0E12", stroke: RED, "stroke-width": 7 }, card); D2.txt(card, "NONE", CX, CY + 92, 100, "#FF7A6A", "Anton"); N.ups.push((t) => card.setAttribute("display", t >= S("g2") - 0.03 && t < tBack ? "none" : "inline"));
  const fo = N.win(W("g5", 5) - 0.05, S("g6") - 0.05); el("path", { d: `M-200,${Y0 - 1130} H1300 V${Y0 - 890} L-200,${Y0 - 850} Z`, fill: "#0D0D0D", opacity: 0.94 }, fo); L.pop(fo, "GENYA FIGHTS ON.", 540, Y0 - 940, 124, W("g5", 5), GOLD, "Anton", "slap", -2);
  // muzzle flash
  const mz = el("g", {}, ink), MX = 1040, MY = Y0 - 457; el("path", { d: "M0,0 L60,-40 L42,-8 L110,0 L42,8 L60,40 Z M0,0 L16,-60 L12,-12 Z M0,0 L16,60 L12,12 Z", fill: "#FFE38A", stroke: "#FF9A2E", "stroke-width": 6, "stroke-linejoin": "round" }, mz);
  N.ups.push((t) => { const u = Math.min(...[tFire, tFire2].map((f) => (t >= f ? (t - f) / 0.12 : 9))); mz.setAttribute("display", u < 1 ? "inline" : "none"); mz.setAttribute("transform", `translate(${MX},${MY}) scale(${(0.7 + u * 0.7).toFixed(2)})`); });
  X.flash(tFire, { dur: 0.14, col: "#FFE9B0" }); X.flash(tFire2, { dur: 0.12, col: "#FFE9B0" });
  const ring = el("ellipse", { cx: CX, cy: CY + 55, rx: 186, ry: 78, fill: "none", stroke: GOLD, "stroke-width": 9, "stroke-dasharray": 900, "stroke-dashoffset": 900, transform: `rotate(1 ${CX} ${CY})` }, ink);
  N.ups.push((t) => { const a = W("g6", 4), u = clamp((t - a) / 0.35, 0, 1); ring.setAttribute("stroke-dashoffset", (900 * (1 - u)).toFixed(0)); ring.setAttribute("display", t >= a && t < tR ? "inline" : "none"); });
  const hookOn = (t) => t < S("g2") - 0.03 || t >= tR, n0 = ink.childNodes.length; N.band(Y0, ["YOU HAVE", 140], ["NO TALENT.", 168], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: the chase and the snapped sword; "I have no talent"; Tanjiro's answer
  const Y1 = Y(1), FL1 = Y1 + 200, tCh = W("g2", 6) - 0.08, tSnap = W("g2", 15), tQ = S("gv") - 0.05, tT = S("tv") - 0.05;
  DSK.forest(ink, -700, 1900, Y1 - 1195, FL1, { moon: [200, Y1 - 900, 70] }); el("rect", { x: -700, y: FL1 + 60, width: 2600, height: 640, fill: "#141C22" }, ink);
  const gA = el("g", {}, ink), gB = el("g", {}, ink); N.ups.push((t) => { gA.setAttribute("display", t < tQ ? "inline" : "none"); gB.setAttribute("display", t >= tQ ? "inline" : "none"); });
  // the Upper Rank's tiny main body, running (ours: a small horned figure; no neck shot)
  const imp = el("g", {}, gA); el("ellipse", { cx: 0, cy: -34, rx: 30, ry: 36, fill: "#6B5A7A", stroke: INKC, "stroke-width": 5 }, imp); el("circle", { cx: 6, cy: -82, r: 24, fill: "#B9A6C4", stroke: INKC, "stroke-width": 5 }, imp);
  el("path", { d: "M-6,-102 l-6,-22 l14,16 Z M16,-102 l8,-20 l6,20 Z", fill: "#3B2A44", stroke: INKC, "stroke-width": 4, "stroke-linejoin": "round" }, imp); el("circle", { cx: 16, cy: -84, r: 5, fill: "#FF5A4A" }, imp);
  const lg1 = el("path", { d: "M-10,-4 l-14,22", stroke: INKC, "stroke-width": 9, "stroke-linecap": "round" }, imp), lg2 = el("path", { d: "M12,-4 l14,22", stroke: INKC, "stroke-width": 9, "stroke-linecap": "round" }, imp);
  N.ups.push((t) => { const u = clamp((t - tCh) / (tSnap - tCh), 0, 1), x = 640 + 240 * u + clamp((t - tSnap) / 0.8, 0, 1) * 500, sw = Math.sin(t * 34) * 16; imp.setAttribute("transform", `translate(${x.toFixed(1)},${(FL1 + 60 - Math.abs(Math.sin(t * 17)) * 14).toFixed(1)})`); lg1.setAttribute("d", `M-10,-4 l${(-14 + sw).toFixed(0)},22`); lg2.setAttribute("d", `M12,-4 l${(14 - sw).toFixed(0)},22`); });
  const ga = hero(gA, "genyaSw", 140, FL1 + 90, 1.15, -1); ga.turn(0, 0.55, 0).face(0, "determined").key(0, "ready", 0).sword(0, true, true).move(tCh, 500, tSnap - tCh - 0.1).face(tSnap - 0.3, "shout").key(tSnap - 0.28, "sweepBack", 0.14).key(tSnap - 0.1, "sweep", 0.1).sword(tSnap + 0.04, false, false).face(tSnap + 0.1, "wow").key(tSnap + 0.4, Object.assign({}, STAND, { head: 10, aR: -40, eR: -50 }), 0.3);
  // the broken blade, spinning away
  const frag = el("path", { d: "M-70,-7 H60 L74,0 L60,7 H-70 Z", fill: "#C9CED6", stroke: INKC, "stroke-width": 5, "stroke-linejoin": "round" }, gA); N.ups.push((t) => { const u = (t - tSnap) / 0.9; frag.setAttribute("display", u >= 0 && u < 1.2 ? "inline" : "none"); frag.setAttribute("transform", `translate(${(700 + u * 190).toFixed(1)},${(Y1 - 240 - 420 * u + 420 * u * u).toFixed(1)}) rotate(${(u * 760).toFixed(0)})`); });
  X.slash(640, FL1 - 260, 260, -70, 50, tSnap - 0.08, { col: "#E6ECF2" }); X.impact(tSnap + 0.02, { dur: 0.08 });
  N.plate(730, Y1 - 30, "UPPER RANK FOUR", W("g2", 9), { size: 40, until: tSnap });
  const h2 = N.win(tCh, tQ); el("path", { d: `M-200,${Y1 - 1000} H1300 V${Y1 - 640} L-200,${Y1 - 590} Z`, fill: "#0D0D0D", opacity: 0.94 }, h2);
  L.pop(h2, "CHASING AN UPPER RANK…", 540, Y1 - 850, 88, W("g2", 7), "#FFFDF6", "Anton", "pop", -2); L.pop(h2, "HIS SWORD SNAPS.", 540, Y1 - 690, 132, W("g2", 13), RED, "Anton", "slap", -2);
  // after: on his knees. The memory of his big brother; then Tanjiro
  const gb = hero(gB, "genya", 770, FL1 + 120, 1.25, -1); gb.turn(0, -0.35, 0).face(0, "sad").key(0, "kneel", 0).sword(0, false, false).cry(W("gv", 3), 1e9).face(W("tv", 5), "wow").turn(tT + 0.1, -0.5, 0.2);
  const mem = el("g", {}, gB); N.ups.push((t) => mem.setAttribute("display", t < tT ? "inline" : "none")); { const vg = D3.vignette(mem, 230, Y1 - 250, 190, "#3A3046"); const sn = hero(vg, "sanemi", 230, Y1 + 330, 1.25, -1); sn.turn(0, 0.3, 0).face(0, "cold").key(0, "stand", 0).sword(0, false, false); }
  { const tg = el("g", { transform: `rotate(-3 230 ${Y1 - 20})` }, mem); el("rect", { x: 60, y: Y1 - 60, width: 340, height: 76, rx: 12, fill: "#0D0D0D", stroke: GOLD, "stroke-width": 5 }, tg); D2.txt(tg, "BIG BROTHER", 230, Y1 - 4, 52, GOLD, "Anton"); }
  const q1 = N.win(tQ, tT); el("rect", { x: 40, y: Y1 - 1040, width: 1000, height: 470, rx: 26, fill: "#151022", opacity: 0.9 }, q1);
  L.pop(q1, "“I HAVE NO TALENT,", 540, Y1 - 920, 100, S("gv"), "#FFFDF6", "Anton", "pop", -2); L.pop(q1, "BIG BROTHER.”", 540, Y1 - 810, 100, W("gv", 4), PURPLE, "Anton", "slap", -2); L.pop(q1, "俺、才能なかったよ、兄ちゃん。", 540, Y1 - 745, 42, W("gv", 4) + 0.1, "#E6DCF6", "Patrick Hand", false);
  L.pop(q1, "“I CAN'T USE BREATHING TECHNIQUES.”", 540, Y1 - 650, 60, W("gv", 6), "#FFFDF6", "Anton", "pop", -2); L.pop(q1, "呼吸も使えないし…", 540, Y1 - 598, 36, W("gv", 6) + 0.1, "#E6DCF6", "Patrick Hand", false);
  const tj = hero(gB, "tanjiroSV", -260, FL1 + 110, 1.3, -1); tj.turn(0, 0.5, 0).face(0, "shout").key(0, "ready", 0).sword(0, false, false).move(tT - 0.05, 170, 0.3).key(tT + 0.3, "point", 0.15);
  const q2 = N.win(tT, S("g4") - 0.1); { const nb = ink.childNodes.length; N.burst(540, Y1 - 780, 140, 900, 26, GOLD, 0.2); Array.from(ink.childNodes).slice(nb).forEach((nd) => { if (nd !== q2) q2.appendChild(nd); }); } ink.insertBefore(q2, gB);
  el("rect", { x: 40, y: Y1 - 1040, width: 1000, height: 480, rx: 26, fill: "#1A0E08", opacity: 0.88 }, q2);
  L.pop(q2, "“AREN'T YOU GOING TO BECOME", 540, Y1 - 940, 70, S("tv"), "#FFFDF6", "Anton", "pop", -2); L.pop(q2, "A HASHIRA,", 540, Y1 - 800, 150, W("tv", 5), GOLD, "Anton", "slap", -2);
  L.pop(q2, "GENYA SHINAZUGAWA?!”", 540, Y1 - 690, 84, W("tv", 7), "#FFFDF6", "Anton", "slap", -2); L.pop(q2, "柱になるんじゃないのか！不死川玄弥！", 540, Y1 - 610, 44, W("tv", 7) + 0.1, "#F4E3A1", "Patrick Hand", false);
  N.plate(200, Y1 - 470, "TANJIRO", tT + 0.25, { size: 54 });
  // ---------- B2: the study: two pianists, equal records, two labels
  const Y2 = Y(2); N.floor(Y2 - 150);
  L.pop(ink, "Tsay & Banaji, 2011 · professional musicians as judges", 540, Y2 - 900, 36, S("g4") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "TWO PIANISTS. EQUAL RECORDS.", 540, Y2 - 790, 74, S("g4") - 0.06, INKC, "Anton", false, -2);
  const keys = (p, x, y, w) => { el("rect", { x: x - w / 2, y, width: w, height: 70, rx: 8, fill: "#FFFDF6", stroke: INKC, "stroke-width": 5 }, p); for (let i = 1; i < 9; i++) { el("path", { d: `M${x - w / 2 + i * w / 9},${y} v70`, stroke: INKC, "stroke-width": 3 }, p); if (i % 7 !== 3 && i % 7 !== 0) el("rect", { x: x - w / 2 + i * w / 9 - 11, y, width: 22, height: 42, fill: INKC }, p); } };
  [[290, "THE NATURAL", GOLD, W("g4", 11), "mo"], [790, "THE HARD WORKER", "#9CC3E6", W("g4", 16), "rue"]].forEach(([x, lab, col, at, who], i) => { D2.card(ink, x, Y2 - 420, 450, 600, "#FFFDF6");
    const tag = el("g", { transform: `rotate(${i ? 3 : -3} ${x} ${Y2 - 660})` }, ink); const tr = el("rect", { x: x - 215, y: Y2 - 712, width: 430, height: 96, rx: 12, fill: "#D8D2C6", stroke: INKC, "stroke-width": 6 }, tag), t1 = D2.txt(tag, "PIANIST " + (i ? "B" : "A"), x, Y2 - 642, 58, INKC, "Anton"), t2 = D2.txt(tag, lab, x, Y2 - 642, i ? 50 : 62, INKC, "Anton");
    N.ups.push((t) => { const on = t >= at; tr.setAttribute("fill", on ? col : "#D8D2C6"); t1.setAttribute("opacity", on ? 0 : 1); t2.setAttribute("opacity", on ? 1 : 0); tag.setAttribute("transform", `rotate(${i ? 3 : -3} ${x} ${Y2 - 660}) translate(${x} ${Y2 - 660}) scale(${(1 + 0.18 * clamp(1 - (t - at) / 0.18, 0, 1) * (on ? 1 : 0)).toFixed(3)}) translate(${-x} ${-(Y2 - 660)})`); });
    keys(ink, x, Y2 - 300, 330); L.pop(ink, "RECORD ★★★", x, Y2 - 160, 54, W("g4", 6) + i * 0.08, INKC, "Anton", i ? false : "pop");
    const c = mk(ink, who, x, Y2 - 296, 0.62, S("g4") + 0.1 + i * 0.1); c.face(0, "neutral"); if (!i) c.face(W("g4", 21), "grin"); else c.face(W("g4", 21), "sad"); });
  const hi = N.win(W("g4", 19) - 0.05, S("g5") - 0.03); el("rect", { x: 55, y: Y2 - 730, width: 470, height: 620, rx: 22, fill: "none", stroke: "#3F9A3A", "stroke-width": 12 }, hi); { const g = el("g", { transform: `rotate(-4 290 ${Y2 - 108})` }, hi); el("rect", { x: 70, y: Y2 - 160, width: 440, height: 104, rx: 14, fill: "#3F9A3A", stroke: INKC, "stroke-width": 6 }, g); L.pop(g, "RATED HIGHER ↑", 290, Y2 - 86, 66, W("g4", 21), "#FFFDF6", "Anton", "slap"); }
  L.pop(hi, "same record", 790, Y2 - 70, 54, W("g4", 21) + 0.15, L.GREY, "Patrick Hand", false);
  const lb = N.win(S("g5") - 0.03, tBack), lg = el("g", { transform: `rotate(-5 540 ${Y2 - 430})` }, lb); el("rect", { x: 60, y: Y2 - 540, width: 960, height: 230, rx: 20, fill: "#0D0D0D", stroke: GOLD, "stroke-width": 8 }, lg); L.pop(lg, "TALENT IS A LABEL.", 540, Y2 - 385, 124, W("g5", 0), GOLD, "Anton", "slap");
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("g2") - 0.05, 340, Y0 - 560, 1.3, -2, 1], [W("g2", 3), 370, Y0 - 580, 1.36, 1],
    [tCh, 520, Y1 - 232, 1.0, 0, 1], [W("g2", 11), 560, Y1 - 250, 1.03, 1], [tSnap - 0.06, 570, Y1 - 262, 1.06, -1, 1],
    [tQ, 540, Y1 - 232, 1.0, 0, 1], [W("gv", 6), 560, Y1 - 262, 1.05, 1], [tT, 520, Y1 - 232, 1.0, 0, 1], [W("tv", 5), 530, Y1 - 270, 1.05, -1], [W("tv", 7), 550, Y1 - 262, 1.06, 1],
    [S("g4") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("g4", 8) - 0.05, 500, Y2 - 350, 1.04, -1, 1], [W("g4", 13) - 0.05, 580, Y2 - 350, 1.04, 1, 1], [W("g4", 18) - 0.05, 540, Y2 - 330, 1.0, 0, 1], [W("g4", 21), 500, Y2 - 340, 1.05, -1],
    [S("g5") - 0.03, 540, Y2 - 350, 1.06, 1, 1], [tBack, 620, Y0 - 330, 1.0, 0, 1], [tFire, 680, Y0 - 350, 1.04, 1],
    [S("g6") - 0.05, 740, Y0 - 330, 1.4, 0, 1], [W("g6", 4), 750, Y0 - 320, 1.5, 1], [W("g6", 7) - 0.05, 660, Y0 - 380, 1.04, -1, 1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "chime", at: 0.0, gain: -14 }, { type: "pop", at: S("g2") + 0.05, gain: -9 }, { type: "dash", at: tCh, gain: -10 }, { type: "pop", at: W("g2", 7), gain: -10 }, { type: "slash", at: tSnap - 0.08, gain: -9 }, { type: "snap", at: tSnap, gain: -6 }, { type: "tink", at: tSnap + 0.5, gain: -12 },
      { type: "drop", at: S("gv") + 0.1, gain: -12 }, { type: "heart", at: W("gv", 4), gain: -11 }, { type: "dash", at: tT - 0.05, gain: -10 }, { type: "slap", at: W("tv", 5), gain: -9 }, { type: "slap", at: W("tv", 7), gain: -10 },
      { type: "blip", at: W("g4", 6), gain: -9 }, { type: "pop", at: W("g4", 11), gain: -9 }, { type: "pop", at: W("g4", 16), gain: -9 }, { type: "chime", at: W("g4", 21), gain: -9 }, { type: "slap", at: W("g5", 0), gain: -8 },
      { type: "hit", at: tFire, gain: -7 }, { type: "blip", at: W("g6", 4), gain: -9 }, { type: "hit", at: tFire2, gain: -8 }, { type: "chime", at: W("g6", 10), gain: -11 }],
    punches: [{ t: W("g2", 13), z: 1.05 }, { t: tSnap, z: 1.09 }, { t: W("gv", 4), z: 1.04 }, { t: W("tv", 5), z: 1.07 }, { t: W("g4", 21), z: 1.05 }, { t: W("g5", 0), z: 1.06 }, { t: tFire, z: 1.08 }, { t: tFire2, z: 1.07 }],
    shakes: [{ t: tSnap, a: 12 }, { t: W("tv", 5), a: 6 }, { t: tFire, a: 10 }, { t: tFire2, a: 8 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick && DSK.tick(t); } });
})();
