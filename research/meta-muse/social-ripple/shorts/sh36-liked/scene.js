/* Short 36: "You think nobody likes you." — Demon Slayer, Entertainment District arc E11 "No Matter How Many Lives" (overall ep. 44).
   As a child Gyutaro is called 虫けら, ボンクラ, のろまの腑抜け, 役立たず ("Worm! Dimwit! … Good-for-nothing!"). At the end his sister Daki says:
   「あんたみたいに醜いヤツが…私の兄妹なわけないわ。」 ("No one as ugly as you… could possibly be my brother.")
   He remembers: 「梅…お前は俺の自慢だったなあ…」 ("Ume… You were my pride and joy."). In the dark he tells her to go the other way, toward the light
   (明るいほうへ行け). She jumps on his back: 「何回生まれ変わっても私はお兄ちゃんの妹になる！絶対に！」
   ("No matter how many times I'm reborn, I'm always going to be your little sister! No matter what!"). He carries her into the fire.
   Boothby, Cooney, Sandstrom & Clark (2018): after conversations people underestimated how much their partner liked them; in one sample the gap lasted months.
   Rule 21: UME ON HIS BACK is on screen from frame 0 and is what the final line points at. Care: no severed heads, no blood; Daki is a voice from off screen. */
(function () {
  const K = SHORT({ keys: { nobody: 1, likes: 1, Gyutaro: 1, sure: 1, sister: 1, pride: 1, "joy.": 1, real: 1, guessed: 1, liked: 1, low: 1, "low,": 1, gap: 1, "months.": 1, end: 1, "end,": 1, light: 1, without: 1, jumps: 1, "back.": 1, Look: 1 },
    noCap: ["y1", "dv", "uv"], capStyle: "big", capY: 1390, fix: { y2: { 2: "Gyutaro", 12: "it:" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), D2 = DS2(K, N), D3 = DS3(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const tR = W("y6", 4) + 0.3, GOLD = "#F2C230", PINK = "#FF9DB8", PALE = "#FFF1C4";
  const STAND = { torso: 0, head: 0, lL: 0, kL: 0, lR: 0, kR: 0, aL: 6, eL: -10, aR: -6, eR: 10, bL: 0, bR: 0 };
  const flame = (p, x, y, s, ph) => { const g = el("g", {}, p); el("path", { d: "M0,0 C-70,-40 -60,-130 -14,-190 C-12,-140 10,-130 16,-170 C64,-110 76,-40 0,0 Z", fill: "#E4572E" }, g); el("path", { d: "M0,-4 C-40,-30 -34,-84 -6,-120 C0,-90 14,-84 16,-104 C40,-66 44,-26 0,-4 Z", fill: "#FFB24A" }, g); N.ups.push((t) => g.setAttribute("transform", `translate(${x},${y}) scale(${s},${(s * (1 + 0.1 * Math.sin(t * 9 + ph))).toFixed(3)}) skewX(${(6 * Math.sin(t * 7 + ph * 2)).toFixed(1)})`)); return g; };
  // ---------- B0: the dark at the end: fire on the left, light on the right. Frame 0: Gyutaro carrying Ume. Also where y5, her line and the last line play
  const Y0 = Y(0), FL0 = Y0 + 340, GX = 430, FY = FL0 + 30, SC = 1.6, tGo = S("y5") - 0.05, tJump = W("y5", 13) - 0.05, tOn = W("y5", 14);
  el("rect", { x: -700, y: Y0 - 1900, width: 2600, height: 2900, fill: "#0E0A14" }, ink);
  { const fg = el("linearGradient", { id: "s36fire", x1: 0, y1: 0, x2: 1, y2: 0 }, I.defs); [[0, "#9A3414", 0.95], [0.5, "#5A1C10", 0.6], [1, "#0E0A14", 0]].forEach(([o, c, a]) => el("stop", { offset: o, "stop-color": c, "stop-opacity": a }, fg)); el("rect", { x: -300, y: Y0 - 1900, width: 1000, height: 2900, fill: "url(#s36fire)" }, ink); el("rect", { x: -700, y: Y0 - 1900, width: 402, height: 2900, fill: "#9A3414", opacity: 0.95 }, ink); }
  { const lg = el("radialGradient", { id: "s36light", cx: 0.5, cy: 0.5, r: 0.5 }, I.defs); [[0, "#FFF6D8", 0.75], [0.45, "#FFE9A8", 0.28], [1, "#FFE9A8", 0]].forEach(([o, c, a]) => el("stop", { offset: o, "stop-color": c, "stop-opacity": a }, lg)); el("circle", { cx: 1080, cy: Y0 - 620, r: 760, fill: "url(#s36light)" }, ink); }
  el("path", { d: `M-700,${FL0 + 60} H1900`, stroke: "#2A2030", "stroke-width": 6 }, ink);
  [[-40, 40, 2.6, 0], [110, 70, 1.9, 1.3], [-150, 80, 3.2, 2.1], [230, 90, 1.3, 3.3], [10, 110, 2.2, 4.0], [330, 110, 1.0, 5.2]].forEach(([x, dy, s, ph]) => flame(ink, x, FL0 + dy, s, ph));
  const gP = el("g", {}, ink), gS = el("g", {}, ink), pair = (t) => t < tGo || t >= tOn; N.ups.push((t) => { gP.setAttribute("display", pair(t) ? "inline" : "none"); gS.setAttribute("display", pair(t) ? "none" : "inline"); gP.setAttribute("transform", `translate(${(t >= tOn && t < tR ? -70 * clamp((t - S("uv")) / (tR - S("uv")), 0, 1) : 0).toFixed(1)},0)`); });
  // the pair: Ume behind his shoulder, her arms round his neck (sleeves drawn by hand)
  const um = hero(gP, "ume", GX + 196, FY - 330, SC, -1); um.turn(0, -0.4, 0).face(0, "smile").key(0, Object.assign({}, STAND, { torso: 10, lL: -70, kL: 80, lR: -56, kR: 70, aL: -70, eL: -10, aR: -80, eR: -10 }), 0).cry(tOn, tR).face(tOn, "shout").face(S("uv"), "shout").face(W("uv", 14) + 0.5, "smile").face(tR, "smile");
  const gy = hero(gP, "gyutaroHuman", GX, FY, SC, -1); gy.turn(0, -0.4, 0).face(0, "sad").key(0, Object.assign({}, STAND, { torso: 8, head: 4, aL: 34, eL: 30, aR: 40, eR: 36 }), 0).face(tOn, "wow").face(W("uv", 7), "sad").cry(W("uv", 7), tR).face(S("y6"), "smile").face(tR, "sad");
  { const sy = FY - 0.735 * 680 * SC; [[0, 30, "#EE9DB2"], [0, 0, "#F8D2DA"]].forEach(([dx, dy, col]) => { const d = `M${GX + 150},${sy + 6 + dy} Q${GX + 60},${sy + 84 + dy} ${GX - 40},${sy + 76 + dy}`; el("path", { d, fill: "none", stroke: INKC, "stroke-width": 46, "stroke-linecap": "round" }, gP); el("path", { d, fill: "none", stroke: col, "stroke-width": 35, "stroke-linecap": "round" }, gP); el("circle", { cx: GX - 52, cy: sy + 76 + dy, r: 17, fill: "#FBE3D4", stroke: INKC, "stroke-width": 5 }, gP); }); }
  // apart: he points her toward the light; she will not go
  const g5 = hero(gS, "gyutaroHuman", 330, FY, 1.4, -1); g5.turn(0, 0.45, 0).face(0, "sad").key(0, "slump", 0).key(W("y5", 4) - 0.1, "point", 0.3).face(W("y5", 4), "talk");
  const u5 = hero(gS, "ume", 800, FY, 1.4, -1); u5.turn(0, -0.45, 0).face(0, "sad").key(0, "stand", 0).cry(S("y5"), 1e9).turn(W("y5", 9), -0.15, 0.12).turn(W("y5", 9) + 0.14, -0.6, 0.12).turn(W("y5", 9) + 0.28, -0.2, 0.12).turn(W("y5", 9) + 0.42, -0.5, 0.12).face(tJump, "shout").move(tJump, 470, tOn - tJump, { run: "run" });
  const go = N.win(W("y5", 7) - 0.08, tOn - 0.03); el("rect", { x: 60, y: Y0 - 1190, width: 960, height: 290, rx: 26, fill: "#1A1420", opacity: 0.9 }, go); L.pop(go, "“GO TOWARD THE LIGHT.”", 540, Y0 - 1040, 96, W("y5", 7), PALE, "Anton", "pop", -2); L.pop(go, "明るいほうへ行け", 540, Y0 - 950, 50, W("y5", 7) + 0.1, "#F4E3A1", "Patrick Hand", false);
  const jp = N.win(tOn - 0.03, S("uv") - 0.05); el("path", { d: `M-200,${Y0 - 1230} H1300 V${Y0 - 930} L-200,${Y0 - 890} Z`, fill: "#0D0D0D", opacity: 0.94 }, jp); L.pop(jp, "SHE JUMPS ON HIS BACK.", 540, Y0 - 1020, 90, tOn, PINK, "Anton", "slap", -2);
  X.dust(GX + 120, FL0 + 40, tOn, { n: 6 });
  const uq = N.win(S("uv") - 0.05, S("y6") - 0.05); { const nb = ink.childNodes.length; N.burst(540, Y0 - 1040, 140, 900, 26, PINK, 0.16); Array.from(ink.childNodes).slice(nb).forEach((nd) => { if (nd !== uq) uq.appendChild(nd); }); } ink.insertBefore(uq, gP);
  const uc = N.win(S("uv") - 0.05, S("y6") - 0.05); el("rect", { x: 40, y: Y0 - 1245, width: 1000, height: 400, rx: 26, fill: "#241428", opacity: 0.92 }, uc);
  L.pop(uc, "“NO MATTER HOW MANY TIMES", 540, Y0 - 1160, 72, S("uv"), "#FFFDF6", "Anton", "pop", -2); L.pop(uc, "I'M REBORN, I'M ALWAYS GOING TO BE", 540, Y0 - 1082, 58, W("uv", 5), "#FFFDF6", "Anton", "pop", -2);
  L.pop(uc, "YOUR LITTLE SISTER!”", 540, Y0 - 962, 112, W("uv", 12), PINK, "Anton", "slap", -2); L.pop(uc, "何回生まれ変わっても私はお兄ちゃんの妹になる！", 540, Y0 - 890, 36, W("uv", 12) + 0.1, "#F6DCE6", "Patrick Hand", false);
  const UX = GX + 180, UY = Y0 - 506; const halo = el("circle", { cx: UX, cy: UY, r: 150, fill: "none", stroke: GOLD, "stroke-width": 10, "stroke-dasharray": 950, "stroke-dashoffset": 950 }, gP); N.ups.push((t) => { halo.setAttribute("display", t >= W("y6", 1) && t < tR ? "inline" : "none"); halo.setAttribute("stroke-dashoffset", (950 * (1 - clamp((t - W("y6", 1)) / 0.4, 0, 1))).toFixed(0)); });
  { const nb = ink.childNodes.length; N.plate(UX + 70, UY - 215, "UME", W("y6", 1), { size: 64, sub: "his little sister", subFill: "#FFFDF6", until: tR }); Array.from(ink.childNodes).slice(nb).forEach((nd) => gP.appendChild(nd)); }
  const hookOn = (t) => t < S("y2") - 0.03 || t >= tR, n0 = ink.childNodes.length; N.band(Y0, ["YOU THINK", 132], ["NOBODY LIKES YOU.", 122], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: what his town called him; what his sister said; what she had been to him
  const Y1 = Y(1), FL1 = Y1 + 200, tH2 = W("y2", 7) - 0.08, tD = S("dv") - 0.05, tP = S("y3") - 0.05;
  D2.night(ink, -700, 1900, Y1 - 1195, FL1, { moon: [860, Y1 - 960, 60], seed: 9, stars: 40 });
  [[-120, 560], [210, 420], [500, 640], [800, 470], [1060, 580]].forEach(([x, h], i) => { el("rect", { x, y: FL1 - h, width: 260, height: h, fill: "#17131F", stroke: "#0A0810", "stroke-width": 5 }, ink); el("path", { d: `M${x - 30},${FL1 - h} h320 l-40,-46 h-240 Z`, fill: "#0F0C16" }, ink); el("ellipse", { cx: x + 60 + (i % 2) * 130, cy: FL1 - h + 110, rx: 26, ry: 34, fill: "#C8402A", opacity: 0.75 }, ink); });
  el("rect", { x: -700, y: FL1, width: 2600, height: 700, fill: "#1B1722" }, ink); el("path", { d: `M-700,${FL1} H1900`, stroke: INKC, "stroke-width": 6 }, ink);
  const gA = el("g", {}, ink), gB = el("g", {}, ink); N.ups.push((t) => { gA.setAttribute("display", t < tH2 ? "inline" : "none"); gB.setAttribute("display", t >= tH2 ? "inline" : "none"); });
  const ka = hero(gA, "gyutaroHuman", 560, FL1 + 100, 1.25, -1); ka.turn(0, 0.2, 0).face(0, "sad").key(0, "slump", 0);
  N.plate(240, Y1 - 430, "GYUTARO", S("y2") + 0.05, { size: 62, until: tH2 });
  const ins = N.win(S("y2") - 0.03, tH2); el("rect", { x: 250, y: Y1 - 1010, width: 580, height: 74, rx: 12, fill: "#0D0D0D", opacity: 0.9 }, ins); D2.txt(ins, "what his town called him", 540, Y1 - 958, 48, "#FFFDF6", "Patrick Hand");
  L.pop(ins, "“WORM!”", 270, Y1 - 830, 104, W("y2", 2), "#FFFDF6", "Anton", "slap", -8); L.pop(ins, "“DIMWIT!”", 770, Y1 - 760, 100, W("y2", 3) + 0.1, "#FFFDF6", "Anton", "slap", 6); L.pop(ins, "“GOOD-FOR-NOTHING!”", 540, Y1 - 630, 90, W("y2", 5), "#FF7A6A", "Anton", "slap", -3);
  const kb = hero(gB, "gyutaro", 330, FL1 + 100, 1.25, -1); kb.turn(0, 0.4, 0).face(0, "strain").key(0, "slump", 0).face(tD + 0.1, "wow").key(tD + 0.1, STAND, 0.2).face(W("dv", 7), "sad").key(W("dv", 7), "slump", 0.4).cry(tP, 1e9);
  const h2 = N.win(tH2, tD); el("path", { d: `M-200,${Y1 - 1000} H1300 V${Y1 - 640} L-200,${Y1 - 590} Z`, fill: "#0D0D0D", opacity: 0.94 }, h2); L.pop(h2, "EVEN HIS OWN SISTER", 540, Y1 - 850, 100, W("y2", 7), "#FFFDF6", "Anton", "slap", -2); L.pop(h2, "SAID IT.", 540, Y1 - 690, 150, W("y2", 11), RED, "Anton", "slap", -2);
  const dq = N.win(tD, tP); el("path", { d: `M880,${Y1 - 600} l110,150 l-10,-160 Z`, fill: "#241428", stroke: PINK, "stroke-width": 6, "stroke-linejoin": "round" }, dq); el("rect", { x: 100, y: Y1 - 1020, width: 930, height: 440, rx: 28, fill: "#241428", stroke: PINK, "stroke-width": 6 }, dq); el("rect", { x: 884, y: Y1 - 596, width: 100, height: 12, fill: "#241428" }, dq);
  L.pop(dq, "“NO ONE AS UGLY AS YOU", 565, Y1 - 910, 78, S("dv"), "#FFFDF6", "Anton", "pop", -2); L.pop(dq, "COULD POSSIBLY BE", 565, Y1 - 815, 78, W("dv", 6), "#FFFDF6", "Anton", "pop", -2); L.pop(dq, "MY BROTHER.”", 565, Y1 - 700, 116, W("dv", 9), PINK, "Anton", "slap", -2);
  L.pop(dq, "あんたみたいに醜いヤツが…私の兄妹なわけないわ。", 565, Y1 - 630, 34, W("dv", 9) + 0.1, "#F6DCE6", "Patrick Hand", false);
  { const tg = el("g", { transform: `rotate(-3 720 ${Y1 - 480})` }, dq); el("rect", { x: 500, y: Y1 - 524, width: 440, height: 84, rx: 12, fill: "#0D0D0D", stroke: GOLD, "stroke-width": 5 }, tg); D2.txt(tg, "HIS SISTER, DAKI", 720, Y1 - 462, 56, GOLD, "Anton"); }
  const pj = N.win(tP, S("y4") - 0.1); el("rect", { x: 60, y: Y1 - 1020, width: 960, height: 400, rx: 26, fill: "#1A1420", opacity: 0.9 }, pj); L.pop(pj, "SHE HAD BEEN HIS", 540, Y1 - 900, 84, S("y3"), "#FFFDF6", "Anton", "pop", -2); L.pop(pj, "PRIDE AND JOY.", 540, Y1 - 765, 136, W("y3", 4), GOLD, "Anton", "slap", -2); L.pop(pj, "梅…お前は俺の自慢だったなあ…", 540, Y1 - 680, 42, W("y3", 4) + 0.1, "#F4E3A1", "Patrick Hand", false);
  { const vg = D3.vignette(pj, 760, Y1 - 300, 215, "#4A3A52"); const mu = hero(vg, "ume", 760, Y1 + 190, 1.5, -1); mu.turn(0, -0.25, 0).face(0, "grin").key(0, "stand", 0); }
  // ---------- B2: the study: guesses after real conversations
  const Y2 = Y(2); N.floor(Y2 - 150);
  L.pop(ink, "Boothby and colleagues, 2018 · after real conversations", 540, Y2 - 900, 36, S("y4") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "“HOW MUCH DID THEY LIKE ME?”", 540, Y2 - 790, 72, S("y4") - 0.06, INKC, "Anton", false, -2);
  const kai = mk(ink, "kai", 140, Y2 - 420, 0.7, S("y4") + 0.05); kai.face(0, "smile").face(W("y4", 4), "think").face(W("y4", 13), "sad"); const rue = mk(ink, "rue", 945, Y2 - 420, 0.7, S("y4") + 0.12); rue.face(0, "grin");
  [[400, -560, 0], [550, -620, 0.25], [690, -550, 0.5]].forEach(([x, dy, d]) => { const g = N.win(S("y4") + 0.1 + d, W("y4", 4) - 0.05); el("ellipse", { cx: x, cy: Y2 + dy, rx: 74, ry: 46, fill: "#FFFDF6", stroke: INKC, "stroke-width": 5 }, g); D2.txt(g, "…", x, Y2 + dy + 8, 60, INKC, "Anton"); });
  const bars = N.win(W("y4", 4) - 0.05, S("y5") - 0.1);
  [["THEIR GUESS", 0.42, "#B9B4A6", W("y4", 4) - 0.05, -700], ["HOW MUCH THEY WERE LIKED", 0.86, "#8BC46A", W("y4", 12), -560]].forEach(([name, v, col, at, dy], i) => { const y = Y2 + dy; const r = el("rect", { x: 250, y, width: 0, height: 116, rx: 12, fill: col, stroke: INKC, "stroke-width": 5 }, bars), lab = D2.txt(bars, name, 270, y + 76, i ? 42 : 50, INKC, "Anton"); lab.setAttribute("text-anchor", "start");
    N.ups.push((t) => { const u = ease(clamp((t - at) / 0.5, 0, 1)); r.setAttribute("width", t >= at ? (60 + v * 560 * u).toFixed(0) : 0); lab.setAttribute("opacity", t >= at ? 1 : 0); }); });
  { const g = el("g", { transform: `rotate(-4 400 ${Y2 - 350})` }, bars); const b = N.win(W("y4", 14) - 0.05, S("y5") - 0.1); g.appendChild(b); el("rect", { x: 150, y: Y2 - 410, width: 500, height: 120, rx: 14, fill: RED, stroke: INKC, "stroke-width": 6 }, b); L.pop(b, "GUESSED TOO LOW", 400, Y2 - 326, 68, W("y4", 14), "#FFFDF6", "Anton", "slap"); }
  { const b = N.win(W("y4", 19) - 0.06, S("y5") - 0.1); el("rect", { x: 280, y: Y2 - 262, width: 740, height: 124, rx: 14, fill: "#0D0D0D", transform: `rotate(2 650 ${Y2 - 200})` }, b); L.pop(b, "MONTHS LATER: STILL THERE", 650, Y2 - 178, 60, W("y4", 19), GOLD, "Anton", "slap", 2); }
  L.pop(ink, "feel this a lot? talk to someone you trust", 540, Y2 - 62, 44, W("y4", 12), "#2F6A22", "Patrick Hand", false);
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06],
    [S("y2") - 0.03, 540, Y1 - 232, 1.0, 0, 1], [W("y2", 3), 560, Y1 - 262, 1.06, 1], [tH2, 540, Y1 - 232, 1.0, 0, 1], [W("y2", 11), 500, Y1 - 262, 1.06, -1],
    [tD, 560, Y1 - 232, 1.0, 0, 1], [W("dv", 6), 570, Y1 - 262, 1.05, 1], [W("dv", 9), 560, Y1 - 270, 1.08, -1], [tP, 540, Y1 - 232, 1.0, 0, 1], [W("y3", 4), 580, Y1 - 262, 1.06, 1],
    [S("y4") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("y4", 4) - 0.05, 560, Y2 - 350, 1.04, 1, 1], [W("y4", 12), 540, Y2 - 340, 1.02, -1], [W("y4", 16), 580, Y2 - 330, 1.05, 1, 1],
    [tGo, 540, Y0 - 330, 1.0, 0, 1], [W("y5", 7), 600, Y0 - 350, 1.05, 1], [tJump, 520, Y0 - 330, 1.0, -1], [tOn, 520, Y0 - 400, 1.0, 0, 1], [tOn + 0.5, 500, Y0 - 410, 1.05, 1],
    [S("uv") - 0.05, 540, Y0 - 400, 1.0, 0, 1], [W("uv", 5), 520, Y0 - 410, 1.03, -1], [W("uv", 12), 540, Y0 - 420, 1.06, 1],
    [S("y6") - 0.05, 500, Y0 - 500, 1.3, 0, 1], [W("y6", 1), 520, Y0 - 510, 1.4, 1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "chime", at: 0.0, gain: -14 }, { type: "slap", at: W("y2", 2), gain: -9 }, { type: "slap", at: W("y2", 3) + 0.1, gain: -9 }, { type: "thud", at: W("y2", 5), gain: -8 }, { type: "slap", at: W("y2", 7), gain: -8 }, { type: "thud", at: W("y2", 11), gain: -7 },
      { type: "pop", at: S("dv"), gain: -11 }, { type: "drop", at: W("dv", 9), gain: -11 }, { type: "heart", at: W("dv", 9) + 0.4, gain: -10 }, { type: "chime", at: W("y3", 4), gain: -10 },
      { type: "blip", at: S("y4") + 0.1, gain: -10 }, { type: "blip", at: S("y4") + 0.35, gain: -11 }, { type: "pop", at: W("y4", 4), gain: -9 }, { type: "pop", at: W("y4", 12), gain: -9 }, { type: "slap", at: W("y4", 14), gain: -8 }, { type: "chime", at: W("y4", 20), gain: -9 },
      { type: "flame", at: tGo, gain: -14 }, { type: "pop", at: W("y5", 7), gain: -10 }, { type: "dash", at: tJump, gain: -9 }, { type: "land", at: tOn, gain: -8 }, { type: "pop", at: S("uv"), gain: -12 }, { type: "slap", at: W("uv", 12), gain: -10 }, { type: "chime", at: W("y6", 1), gain: -8 }],
    punches: [{ t: W("y2", 5), z: 1.05 }, { t: W("y2", 11), z: 1.07 }, { t: W("dv", 9), z: 1.06 }, { t: W("y3", 4), z: 1.05 }, { t: W("y4", 14), z: 1.05 }, { t: tOn, z: 1.08 }, { t: W("uv", 12), z: 1.06 }, { t: W("y6", 1), z: 1.05 }],
    shakes: [{ t: W("y2", 11), a: 8 }, { t: tOn, a: 9 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick && DSK.tick(t); } });
})();
