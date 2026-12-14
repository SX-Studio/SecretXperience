/* Short 28: "Rengoku turned down immortality." — Demon Slayer: Mugen Train (film; TV arc ep 6 "Akaza" and ep 7 "Set Your Heart Ablaze").
   Akaza: 「お前も鬼にならないか？」 ("Why don't you become a demon, too?"), train for 100 or 200 years, never age, never die. Rengoku: 「ならない」 and
   「老いることも死ぬことも、人間という儚い生き物の美しさだ」. He holds Akaza as dawn nears; Akaza tears free and flees the sun; Rengoku dies.
   Kurtz (2008): students for whom graduation was framed as close did more college activities and reported higher well-being over two weeks.
   Rule 21: SUNRISE, planted in the story, pointed at in the final line. Care: his death is one plain sentence; no wound, no blood. */
(function () {
  { const w = window.WORDS.r7; if (w[2] && w[2].text.toLowerCase() === "a" && /^day/i.test(w[3].text)) { w[2].text = "today"; w[2].end = w[3].end; w.splice(3, 1); } }
  const K = SHORT({ keys: { mugen: 1, train: 1, demon: 1, centuries: 1, age: 1, die: 1, holds: 1, sunrise: 1, life: 1, graduation: 1, close: 1, more: 1, happier: 1, ending: 1, count: 1, today: 1 },
    noCap: ["r1", "z1", "k1"], capStyle: "big", capY: 1560, fix: { r3: { 9: "centuries:", 10: "never" }, r6: { 0: "An" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), D2 = DS2(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const D = window.DUR, tR = W("r7", 6) - 0.06;
  H.designs.tanjiroMT = Object.assign({}, H.designs.tanjiro, { box: null });
  const wreck = (p, fl) => { D2.carriage(p, 930, fl + 60, 0.85, 82); D2.carriage(p, 560, fl + 36, 0.8, 7); D2.train(p, 150, fl + 44, 0.85, { tilt: -15 });
    [[90, -330, 60], [40, -430, 80], [110, -540, 100]].forEach(([x, y, r], i) => el("circle", { cx: x, cy: fl + y, r, fill: "#8A8FA0", opacity: 0.22 - i * 0.05 }, p)); };
  // ---------- B0: the wreck before dawn: frame 0 (the offer and the refusal), "would you?", the offer, the answer, the fight until sunrise
  const Y0 = Y(0), FL0 = Y0 + 330, tDawn = S("r4") + 0.2;
  el("rect", { x: -500, y: Y0 - 1500, width: 2100, height: 410, fill: "#0C1330" }, ink);
  D2.dawn(ink, -500, 1600, Y0 - 1100, FL0, { sunX: 760, gh: 770, u: (t) => (t >= tR ? 0 : ease(clamp((t - tDawn) / 2.2, 0, 1))) }); wreck(ink, FL0);
  const bigG = el("g", {}, ink), stG = el("g", {}, ink), big = (t) => t < S("r3") - 0.1 || t >= tR; N.ups.push((t) => { bigG.setAttribute("display", big(t) ? "inline" : "none"); stG.setAttribute("display", big(t) ? "none" : "inline"); });
  const ak0 = hero(bigG, "akaza", 880, Y0 + 330, 1.35, -1); ak0.turn(0, -0.45, 0).face(0, "smile").key(0, "reach", 0);
  const rg0 = hero(bigG, "rengoku", 340, Y0 + 530, 2.0, -1); rg0.turn(0, 0.3, 0).face(0, "smile").key(0, "armsCross", 0).sword(0, false, false).face(S("r2") - 0.05, "determined").key(tR - 0.2, "armsCross", 0.01).face(tR - 0.2, "smile");
  // story-size pair
  D2.compass(stG, 900, Y0 + 440, 330, W("r3", 6), tDawn);
  const akG = el("g", {}, stG), tIn = W("r3", 5) - 0.12; N.ups.push((t) => akG.setAttribute("display", t >= tIn ? "inline" : "none"));
  const rg = hero(stG, "rengoku", 220, Y0 + 520, 1.25, -1); rg.turn(0, 0.5, 0).face(0, "determined").key(0, "kamae", 0).sword(0, true, true)
    .key(S("k1") - 0.1, "drawn", 0.3).face(S("k1"), "smile").key(W("k1", 6), "kamae", 0.3).face(W("k1", 9), "determined")
    .key(W("r4", 1) - 0.3, "sweepBack", 0.14).key(W("r4", 1) - 0.12, "sweep", 0.1).move(W("r4", 1) - 0.2, 560, 0.3, { run: null }).key(W("r4", 1) + 0.3, { torso: 14, head: -8, lL: -40, kL: 50, lR: 26, kR: 12, aR: -92, eR: -8, aL: -74, eL: -18 }, 0.2).face(W("r4", 1), "shout").sword(W("r4", 1) + 0.3, false, false)
    .key(W("r4", 7), "kneel", 0.6).face(W("r4", 7), "tired").face(W("r4", 9), "smile").sword(W("r4", 7), false, false);
  const ak = hero(akG, "akaza", 900, Y0 + 430, 1.3, -1); ak.turn(0, -0.45, 0).face(0, "smile").key(0, "land", 0).key(tIn + 0.2, "ready", 0.25).key(W("r3", 7), "reach", 0.3)
    .key(W("k1", 9), "ready", 0.3).face(W("k1", 9), "smirk").key(W("r4", 1) - 0.15, "punch", 0.1).move(W("r4", 1) - 0.1, 800, 0.2, { run: null }).face(W("r4", 1), "shout").face(W("r4", 4), "wow").key(W("r4", 5) - 0.1, "ready", 0.15).turn(W("r4", 5), 0.5, 0.15).move(W("r4", 5) + 0.1, 1700, 0.5, { run: null });
  X.ring(900, Y0 + 430, tIn, { r: 330, col: "#DCEBFF", dur: 0.5 }); X.afterimage(ak, W("r4", 5) + 0.1, W("r4", 5) + 0.6, { n: 3, gap: 0.04 });
  N.plate(760, Y0 - 620, "AKAZA", tIn + 0.1, { size: 64, sub: "Upper Rank Three", subFill: "#F4E3A1", until: W("r3", 10) - 0.1 });
  const y2 = N.win(S("r2") - 0.03, S("r3") - 0.02); L.pop(y2, "WOULD YOU?", 430, Y0 - 800, 150, S("r2"), "#FFE38A", "Anton", "slap", -3);
  const of = N.win(W("r3", 9) - 0.05, S("z1") - 0.08); L.pop(of, "100 YEARS. 200 YEARS.", 520, Y0 - 780, 84, W("r3", 9), "#DCEBFF", "Anton", "pop", -2); L.pop(of, "NEVER AGE.", 520, Y0 - 650, 110, W("r3", 10), "#FFFDF6", "Anton", "slap", -2); L.pop(of, "NEVER DIE.", 520, Y0 - 520, 110, W("r3", 12), "#FFFDF6", "Anton", "slap", -2);
  const zq = N.win(S("z1") - 0.05, S("k1") - 0.08); L.pop(zq, "WHY DON'T YOU BECOME", 600, Y0 - 760, 78, S("z1"), "#DCEBFF", "Anton", "pop", -2); L.pop(zq, "A DEMON, TOO?", 600, Y0 - 630, 118, W("z1", 4), "#7FB2FF", "Anton", "slap", -2); L.pop(zq, "お前も鬼にならないか？", 600, Y0 - 550, 46, W("z1", 4) + 0.1, "#DCEBFF", "Patrick Hand", false);
  const kq = N.win(S("k1") - 0.05, S("r4") - 0.08); { const nb = ink.childNodes.length; N.burst(540, Y0 - 620, 120, 760, 26, "#FFB24A", 0.22); Array.from(ink.childNodes).slice(nb).forEach((nd) => { if (nd !== kq) kq.appendChild(nd); }); }
  L.pop(kq, "GROWING OLD AND DYING", 540, Y0 - 820, 84, S("k1"), "#FFFDF6", "Anton", "pop", -2); L.pop(kq, "ARE THE BEAUTY", 540, Y0 - 700, 112, W("k1", 4), "#FFB24A", "Anton", "slap", -2);
  L.pop(kq, "OF A FLEETING CREATURE", 540, Y0 - 600, 76, W("k1", 7), "#FFFDF6", "Anton", "pop", -2); L.pop(kq, "LIKE A HUMAN.", 540, Y0 - 490, 112, W("k1", 11), "#FFB24A", "Anton", "slap", -2);
  L.pop(kq, "老いることも死ぬことも、人間という儚い生き物の美しさだ", 540, Y0 - 420, 29, W("k1", 11) + 0.1, "#F4E3A1", "Patrick Hand", false);
  X.flame(330, Y0 + 300, 240, -200, 20, W("k1", 6), { dur: 0.9, w: 60 }); X.flame(500, Y0 + 200, 400, -165, -15, W("r4", 1) - 0.14, { dur: 0.7, w: 90 }); X.flash(W("r4", 1), { dur: 0.22, col: "#FFE2A8" }); X.impact(W("r4", 1) + 0.02, { dur: 0.07 });
  X.afterimage(rg, W("r4", 1) - 0.2, W("r4", 1) + 0.12, { n: 3, gap: 0.04 });
  const sr = N.win(W("r4", 5) - 0.05, W("r4", 8) - 0.1); L.pop(sr, "SUNRISE", 540, Y0 - 620, 170, W("r4", 5), "#FFFDF6", "Anton", "slap", -3);
  const hookOn = (t) => t < S("r2") - 0.03 || t >= tR, n0 = ink.childNodes.length; N.band(Y0, ["RENGOKU TURNED DOWN", 100], ["IMMORTALITY.", 170], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B2: the study: graduation framed as close or far off
  const Y2 = Y(2), FL2 = Y2 + 150; N.floor(Y2 - 150);
  L.pop(ink, "Kurtz, 2008 · college students, two weeks", 540, Y2 - 900, 36, S("r5") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "GRADUATION IS…", 540, Y2 - 790, 80, S("r5") - 0.06, INKC, "Anton", false, -2);
  const cal = (p, x, y, pages, col) => { for (let i = pages - 1; i >= 0; i--) el("rect", { x: x - 80 + i * 7, y: y - 62 + i * 7, width: 160, height: 130, rx: 10, fill: "#FFFDF6", stroke: INKC, "stroke-width": 5 }, p);
    el("rect", { x: x - 80, y: y - 62, width: 160, height: 40, rx: 10, fill: col, stroke: INKC, "stroke-width": 5 }, p); [0, 1, 2].forEach((r) => [0, 1, 2, 3].forEach((c) => el("rect", { x: x - 62 + c * 34, y: y - 8 + r * 24, width: 20, height: 14, fill: "#D8D2C4" }, p))); };
  const lc = N.win(S("r5") - 0.02, S("r6") - 0.08); D2.card(lc, 300, Y2 - 400, 440, 560, "#E9E4DA"); L.pop(lc, "FAR OFF", 300, Y2 - 600, 70, S("r5") + 0.3, "#6A6A72", "Anton", "pop"); cal(lc, 280, Y2 - 470, 6, "#9A9AA4");
  L.pop(lc, "✓", 300, Y2 - 270, 80, W("r5", 9), "#6A6A72", "Anton", false);
  const rc = N.win(W("r5", 4) - 0.1, S("r6") - 0.08); D2.card(rc, 780, Y2 - 400, 440, 560, "#FBE6C4"); L.pop(rc, "CLOSE", 780, Y2 - 600, 70, W("r5", 4), "#C8521E", "Anton", "pop"); cal(rc, 780, Y2 - 470, 1, "#E0762E");
  L.pop(rc, "DID MORE ✓✓✓", 780, Y2 - 280, 62, W("r5", 9), "#3F7A2E", "Anton", "slap", -3); L.pop(rc, "HAPPIER ↑", 780, Y2 - 190, 62, W("r5", 16), "#3F7A2E", "Anton", "slap", -3);
  const kai = mk(ink, "kai", 300, FL2, 0.5, S("r5") + 0.2); kai.face(0, "neutral"); const nia = mk(ink, "nia", 780, FL2, 0.5, W("r5", 4)); nia.face(0, "neutral").face(W("r5", 9), "smile").key(W("r5", 16), "wave", 0.3);
  // ---------- B3: sunrise: an ending makes the time count
  const Y3 = Y(3), FL3 = Y3 + 330; D2.dawn(ink, -500, 1600, Y3 - 1100, FL3, { sunX: 500, gh: 770, u: () => 1 }); wreck(ink, FL3);
  const tj3 = hero(ink, "tanjiroMT", 120, Y3 + 450, 1.1, -1); tj3.turn(0, 0.5, 0).face(0, "sad").key(0, "kneel", 0).sword(0, false, false).cry(S("r6"), D + 1);
  const rg3 = hero(ink, "rengoku", 820, Y3 + 440, 1.35, -1); rg3.turn(0, -0.4, 0).face(0, "smile").key(0, "kneel", 0).sword(0, false, false);
  const ab = N.win(W("r6", 1) - 0.05, tR); el("rect", { x: 90, y: Y3 - 720, width: 900, height: 250, rx: 26, fill: "#1A0E08", opacity: 0.84 }, ab);
  L.pop(ab, "SET YOUR HEART ABLAZE.", 540, Y3 - 590, 88, W("r6", 1), "#FFB24A", "Anton", "pop", -2); L.pop(ab, "心を燃やせ", 540, Y3 - 510, 54, W("r6", 1) + 0.1, "#FFFDF6", "Patrick Hand", false);
  X.ring(500, Y3 + 120, W("r7", 5), { r: 420, col: "#FFF2B8", dur: 0.7 });
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("r2") - 0.05, 420, Y0 - 470, 1.2, -2, 1], [S("r3") - 0.1, 480, Y0 + 20, 1.0, 0, 1], [W("r3", 5) - 0.1, 640, Y0 - 120, 1.06, 1], [W("r3", 9) - 0.1, 560, Y0 - 150, 1.0, -1],
    [S("z1") - 0.08, 620, Y0 - 160, 1.1, 1, 1], [S("k1") - 0.08, 480, Y0 - 160, 1.02, -1, 1], [W("k1", 6) - 0.05, 520, Y0 - 190, 1.1, 1], [W("k1", 11) - 0.05, 540, Y0 - 200, 1.14, -1],
    [S("r4") - 0.08, 560, Y0 + 20, 1.0, 0, 1], [W("r4", 1) + 0.1, 660, Y0 + 60, 1.2, 1], [W("r4", 5) - 0.05, 600, Y0 - 60, 1.0, -1], [W("r4", 8) - 0.1, 600, Y0 + 120, 1.3, 1],
    [S("r5") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("r5", 6) - 0.1, 580, Y2 - 340, 1.06, 1], [W("r5", 15) - 0.1, 640, Y2 - 330, 1.08, -1],
    [S("r6") - 0.1, 540, Y3 - 60, 1.0, 0, 1], [S("r7") - 0.1, 600, Y3 - 80, 1.08, 1], [W("r7", 3) - 0.1, 540, Y3 - 40, 1.1, -1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "flame", at: 0.0, gain: -10 }, { type: "slap", at: S("r2"), gain: -6 }, { type: "land", at: tIn, gain: -5 }, { type: "crack", at: tIn + 0.03, gain: -9 }, { type: "aura", at: W("r3", 6), gain: -12 }, { type: "slap", at: W("r3", 10), gain: -8 }, { type: "slap", at: W("r3", 12), gain: -8 },
      { type: "pop", at: S("z1"), gain: -5 }, { type: "powerup", at: S("k1") - 0.3, gain: -17 }, { type: "flame", at: W("k1", 6), gain: -9 }, { type: "dash", at: W("r4", 1) - 0.2, gain: -7 }, { type: "flame", at: W("r4", 1) - 0.14, gain: -5 }, { type: "hit", at: W("r4", 1) + 0.02, gain: -5 },
      { type: "chime", at: W("r4", 5), gain: -8 }, { type: "dash", at: W("r4", 5) + 0.1, gain: -9 }, { type: "heart", at: W("r4", 9), gain: -6 }, { type: "blip", at: W("r5", 4), gain: -6 }, { type: "chime", at: W("r5", 9), gain: -11 }, { type: "chime", at: W("r5", 16), gain: -11 },
      { type: "flame", at: W("r6", 1), gain: -12 }, { type: "chime", at: W("r7", 5), gain: -9 }],
    punches: [{ t: S("r2"), z: 1.08 }, { t: tIn, z: 1.08 }, { t: W("z1", 4), z: 1.06 }, { t: W("k1", 4), z: 1.06 }, { t: W("r4", 1), z: 1.12 }, { t: W("r4", 5), z: 1.06 }], shakes: [{ t: tIn, a: 12 }, { t: W("r4", 1), a: 16 }], extra: (t) => { N.tick(t); X.tick(t); } });
})();
