/* Short 27: "Shinobu's smile is a lie." — Demon Slayer S1 E24 "Rehabilitation Training": at night on the Butterfly Mansion roof, Tanjiro asks
   「怒ってますか？」 ("Are you angry?"); Shinobu: 「私はいつも怒っているかもしれない」 (she may always be angry), since a demon killed her older sister;
   she has kept "the smile my sister said she loved"; 「少し…疲れまして」 ("I'm a bit exhausted"). Gross & Levenson (1997): 180 women; hiding feelings during
   films cut expressive behaviour but raised sympathetic activation of the cardiovascular system in the emotional films.
   Rule 21: the ROOFTOP, planted in the first story beat, pointed at in the final line. Care: the sister's death is one plain sentence; nothing is shown. */
(function () {
  const K = SHORT({ keys: { smiles: 1, everyone: 1, rooftop: 1, angry: 1, demon: 1, sister: 1, loved: 1, smile: 1, stayed: 1, hide: 1, feelings: 1, sad: 1, film: 1, calm: 1, stress: 1, climbed: 1, hiding: 1, off: 1, one: 1, person: 1, truth: 1 },
    noCap: ["s1", "k1"], capStyle: "big", capY: 1560, fix: { s4: { 8: "smile.", 9: "So" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), D2 = DS2(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const D = window.DUR, tR = W("s7", 11) - 0.06;
  // Tanjiro in recovery at the Butterfly Mansion: off-white high-collared top with red buttons, no haori, no sword (it is being reforged)
  H.designs.tanjiroBM = Object.assign({}, H.designs.tanjiro, { box: null, haori: null, katana: null, jacket: "#EFE9DC", jacketSh: "#CFC7B6", shirt: "#EFE9DC", shirtSh: "#CFC7B6", collar: "#EFE9DC", button: "#C8402A" });
  H.designs.shinobuR = Object.assign({}, H.designs.shinobu, { katana: null });
  // her older sister, as Shinobu remembers her: the same butterfly haori (Shinobu wears it now), long hair, two butterfly clips
  H.designs.kanae = Object.assign({}, H.designs.shinobu, { h: 0.97, katana: null, ribbon: "#F2A6C8", longHair: { len: 210, w: 74, stops: [[0, "#1D1826"], [1, "#2E2540"]] }, backGrad: null,
    eye: Object.assign({}, H.designs.shinobu.eye, { iris: ["#E2A8E8", "#A868C0", "#F8E4FA"] }) });
  const SIT = { drop: 236, torso: 4, head: 2, lL: -80, kL: 82, lR: -68, kR: 76, aL: 24, eL: -34, aR: -14, eR: 26 }, SITT = Object.assign({}, SIT, { aL: 30, eL: -50, aR: -30, eR: 50, head: 6 });
  const bubble = (p, x, y, w, h, lines, size, tail, dn = 1) => { el("path", { d: `M${x + tail - 26},${y + dn * (h / 2 - 4)} l26,${dn * 44} l26,${-dn * 44} Z`, fill: "#FFFDF6", stroke: INKC, "stroke-width": 6, "stroke-linejoin": "round" }, p); D2.card(p, x, y, w, h, "#FFFDF6");
    el("rect", { x: x + tail - 22, y: y + dn * (h / 2 - 5) - 4, width: 44, height: 8, fill: "#FFFDF6" }, p); lines.forEach((s, i) => D2.txt(p, s, x, y + size * 0.34 + (i - (lines.length - 1) / 2) * size * 1.05, size, INKC, "Caveat")); };
  const flies = (p, list) => list.forEach(([x, y, s, c, ph]) => D2.butterfly(p, x, y, s, c, { ph }));
  // ---------- B0: the roof at night: frame 0 (the smile), "yours might be too", she smiles at everyone, the question, the answer
  const Y0 = Y(0), RY = Y0 + 300;
  el("rect", { x: -500, y: Y0 - 1500, width: 2100, height: 410, fill: "#0B1230" }, ink);
  D2.night(ink, -500, 1600, Y0 - 1100, RY + 80, { moon: [860, Y0 - 880, 150], seed: 4 }); D2.roof(ink, 540, RY, 1500, { depth: 800 });
  flies(ink, [[150, Y0 - 700, 1.3, "#BFA8F0", 0.4], [930, Y0 - 250, 1.1, "#8FD9CF", 2.2], [560, Y0 - 960, 0.9, "#F2A6C8", 4.1], [1010, Y0 - 800, 0.8, "#BFA8F0", 5.3]]);
  const bigG = el("g", {}, ink), stG = el("g", {}, ink), big = (t) => t < S("s3") - 0.1 || t >= tR; N.ups.push((t) => { bigG.setAttribute("display", big(t) ? "inline" : "none"); stG.setAttribute("display", big(t) ? "none" : "inline"); });
  const sb0 = hero(bigG, "shinobuR", 370, Y0 + 520, 2.1, -1); sb0.turn(0, 0.35, 0).face(0, "smile").key(0, "think", 0).key(S("s2") - 0.05, { head: 10, aR: -40, eR: -120 }, 0.2).key(tR - 0.2, "think", 0.01);
  // the story-size pair on the ridge
  const tj = hero(stG, "tanjiroBM", 300, RY, 1.25, -1); tj.turn(0, 0.3, 0).face(0, "neutral").key(0, SITT, 0).turn(W("s3", 13) - 0.1, 0.55, 0.3).face(W("s3", 13), "wow").key(W("s3", 13), Object.assign({}, SIT, { head: -6, aR: -30, eR: -60 }), 0.3).face(S("k1"), "neutral").face(S("s4") - 0.2, "sad");
  const sb = hero(stG, "shinobuR", 700, RY - 24, 1.25, -1); sb.turn(0, -0.3, 0).face(0, "smile").key(0, "wave", 0).key(W("s3", 5), "think", 0.3).key(W("s3", 8), SIT, 0.5).move(W("s3", 8), 690, 0.5, { run: null }).turn(W("s3", 8), -0.5, 0.4)
    .face(W("k1", 1) - 0.1, "neutral").key(W("k1", 1), Object.assign({}, SIT, { head: 14, torso: 8 }), 0.4).face(W("k1", 4), "sad")
    .face(W("s4", 9), "smile").key(W("s4", 9), SIT, 0.25);
  N.plate(480, Y0 - 700, "SHINOBU KOCHO", S("s3") + 0.3, { size: 56, sub: "the Insect Hashira", subFill: "#F4E3A1", until: W("s3", 7) - 0.1 });
  const y2 = N.win(S("s2") - 0.03, S("s3") - 0.02); L.pop(y2, "YOURS MIGHT BE TOO.", 430, Y0 - 700, 82, S("s2"), "#FFE38A", "Anton", "slap", -3);
  const sm = N.win(W("s3", 4) - 0.05, W("s3", 7) - 0.1); L.pop(sm, "ALWAYS SMILING", 500, Y0 - 540, 80, W("s3", 4), "#FFFDF6", "Anton", "pop", -3);
  const rt = N.win(W("s3", 10) - 0.05, S("k1") - 0.1); L.pop(rt, "ONE NIGHT, ON A ROOFTOP", 420, Y0 - 800, 62, W("s3", 10), "#F4E3A1", "Anton", false, -2);
  const q = N.win(W("s3", 14) - 0.05, S("k1") - 0.1); bubble(q, 330, RY - 640, 470, 170, ["Are you angry?", "怒ってますか？"], 58, -30);
  const an = N.win(S("k1") - 0.05, S("s4") - 0.1); L.pop(an, "YES.", 460, Y0 - 760, 110, S("k1"), "#FFFDF6", "Anton", "pop", -2); L.pop(an, "MAYBE I AM", 460, Y0 - 640, 96, W("k1", 1), "#FFFDF6", "Anton", "pop", -2);
  L.pop(an, "ALWAYS ANGRY.", 460, Y0 - 510, 108, W("k1", 4), "#FF6A5A", "Anton", "slap", -2); L.pop(an, "私はいつも怒っているかもしれない", 460, Y0 - 430, 40, W("k1", 4) + 0.1, "#F4E3A1", "Patrick Hand", false);
  const so = N.win(W("s4", 9) - 0.05, S("s5") - 0.1); L.pop(so, "SO IT STAYED ON.", 560, Y0 - 590, 100, W("s4", 9), "#FFE38A", "Anton", "slap", -3);
  const hookOn = (t) => t < S("s2") - 0.03 || t >= tR, n0 = ink.childNodes.length; N.band(Y0, ["SHINOBU'S SMILE", 138], ["IS A LIE.", 176], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B1: the memory: her older sister, who loved that smile
  const Y1 = Y(1), F1 = Y1 + 330; el("rect", { x: -500, y: Y1 - 1100, width: 2100, height: 2000, fill: D2.grad([[0, "#1A1630"], [0.6, "#3A2A52"], [1, "#5A3A62"]]) }, ink);
  el("circle", { cx: 540, cy: Y1 - 200, r: 560, fill: "#F2A6C8", opacity: 0.12 }, ink); el("circle", { cx: 540, cy: Y1 - 200, r: 380, fill: "#F2A6C8", opacity: 0.14 }, ink); el("rect", { x: -500, y: F1, width: 2100, height: 570, fill: "#241C38" }, ink);
  const kG = el("g", {}, ink), kn = hero(kG, "kanae", 540, F1, 1.6, -1); kn.turn(0, 0.12, 0).face(0, "smile").key(0, "relax", 0);
  const tGo = W("s4", 2), tLove = W("s4", 5); N.ups.push((t) => kG.setAttribute("opacity", (1 - 0.72 * clamp((t - tGo) / 0.9, 0, 1)).toFixed(2)));
  [[380, -260, 1.2, 0.3], [700, -420, 1.0, 1.7], [520, -620, 1.4, 3.0], [640, -120, 0.9, 4.4], [430, -520, 0.8, 5.6], [600, -300, 1.1, 0.9]].forEach(([x, y, s, ph]) => D2.butterfly(ink, x, Y1 + y, s, "#F2A6C8", { ph, t0: tGo, t1: S("s5"), rise: 150, amp: 60 }));
  N.plate(540, Y1 - 800, "KANAE KOCHO", S("s4") + 0.1, { size: 56, sub: "her older sister", subFill: "#F4E3A1", until: tLove - 0.1 });
  L.pop(N.win(tLove - 0.05, W("s4", 9) - 0.1), "SHE LOVED THAT SMILE.", 540, Y1 - 780, 84, tLove, "#FFFDF6", "Anton", "pop", -2);
  // ---------- B2: the study: watch a sad film, or hide what you feel
  const Y2 = Y(2), FL2 = Y2 + 150; N.floor(Y2 - 150);
  L.pop(ink, "Gross & Levenson, 1997 · 180 women", 540, Y2 - 900, 36, S("s5") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(N.win(S("s5") - 0.1, S("s6") - 0.05), "WATCHING A SAD FILM", 540, Y2 - 790, 74, S("s5") - 0.06, INKC, "Anton", false, -2);
  const meter = (p, x, lvl, t0, col) => { el("rect", { x: x - 34, y: Y2 - 395, width: 68, height: 250, rx: 30, fill: "#FFFDF6", stroke: INKC, "stroke-width": 6 }, p); const f = el("rect", { x: x - 24, y: Y2 - 155, width: 48, height: 0, rx: 22, fill: col }, p);
    el("path", { d: `M${x - 110},${Y2 - 262} c-18,-26 -52,-4 -30,22 l30,28 l30,-28 c22,-26 -12,-48 -30,-22 Z`, fill: col, stroke: INKC, "stroke-width": 4 }, p); D2.txt(p, "BODY", x - 110, Y2 - 320, 44, col === "#D8402A" ? RED : "#6A6A72");
    N.ups.push((t) => { const h = 230 * lvl * ease(clamp((t - t0) / 0.9, 0, 1)); f.setAttribute("height", h.toFixed(0)); f.setAttribute("y", (Y2 - 155 - h).toFixed(0)); }); };
  const face = (p, x, y, kind) => { el("circle", { cx: x, cy: y, r: 54, fill: "#FFE9B8", stroke: INKC, "stroke-width": 6 }, p); el("path", { d: `M${x - 22},${y - 12} v10 M${x + 22},${y - 12} v10`, stroke: INKC, "stroke-width": 8, "stroke-linecap": "round" }, p);
    el("path", { d: kind === "sad" ? `M${x - 22},${y + 28} q22,-22 44,0` : `M${x - 20},${y + 22} h40`, stroke: INKC, "stroke-width": 7, fill: "none", "stroke-linecap": "round" }, p);
    if (kind === "sad") el("path", { d: `M${x + 30},${y + 2} q10,18 0,26 q-10,-8 0,-26 Z`, fill: "#6FB6E8", stroke: INKC, "stroke-width": 3 }, p); };
  const lc = N.win(S("s5") - 0.02, S("s7") - 0.08); D2.card(lc, 300, Y2 - 400, 440, 560, "#E9E4DA"); L.pop(lc, "JUST WATCH", 300, Y2 - 600, 66, S("s5") + 0.3, "#6A6A72", "Anton", "pop"); face(lc, 200, Y2 - 500, "sad"); D2.txt(lc, "FACE", 320, Y2 - 484, 44, "#6A6A72"); meter(lc, 290, 0.42, W("s5", 16), "#E0A24A");
  const rc = N.win(W("s5", 5) - 0.1, S("s7") - 0.08); D2.card(rc, 780, Y2 - 400, 440, 560, "#F3DFDA"); L.pop(rc, "HIDE IT", 780, Y2 - 600, 66, W("s5", 5), RED, "Anton", "pop"); face(rc, 660, Y2 - 500, "flat"); D2.txt(rc, "FACE", 780, Y2 - 484, 44, RED); meter(rc, 770, 0.92, W("s5", 16), "#D8402A");
  L.pop(rc, "CALM", 905, Y2 - 480, 62, W("s5", 14), "#3F7A2E", "Anton", "slap", -6); L.pop(rc, "STRESS ↑", 900, Y2 - 250, 50, W("s5", 17), RED, "Anton", "slap", -6);
  const nia = mk(ink, "nia", 300, FL2, 0.5, S("s5") + 0.2); nia.face(0, "sad"); const rue = mk(ink, "rue", 780, FL2, 0.5, W("s5", 5)); rue.face(0, "neutral");
  X.ring(770, Y2 - 270, W("s6", 3), { r: 210, col: RED, dur: 0.6 }); L.pop(N.win(W("s6", 2) - 0.05, S("s7") - 0.08), "HIDDEN ≠ GONE", 540, Y2 - 780, 100, W("s6", 2), RED, "Anton", "slap", -3);
  // ---------- B3: the roof again: she tells one person the truth
  const Y3 = Y(3), R3 = Y3 + 300; D2.night(ink, -500, 1600, Y3 - 1100, R3 + 80, { moon: [860, Y3 - 880, 150], seed: 4 }); D2.roof(ink, 540, R3, 1500, { depth: 800 });
  flies(ink, [[150, Y3 - 700, 1.3, "#BFA8F0", 0.4], [930, Y3 - 250, 1.1, "#8FD9CF", 2.2], [560, Y3 - 900, 0.9, "#F2A6C8", 4.1], [1010, Y3 - 800, 0.8, "#BFA8F0", 5.3]]);
  const tj3 = hero(ink, "tanjiroBM", 300, R3, 1.25, -1); tj3.turn(0, 0.55, 0).face(0, "neutral").key(0, SIT, 0).face(W("s7", 3), "smile");
  const sb3 = hero(ink, "shinobuR", 690, R3 - 24, 1.25, -1); sb3.turn(0, -0.5, 0).face(0, "tired").key(0, Object.assign({}, SIT, { head: 12, torso: 6 }), 0).face(W("s7", 5), "smile").key(W("s7", 5), SIT, 0.5);
  const tb = N.win(S("s7") + 0.05, W("s7", 9) - 0.1); bubble(tb, 660, R3 - 640, 520, 170, ["I'm a bit exhausted.", "少し…疲れまして"], 56, 40);
  X.ring(540, R3 - 60, W("s7", 10), { r: 520, col: "#F4E3A1", dur: 0.7 });
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("s2") - 0.05, 430, Y0 - 440, 1.25, -2, 1], [S("s3") - 0.1, 600, Y0 - 120, 1.12, 1, 1], [W("s3", 4) - 0.1, 600, Y0 - 200, 1.2, -1], [W("s3", 7) - 0.1, 520, Y0 - 100, 1.0, 0],
    [W("s3", 13) - 0.1, 440, Y0 - 160, 1.15, 1], [S("k1") - 0.1, 600, Y0 - 260, 1.12, -1, 1], [W("k1", 4) - 0.05, 540, Y0 - 260, 1.18, 1], [S("s4") - 0.1, 540, Y1 - 150, 1.0, 0, 1], [tLove - 0.1, 540, Y1 - 220, 1.1, -1],
    [W("s4", 9) - 0.08, 560, Y0 - 180, 1.2, 1, 1], [S("s5") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("s5", 10) - 0.1, 560, Y2 - 340, 1.06, 1], [W("s5", 16) - 0.1, 660, Y2 - 330, 1.08, -1], [S("s6") - 0.1, 600, Y2 - 300, 1.08, 1],
    [S("s7") - 0.1, 600, Y3 - 130, 1.15, 0, 1], [W("s7", 5) - 0.1, 540, Y3 - 100, 1.0, -1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "chime", at: 0.0, gain: -14 }, { type: "slap", at: S("s2"), gain: -7 }, { type: "pop", at: S("s3") + 0.3, gain: -4 }, { type: "pop", at: W("s3", 4), gain: -5 }, { type: "dash", at: W("s3", 8), gain: -12 }, { type: "pop", at: W("s3", 14), gain: -3 },
      { type: "drop", at: S("k1") - 0.05, gain: -6 }, { type: "heart", at: W("k1", 4), gain: -7 }, { type: "chime", at: tGo, gain: -12 }, { type: "paper", at: tGo + 0.1, gain: -12 }, { type: "slap", at: W("s4", 9), gain: -8 },
      { type: "blip", at: W("s5", 5), gain: -6 }, { type: "pop", at: W("s5", 14), gain: -4 }, { type: "heart", at: W("s5", 17), gain: -5 }, { type: "heart", at: W("s5", 19), gain: -5 }, { type: "slap", at: W("s6", 2), gain: -8 },
      { type: "pop", at: S("s7") + 0.05, gain: -4 }, { type: "chime", at: W("s7", 10), gain: -10 }],
    punches: [{ t: S("s2"), z: 1.08 }, { t: W("k1", 4), z: 1.08 }, { t: W("s4", 9), z: 1.06 }, { t: W("s6", 2), z: 1.05 }], shakes: [{ t: W("k1", 4), a: 6 }], extra: (t) => { N.tick(t); X.tick(t); } });
})();
