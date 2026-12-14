/* Short 21: "Nobody notices your work." — Kyogai (Demon Slayer eps 12-13): the Tsuzumi Mansion, the critic who called his pages trash
   and trod on them (cut before anything else), the pages spilling mid-fight, Tanjiro on a broken leg refusing to step on one,
   "It was amazing" with "won't forgive" kept. Ariely, Kamenica & Prelec (2008), Experiment 1: sheets done 9.0 seen / 6.8 ignored / 6.3 shredded.
   Care: no beheading (a water arc and a white flash; he lies down and turns to flakes). Rule 21: the page with ONE sandal print (the critic's). */
(function () {
  const K = SHORT({ keys: { notices: 1, drum: 1, kyogai: 1, writer: 1, trash: 1, pages: 1, spill: 1, broken: 1, leg: 1, step: 1, ignoring: 1, quit: 1, shredding: 1, wins: 1, forgives: 1, nothing: 1, drumming: 1, monster: 1, cries: 1, one: 1, watching: 1, stepped: 1 },
    noCap: ["b1", "t1"], capStyle: "big", capY: 1560,
    fix: { b2: { 4: "Kyogai," }, b3: { 0: "Mid-fight," }, b4: { 0: "Tanjiro," }, b6: { 4: "nothing," }, b7: { 2: "cries.", 3: "It", 10: "stepped.", 11: "Be", 15: "when…" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const tR = W("b7", 14), D = window.DUR, back = (t) => t >= tR - 0.7;
  // Tanjiro in the Tsuzumi Mansion: corps uniform and haori, no box (it stayed outside with Zenitsu)
  H.designs.tanjiroTM = Object.assign({}, H.designs.tanjiro, { box: null });
  H.designs.critic = Object.assign({}, H.designs.urokodaki, { acc: "none", top: "#5E5866", sleeve: "#5E5866", shirt: "#5E5866", shirtSh: "#3E3A46", obi: "#2A2630",
    hair: "#2A2523", hairSh: "#141110", backCol: "#1E1A18", hairHi: "#4E4640", brow: Object.assign({}, H.designs.urokodaki.brow, { col: "#1E1A18", ang: 18 }) });
  const GR = { air: 0, lift: 0, root: 0, drop: 0 }, KAMAE = Object.assign({ torso: 6, head: -4, lL: -30, kL: 34, lR: 22, kR: 10, aR: -58, eR: -58, aL: -40, eL: -84, bR: -64, bL: -64 }, GR), LAND = Object.assign({ torso: 30, head: -24, lL: -80, kL: 120, lR: 40, kR: 64, aL: 60, eL: -30, aR: -40, eR: -40 }, GR);
  const MIDAIR = { air: 1, lift: -330, root: -22, torso: 12, head: 26, lL: -84, kL: 112, lR: 8, kR: 118, aL: -128, eL: -20, aR: 64, eR: 34, bR: -40, bL: -40 };
  const LIE = { root: -84, drop: 236, torso: 4, head: -40, lL: -6, kL: 10, lR: 8, kR: 16, aL: -150, eL: -20, aR: -120, eR: -40 };
  const print = (p, x, y, r = -8) => { const g = el("g", { transform: `translate(${x},${y}) rotate(${r})` }, p);
    el("path", { d: "M0,-46 Q20,-44 22,-8 Q22,30 6,44 Q-6,48 -16,40 Q-24,20 -20,-10 Q-18,-44 0,-46 Z", fill: "#5A3A2A", opacity: 0.62 }, g);
    el("path", { d: "M-10,-30 L2,-18 L14,-30 M-14,0 h28 M-14,16 h26", stroke: "#F3EBD3", "stroke-width": 3, opacity: 0.6, fill: "none" }, g); return g; };
  // landed page positions (the same scatter in the mansion room, frame 0 and after the spill); index 4 is the printed page
  const SCAT = [[150, 460, -14], [300, 540, 18], [430, 450, -32], [700, 470, 26], [540, 620, -6], [860, 560, -20], [220, 700, 30], [660, 760, 12], [930, 760, -28], [400, 830, 8], [800, 900, 22], [120, 900, -10]];
  // ---------- B0: the Tsuzumi Mansion (warm lamp light): frame 0, the drum, the spill, the broken leg
  const Y0 = Y(0), RC = [540, Y0 + 400];
  el("rect", { x: -700, y: Y0 - 1600, width: 2500, height: 2700, fill: "#24190F" }, ink); const roomG = el("g", {}, ink); const rm = DSK.room(roomG, 540, Y0 + 50, 1900, 2100, { tint: ["#F29A46", 0.55], blend: "multiply" });
  const closet = el("g", { opacity: 0 }, roomG); el("rect", { x: 70, y: Y0 - 640, width: 250, height: 600, fill: "#140E0A", stroke: "#2A1E16", "stroke-width": 10 }, closet);
  el("path", { d: `M80,${Y0 - 600} l80,90 l-40,60 l90,120 M300,${Y0 - 620} l-60,110 l50,70`, stroke: "#CDBE9C", "stroke-width": 8, fill: "none" }, closet);
  N.ups.push((t) => closet.setAttribute("opacity", t >= W("b3", 2) - 0.2 && t < tR - 0.75 && t > 2 ? 1 : 0));
  const tR0 = (t) => 90 * (ease(clamp((t - 2.68) / 0.3, 0, 1)) - ease(clamp((t - 4.32) / 0.3, 0, 1)));
  N.ups.push((t) => roomG.setAttribute("transform", `rotate(${tR0(t).toFixed(2)} ${RC[0]} ${RC[1]})`));
  // the scattered pages: lying in frame 0, gone while the room tips, then bursting out of the closet on "spill"
  const tSpill = W("b3", 3);
  const pages = SCAT.map(([x, y, r], i) => { const g = el("g", {}, roomG); DSK.page(g, 0, 0, 0, 1.15); if (i === 4) print(g, 4, 6); return { g, x, y: Y0 + y, r, d: tSpill + i * 0.035 }; });
  N.ups.push((t) => pages.forEach((p) => { if (t < S("b2") + 0.4 || t >= p.d + 0.8) { p.g.setAttribute("display", "inline"); p.g.setAttribute("transform", `translate(${p.x},${p.y}) rotate(${p.r})`); return; }
    if (t < p.d) { p.g.setAttribute("display", "none"); return; }
    const u = (t - p.d) / 0.8, e = ease(u), sx = 200, sy = Y0 - 340, x = sx + (p.x - sx) * e, y = sy + (p.y - sy) * e - Math.sin(u * Math.PI) * 220; p.g.setAttribute("display", "inline");
    p.g.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(p.r + (1 - e) * 540).toFixed(0)}) scale(${(0.7 + 0.3 * e).toFixed(2)})`); }));
  // claw gouges racing across the tatami on the belly drum
  const tGouge = W("b3", 0) + 0.12; [0, 1, 2].forEach((k) => { const ln = el("path", { d: `M980,${Y0 + 330 + k * 40} L60,${Y0 + 300 + k * 52}`, stroke: k === 1 ? "#FFF1D8" : "#B4302C", "stroke-width": 16, "stroke-linecap": "round", fill: "none", "stroke-dasharray": 1000, "stroke-dashoffset": 1000 }, roomG);
    N.ups.push((t) => { const u = clamp((t - tGouge - k * 0.05) / 0.3, 0, 1), f = clamp((t - tGouge - 0.9) / 0.5, 0, 1); ln.setAttribute("stroke-dashoffset", (1000 * (1 - u)).toFixed(0)); ln.setAttribute("opacity", (1 - f).toFixed(2)); }); });
  // Kyogai: palm on his shoulder drum (frame 0), the room-tipping strike on "drum", a belly strike before the spill
  const ky = hero(ink, "kyogai", 830, Y0 + 330, 1.32, -1); ky.turn(0, -0.45, 0).face(0, "gruff").key(0, "ponShoulder", 0)
    .key(2.3, "ponUp", 0.25).key(2.62, "ponShoulder", 0.06).face(2.62, "shout").face(3.4, "gruff").key(4.05, "ponUp", 0.2).key(4.28, "ponBelly", 0.06).face(4.6, "sad")
    .key(W("b3", 0) - 0.15, "ponUp", 0.12).key(W("b3", 0) + 0.05, "ponBelly", 0.06).face(W("b3", 0), "shout").key(tR - 1, "ponShoulder", 0.01).face(tR - 1, "gruff");
  N.plate(780, Y0 - 760, "KYOGAI", W("b2", 4) - 0.05, { size: 60, sub: "former Lower Rank Six", until: W("b2", 7) - 0.05 });
  // "writer": his pages fan out around him
  const fan = N.win(W("b2", 7), W("b2", 8) + 0.2); [-60, -30, 0, 30, 60].forEach((a, i) => { const r = a * Math.PI / 180, g = el("g", { opacity: 0 }, fan); DSK.page(g, 800 + Math.sin(r) * 380, Y0 - 880 + (1 - Math.cos(r)) * 260, a * 0.6, 1.3);
    I.fill(fan, g, W("b2", 7) + i * 0.05, 0.12, { pop: [800 + Math.sin(r) * 380, Y0 - 880], sound: false }); });
  // Tanjiro: twisting in mid-air over the pages (frame 0); limping in on a broken leg; hopping clear of the printed page
  const tj = hero(ink, "tanjiroTM", 300, Y0 + 560, 1.2, -1); tj.turn(0, 0.5, 0).face(0, "strain").key(0, MIDAIR, 0).sword(0, true, false)
    .key(S("b2") + 0.4, KAMAE, 0.01).move(S("b2") + 0.4, -300, 0.01, { run: null }).move(W("b3", 1), 250, 0.01, { run: null }).key(W("b3", 1), LAND, 0.01).key(S("b4"), KAMAE, 0.3).sword(S("b4"), true, true)
    .key(W("b4", 6) - 0.05, { air: 1, lift: -170, root: 8, torso: 14, head: 20, lL: -70, kL: 90, lR: 20, kR: 70 }, 0.18).move(W("b4", 6) - 0.05, 760, 0.62, { run: null }).key(W("b4", 7) + 0.3, LAND, 0.12).key(W("b4", 9), KAMAE, 0.3)
    .move(tR - 0.9, 300, 0.01, { run: null }).key(tR - 0.9, MIDAIR, 0.01).sword(tR - 0.9, true, false).face(tR - 0.9, "strain");
  N.plate(500, Y0 - 760, "TANJIRO KAMADO", S("b4") - 0.05, { size: 54, until: W("b4", 6) });
  const bl = N.win(W("b4", 3), W("b4", 6)); L.arrow(bl, 560, Y0 + 220, 330, Y0 + 430, W("b4", 3), { curve: [520, Y0 + 380], color: RED, w: 10 }); L.pop(bl, "BROKEN LEG", 620, Y0 + 190, 66, W("b4", 3), RED, "Anton", false, -3);
  X.water(250, Y0 + 590, 120, -170, -10, W("b4", 6) - 0.05, { dur: 0.5, w: 34 }); X.water(760, Y0 + 590, 120, -170, -10, W("b4", 7) + 0.3, { dur: 0.5, w: 34 });
  const pr = pages[4]; X.ring(pr.x, pr.y, W("b4", 7), { r: 150, col: "#FFE38A", dur: 0.6 });
  const hookOn = (t) => t < S("b2") + 0.25 || t >= tR - 0.25, n0 = ink.childNodes.length; N.band(Y0, ["NOBODY NOTICES", 140], ["YOUR WORK.", 168], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: the flashback (cold moonlight): "trash", and the sandal on the page — cut before anything else
  const Y1 = Y(1); DSK.room(ink, 540, Y1 + 50, 1900, 2100, { dark: 0.42, tint: ["#5FB4D8", 0.7] }); el("circle", { cx: 250, cy: Y1 - 560, r: 90, fill: "#DDEBF2", opacity: 0.8 }, ink);
  const ky1 = hero(ink, "kyogai", 230, Y1 + 560, 1.2, -1); ky1.turn(0, 0.5, 0).face(0, "sad").key(0, "kneel", 0).hands(0, "open", "open");
  const st = el("g", {}, ink); [[540, -10], [590, 14], [650, -4], [700, 20]].forEach(([x, r]) => DSK.page(st, x, Y1 + 572, r, 1.1));
  const tStep = W("b2", 15) + 0.3, pg = el("g", { opacity: 0 }, ink); print(pg, 650, Y1 + 574, -10); I.fill(ink, pg, tStep, 0.05, { sound: false });
  const cr = hero(ink, "critic", 990, Y1 + 560, 1.35, -1); cr.turn(0, -0.5, 0).face(0, "smirk").key(W("b2", 10), "point", 0.25).face(W("b2", 13), "gruff").key(W("b2", 14), "relax", 0.2).move(W("b2", 15) - 0.1, 640, 0.75);
  L.pop(N.win(W("b2", 13), S("b3")), "TRASH.", 760, Y1 - 560, 190, W("b2", 13), RED, "Anton", "slap", -6);
  // ---------- B2: the experiment
  const Y2 = Y(2), FL2 = Y2 + 400; N.floor(Y2 + 100);
  L.pop(ink, "Ariely, Kamenica & Prelec, 2008 · 104 students", 540, Y2 - 900, 36, S("b5") + 0.1, L.GREY, "Patrick Hand", false);
  L.pop(ink, "SHEETS DONE BEFORE QUITTING", 540, Y2 - 800, 60, S("b5") + 0.15, INKC, "Anton", false, -2);
  const stacks = [[230, 9.0, "SEEN", W("b5", 1), "#4E8A3A"], [540, 6.8, "IGNORED", W("b5", 3), "#B4302C"], [850, 6.3, "SHREDDED", W("b5", 13) - 0.2, "#6A5050"]];
  stacks.forEach(([x, v, lab, t0, col], k) => { const g = el("g", {}, ink), n = Math.round(v * 4), base = Y2 - 140, sh = [];
    for (let i = 0; i < n; i++) sh.push(el("rect", { x: x - 90 + (i % 3) * 3, y: base - (i + 1) * 12, width: 180, height: 12, fill: i % 2 ? "#F3EBD3" : "#E8DDBF", stroke: INKC, "stroke-width": 2.5, opacity: 0 }, g));
    N.ups.push((t) => { const u = clamp((t - t0) / 0.9, 0, 1); sh.forEach((r, i) => r.setAttribute("opacity", i < u * n ? 1 : 0)); });
    L.pop(ink, lab, x, base + 70, 54, S("b5") + 0.2 + k * 0.1, col, "Anton", false); L.pop(ink, v.toFixed(1), x, base - n * 12 - 30, 72, t0 + 0.9, col, "Anton", "pop"); });
  X.ring(540, Y2 - 300, W("b5", 3), { r: 220, col: RED, dur: 0.6 });
  const shred = el("g", {}, ink); el("rect", { x: 750, y: Y2 - 140, width: 200, height: 70, rx: 10, fill: "#3A3F4A", stroke: INKC, "stroke-width": 5 }, shred);
  const strips = [...Array(8)].map((_, i) => el("rect", { x: 768 + i * 22, y: Y2 - 70, width: 10, height: 0, fill: "#F3EBD3", stroke: INKC, "stroke-width": 2 }, shred));
  N.ups.push((t) => strips.forEach((s, i) => s.setAttribute("height", (clamp((t - W("b5", 13) - i * 0.03) / 0.5, 0, 1) * (60 + (i % 3) * 18)).toFixed(0))));
  L.pop(N.win(W("b5", 9), S("b6")), "≈", 695, Y2 - 330, 150, W("b5", 9), RED, "Anton", "pop");
  const nia = mk(ink, "nia", 230, FL2, 0.62, S("b5") + 0.2); nia.face(0, "smile").key(W("b5", 1), "point", 0.3);
  const kai = mk(ink, "kai", 540, FL2, 0.62, S("b5") + 0.25); kai.face(0, "sad").key(W("b5", 8), { head: 18 }, 0.3);
  const mo = mk(ink, "mo", 850, FL2, 0.62, S("b5") + 0.3); mo.face(0, "wow").key(W("b5", 13), "point", 0.3);
  // ---------- B3: the same room, after: the cut, "won't forgive", "It was amazing", tears, the printed page beside him
  const Y3 = Y(3); DSK.room(ink, 540, Y3 + 50, 1900, 2100, { tint: ["#F29A46", 0.55], blend: "multiply" });
  SCAT.forEach(([x0, y0, r], i) => { const [x, y] = i === 4 ? [380, 720] : [x0, y0], g = el("g", { transform: `translate(${x},${Y3 + y + 40}) rotate(${r})` }, ink); DSK.page(g, 0, 0, 0, 1.15); if (i === 4) print(g, 4, 6); });
  const tCut = W("b6", 1) + 0.02, ky3 = hero(ink, "kyogai", 770, Y3 + 560, 1.15, -1); ky3.turn(0, -0.45, 0).face(0, "shout").key(0, "ponBelly", 0).key(tCut + 0.1, LIE, 0.4).face(tCut + 0.1, "strain").face(tCut + 1.2, "sad").cry(W("b7", 0), D + 1);
  DSK.ash(ink, 940, Y3 + 520, 420, tCut + 0.4, D + 0.5, { n: 46, col: "#E8C9A6", col2: "#9A7E66", rise: 380, drift: 20 });
  const tj3 = hero(ink, "tanjiroTM", 120, Y3 + 600, 1.2, -1); tj3.turn(0, 0.55, 0).face(0, "determined").key(0, "kamae", 0).sword(0, true, true)
    .move(S("b6") + 0.05, 420, 0.4, { run: null }).key(tCut - 0.12, "sweep", 0.1).move(W("b6", 3), 250, 0.5, { run: null }).key(W("b6", 3), "drawn", 0.3).face(W("b6", 3), "cold").face(W("b6", 7), "sad")
    .move(S("t1") - 0.4, 150, 0.4, { run: null }).key(S("t1") - 0.25, "kneel", 0.3).face(S("t1") - 0.2, "tired").sword(S("t1") - 0.25, false, false);
  X.water(170, Y3 + 620, 110, -170, -10, S("b6") + 0.05, { dur: 0.45, w: 30 }); X.water(300, Y3 + 620, 110, -170, -10, S("b6") + 0.25, { dur: 0.45, w: 30 });
  X.afterimage(tj3, S("b6") + 0.05, tCut + 0.1, { n: 3, gap: 0.04 }); X.water(620, Y3 + 200, 430, -160, -20, tCut - 0.08, { dur: 0.8, w: 90 }); X.flash(tCut, { dur: 0.25 }); X.impact(tCut + 0.02, { dur: 0.07 });
  L.pop(ink, "Ninth Form: Splashing Water Flow, Turbulent", 540, Y3 - 860, 40, S("b6") + 0.05, "#FFF1D8", "Patrick Hand", false);
  const nf = N.win(W("b6", 3), W("b6", 6)); L.pop(nf, "WON'T FORGIVE.", 540, Y3 - 430, 108, W("b6", 3), RED, "Anton", "slap", -3); L.pop(nf, "許さない", 540, Y3 - 320, 60, W("b6", 3) + 0.1, "#FFF1D8", "Patrick Hand", false);
  X.ring(830, Y3 + 500, W("b6", 10), { r: 200, col: "#FFE38A", dur: 0.7 });
  const am = N.win(S("t1") - 0.05, S("b7") + 0.2); N.burst(540, Y3 - 400, 120, 700, 26, "#FFE38A", 0.3);
  L.pop(am, "IT WAS AMAZING.", 540, Y3 - 430, 116, S("t1"), "#FFFDF6", "Anton", "pop", -3); L.pop(am, "すごかった", 540, Y3 - 320, 56, S("t1") + 0.1, "#FFE38A", "Patrick Hand", false);
  X.ring(380, Y3 + 760, W("b7", 7), { r: 170, col: "#FFE38A", dur: 0.8 });
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.05], [S("b2") - 0.1, 780, Y0 - 250, 1.15, -1], [W("b2", 2) - 0.1, 760, Y0 - 300, 1.3, 2], [W("b2", 6) - 0.1, 760, Y0 - 360, 1.05, -1],
    [W("b2", 8) - 0.15, 600, Y1 + 120, 1.05, 1], [W("b2", 13) - 0.1, 760, Y1 - 140, 1.15, -2], [tStep - 0.15, 650, Y1 + 420, 1.8], [S("b3") - 0.1, 540, Y0 + 60, 1.0],
    [tSpill - 0.1, 420, Y0 + 100, 1.12, 1], [S("b4") - 0.15, 400, Y0 + 260, 1.2, -1], [W("b4", 5) - 0.15, 520, Y0 + 380, 1.4], [S("b5") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("b5", 9) - 0.1, 640, Y2 - 380, 1.1, -1],
    [S("b6") - 0.1, 480, Y3 + 160, 1.05, 1], [W("b6", 3) - 0.1, 560, Y3 + 120, 1.1, -1], [S("t1") - 0.1, 520, Y3 + 140, 1.14], [S("b7") - 0.1, 1000, Y3 + 380, 1.6, -1], [W("b7", 4) - 0.1, 420, Y3 + 380, 1.3, 1],
    [tR - 0.7, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "paper", at: 0.0, gain: -10 }, { type: "tsuzumi", at: W("b2", 2) - 0.02, gain: -4 }, { type: "creak", at: 2.75, gain: -8 }, { type: "tsuzumi", at: 4.28, gain: -9 }, { type: "paper", at: W("b2", 7), gain: -8 },
      { type: "whoosh", at: W("b2", 8) - 0.2, gain: -9 }, { type: "thud", at: tStep, gain: -4 }, { type: "paper", at: tStep + 0.05, gain: -6 }, { type: "tsuzumi", at: W("b3", 0) + 0.05, gain: -5 }, { type: "slash", at: tGouge, gain: -6 },
      { type: "paper", at: tSpill, gain: -4 }, { type: "water", at: W("b4", 6) - 0.05, gain: -9 }, { type: "water", at: W("b4", 7) + 0.3, gain: -9 }, { type: "blip", at: W("b5", 1), gain: -6 }, { type: "zip", at: W("b5", 13), gain: -8 },
      { type: "water", at: S("b6") + 0.05, gain: -7 }, { type: "slash", at: tCut }, { type: "hit", at: tCut + 0.02, gain: -4 }, { type: "tsuzumi", at: W("b6", 10), gain: -11 }, { type: "chime", at: S("t1") - 0.05, gain: -8 }],
    punches: [{ t: W("b2", 2), z: 1.08 }, { t: W("b2", 13), z: 1.1 }, { t: tCut, z: 1.12 }, { t: S("t1"), z: 1.06 }], shakes: [{ t: W("b2", 2), a: 14 }, { t: tCut, a: 16 }, { t: W("b3", 0) + 0.05, a: 10 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick(t); } });
})();
