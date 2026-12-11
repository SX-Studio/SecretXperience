/* Short 26: "Tanjiro talks to himself." — Demon Slayer S1 E12 (Tsuzumi Mansion): a broken rib and leg from the fight before, his spirit breaking,
   then "Give it all you've got, Tanjiro! You've got this!" (subtitle wording; 頑張れ炭治郎 頑張れ). Kross et al. (2014): using your own name while
   reflecting before a stressful speech → less distress, better performance per objective raters (7 studies, N = 585).
   Rule 21: the BROKEN LEG label planted in the first story beat, pointed at in the final line. Care: no beheading; the fight is not finished on screen. */
(function () {
  const K = SHORT({ keys: { drum: 1, demon: 1, broken: 1, leg: 1, spirit: 1, breaking: 1, name: 1, own: 1, stressful: 1, speech: 1, calmer: 1, judges: 1, higher: 1, distance: 1, coaching: 1, friend: 1, scared: 1, kid: 1 },
    noCap: ["a1", "t1"], capStyle: "big", capY: 1560, fix: { a2: { 1: "should" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), DSK = DS(I), D2 = DS2(K, N), { mk } = N, ink = K.ink;
  const hero = (p, ...a) => { const h = H.make(p, ...a); N.cast.push(h); return h; };
  const D = window.DUR, tR = W("a7", 13) - 0.06;
  H.designs.tanjiroTM = Object.assign({}, H.designs.tanjiro, { box: null });
  const GR = { air: 0, lift: 0, root: 0, drop: 0 }, KAMAE = Object.assign({ torso: 6, head: -4, lL: -30, kL: 34, lR: 22, kR: 10, aR: -58, eR: -58, aL: -40, eL: -84, bR: -64, bL: -64 }, GR), LAND = Object.assign({ torso: 30, head: 14, lL: -80, kL: 120, lR: 40, kR: 64, aL: 60, eL: -30, aR: -40, eR: -40 }, GR);
  const SELF = Object.assign({ torso: -6, head: -14, lL: -22, kL: 26, lR: 20, kR: 8, aR: -36, eR: -128, aL: 16, eL: -16, bR: -64, bL: -64 }, GR), ROAR = Object.assign({ torso: -10, head: -22, lL: -30, kL: 30, lR: 26, kR: 8, aR: -150, eR: -40, aL: 26, eL: -30, bR: -64, bL: -64 }, GR);
  const bubble = (p, x, y, w, h, lines, size, tail) => { el("path", { d: `M${x + tail - 26},${y + h / 2 - 4} l26,44 l26,-44 Z`, fill: "#FFFDF6", stroke: INKC, "stroke-width": 6, "stroke-linejoin": "round" }, p); D2.card(p, x, y, w, h, "#FFFDF6");
    el("rect", { x: x + tail - 22, y: y + h / 2 - 9, width: 44, height: 8, fill: "#FFFDF6" }, p); lines.forEach((s, i) => D2.txt(p, s, x, y + size * 0.34 + (i - (lines.length - 1) / 2) * size * 1.05, size, INKC, "Caveat")); };
  // ---------- B0: the Tsuzumi Mansion: frame 0 (fist to his chest, talking to himself), the drum, the broken leg, the spirit breaking, the shout
  const Y0 = Y(0), RC = [540, Y0 + 400];
  el("rect", { x: -700, y: Y0 - 1600, width: 2500, height: 2700, fill: "#24190F" }, ink); const roomG = el("g", {}, ink); DSK.room(roomG, 540, Y0 + 50, 1900, 2100, { tint: ["#F29A46", 0.55], blend: "multiply" });
  const tA = W("a3", 6) + 0.05, tB = W("a3", 12) - 0.1, rot = (t) => 90 * (ease(clamp((t - tA) / 0.3, 0, 1)) - ease(clamp((t - tB) / 0.3, 0, 1)));
  N.ups.push((t) => roomG.setAttribute("transform", `rotate(${(t < S("a4") ? rot(t) : 0).toFixed(2)} ${RC[0]} ${RC[1]})`));
  const tGouge = W("a3", 14); [0, 1, 2].forEach((k) => { const ln = el("path", { d: `M980,${Y0 + 330 + k * 40} L60,${Y0 + 300 + k * 52}`, stroke: k === 1 ? "#FFF1D8" : "#B4302C", "stroke-width": 16, "stroke-linecap": "round", fill: "none", "stroke-dasharray": 1000, "stroke-dashoffset": 1000 }, roomG);
    N.ups.push((t) => { const u = clamp((t - tGouge - k * 0.05) / 0.3, 0, 1), f = clamp((t - tGouge - 0.9) / 0.5, 0, 1); ln.setAttribute("stroke-dashoffset", (1000 * (1 - u)).toFixed(0)); ln.setAttribute("opacity", (1 - f).toFixed(2)); }); });
  const ky = hero(ink, "kyogai", 840, Y0 + 330, 1.32, -1); ky.turn(0, -0.45, 0).face(0, "gruff").key(0, "ponShoulder", 0)
    .key(tA - 0.35, "ponUp", 0.25).key(tA - 0.05, "ponShoulder", 0.06).face(tA - 0.05, "shout").face(tA + 0.8, "gruff").key(tGouge - 0.3, "ponUp", 0.2).key(tGouge - 0.04, "ponBelly", 0.06).face(tGouge, "shout").face(S("t1"), "gruff")
    .key(tR - 0.3, "ponShoulder", 0.01).face(tR - 0.3, "gruff");
  N.plate(790, Y0 - 760, "KYOGAI", W("a3", 5) - 0.05, { size: 60, sub: "the drum demon", until: W("a3", 8) - 0.05 });
  const tjG = el("g", {}, ink), tj0G = el("g", {}, ink); N.ups.push((t) => { const big = t < S("a3") - 0.1 || t >= tR; tj0G.setAttribute("display", big ? "inline" : "none"); tjG.setAttribute("display", big ? "none" : "inline"); });
  const tj0 = hero(tj0G, "tanjiroTM", 330, Y0 + 440, 2.0, -1); tj0.turn(0, 0.5, 0).face(0, "shout").key(0, SELF, 0).sword(0, false, false).key(S("a2") - 0.05, ROAR, 0.14).key(tR - 0.2, SELF, 0.01);
  const tj = hero(tjG, "tanjiroTM", 300, Y0 + 560, 1.2, -1); tj.turn(0, 0.5, 0).face(0, "shout").key(0, KAMAE, 0).sword(0, true, true)
    .key(S("a3"), KAMAE, 0.3).face(S("a3"), "strain").sword(S("a3"), true, true).key(W("a3", 8), LAND, 0.25).face(W("a3", 13), "tired")
    .key(S("t1") - 0.15, KAMAE, 0.2).key(S("t1") + 0.1, ROAR, 0.16).face(S("t1"), "shout").sword(S("t1"), true, false).key(W("t1", 6), SELF, 0.2).key(W("t1", 6) + 0.25, ROAR, 0.14).face(S("a4"), "determined").key(S("a4"), KAMAE, 0.3);
  // little speech ticks beside his mouth in frame 0
  const tk = el("g", {}, ink); [[-30, -20, -70, -44], [-34, 8, -82, 8], [-30, 34, -70, 58]].forEach(([a, b, c, d]) => el("path", { d: `M${560 - a},${Y0 - 440 + b} L${560 - c},${Y0 - 440 + d}`, stroke: "#FFE38A", "stroke-width": 10, "stroke-linecap": "round" }, tk));
  N.ups.push((t) => tk.setAttribute("opacity", (t < S("a2") - 0.05 || t >= tR) ? (0.55 + 0.45 * Math.sin(t * 14)).toFixed(2) : 0));
  const y2 = N.win(S("a2") - 0.03, S("a3") - 0.02); L.pop(y2, "YOU SHOULD TOO.", 440, Y0 - 800, 104, S("a2"), "#FFE38A", "Anton", "slap", -3);
  const bl = N.win(W("a3", 9), S("t1") - 0.1); L.arrow(bl, 150, Y0 + 100, 240, Y0 + 440, W("a3", 9), { curve: [120, Y0 + 300], color: RED, w: 10 }); L.pop(bl, "BROKEN LEG", 190, Y0 + 70, 70, W("a3", 9), RED, "Anton", false, -3);
  L.pop(N.win(W("a3", 13), S("t1") - 0.1), "SPIRIT: BREAKING", 380, Y0 - 330, 84, W("a3", 13), "#FFF1D8", "Anton", "slap", 3);
  const sh = N.win(S("t1") - 0.05, S("a5") - 0.05); N.burst(400, Y0 - 580, 120, 760, 26, "#FFE38A", 0.28);
  L.pop(sh, "GIVE IT ALL YOU'VE GOT,", 400, Y0 - 790, 74, S("t1"), "#FFFDF6", "Anton", "pop", -2); L.pop(sh, "TANJIRO!", 400, Y0 - 620, 190, W("t1", 5) - 0.05, "#FFE38A", "Anton", "slap", -2);
  L.pop(sh, "YOU'VE GOT THIS!", 400, Y0 - 510, 92, W("t1", 6), "#FFFDF6", "Anton", "pop", -2); L.pop(sh, "頑張れ炭治郎 頑張れ!", 400, Y0 - 430, 50, W("t1", 6) + 0.1, "#FFE38A", "Patrick Hand", false);
  const nm = el("rect", { x: 82, y: Y0 - 778, width: 636, height: 180, rx: 20, fill: "none", stroke: RED, "stroke-width": 12, "stroke-dasharray": 1700, "stroke-dashoffset": 1700, transform: `rotate(-2 400 ${Y0 - 690})` }, sh);
  N.ups.push((t) => nm.setAttribute("stroke-dashoffset", (1700 * (1 - clamp((t - W("a4", 1)) / 0.4, 0, 1))).toFixed(0)));
  const hookOn = (t) => t < S("a2") - 0.03 || t >= tR, n0 = ink.childNodes.length; N.band(Y0, ["TANJIRO TALKS", 150], ["TO HIMSELF.", 168], "DEMON SLAYER", { dy: 40 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  // ---------- B2: the study: "I" or your own name before a stressful speech
  const Y2 = Y(2), FL2 = Y2 + 150; N.floor(Y2 - 150);
  L.pop(ink, "Kross et al., 2014 · 7 studies, 585 people", 540, Y2 - 900, 36, S("a5") - 0.08, L.GREY, "Patrick Hand", false);
  L.pop(ink, "BEFORE A STRESSFUL SPEECH", 540, Y2 - 790, 70, S("a5") - 0.06, INKC, "Anton", false, -2);
  const cards = N.win(S("a5") - 0.02, S("a6") - 0.08);
  D2.card(cards, 300, Y2 - 400, 440, 560, "#E9E4DA"); L.pop(cards, "USED “I”", 300, Y2 - 600, 70, S("a5") + 0.25, "#6A6A72", "Anton", "pop"); bubble(cards, 300, Y2 - 450, 380, 170, ["Why am I", "so nervous?"], 58, -60);
  const rc = N.win(W("a5", 5) - 0.1, S("a6") - 0.08); D2.card(rc, 780, Y2 - 400, 440, 560, "#E3F0D8"); L.pop(rc, "USED THEIR NAME", 780, Y2 - 600, 58, W("a5", 5), "#3F7A2E", "Anton", "pop"); bubble(rc, 780, Y2 - 450, 380, 170, ["Why is Rue", "so nervous?"], 58, -60);
  L.pop(rc, "CALMER ✓", 780, Y2 - 250, 70, W("a5", 13), "#3F7A2E", "Anton", "slap", -4); L.pop(rc, "JUDGES: HIGHER ↑", 780, Y2 - 165, 54, W("a5", 16), "#3F7A2E", "Anton", "pop", -2);
  L.pop(cards, "…", 300, Y2 - 220, 110, W("a5", 13), "#6A6A72", "Anton", false);
  const mo = mk(ink, "mo", 300, FL2, 0.5, S("a5") + 0.2); mo.face(0, "sad"); const rue = mk(ink, "rue", 700, FL2, 0.5, W("a5", 5)); rue.face(0, "neutral").face(W("a5", 13), "smile");
  // "distance, like coaching a friend": a second Rue steps out and coaches the first
  const gh = el("g", { opacity: 0.6 }, ink), coach = mk(gh, "rue", 950, FL2, 0.5, W("a6", 2)); coach.face(0, "smile").key(W("a6", 6), "point", 0.3);
  const ds = N.win(W("a6", 4) - 0.05, S("a7")); L.arrow(ds, 760, FL2 - 120, 890, FL2 - 120, W("a6", 4), { color: RED, w: 8 }); L.arrow(ds, 890, FL2 - 80, 760, FL2 - 80, W("a6", 4) + 0.05, { color: RED, w: 8 }); L.pop(ds, "DISTANCE", 825, FL2 - 300, 60, W("a6", 4), RED, "Anton", "pop", -2);
  const cb = N.win(W("a6", 6) - 0.05, S("a7")); bubble(cb, 800, FL2 - 520, 480, 110, ["You've got this, Rue."], 60, 130);
  // ---------- B3: the same room: he stands back up; your turn
  const Y3 = Y(3); DSK.room(ink, 540, Y3 + 50, 1900, 2100, { tint: ["#F29A46", 0.55], blend: "multiply" });
  const ky3 = hero(ink, "kyogai", 850, Y3 + 400, 1.25, -1); ky3.turn(0, -0.45, 0).face(0, "gruff").key(0, "ponShoulder", 0).key(W("a7", 8), "ponUp", 0.2).face(W("a7", 9), "shout");
  const tj3 = hero(ink, "tanjiroTM", 260, Y3 + 600, 1.2, -1); tj3.turn(0, 0.5, 0).face(0, "tired").key(0, LAND, 0).sword(0, true, true).key(S("a7") + 0.1, KAMAE, 0.5).face(W("a7", 2), "determined")
    .key(W("a7", 9) - 0.1, { air: 1, lift: -150, root: 8, torso: 14, head: 20, lL: -70, kL: 90, lR: 20, kR: 70 }, 0.16).move(W("a7", 9) - 0.1, 470, 0.5, { run: null }).key(W("a7", 11), KAMAE, 0.14);
  X.water(300, Y3 + 620, 120, -170, -10, W("a7", 9) - 0.1, { dur: 0.5, w: 34 }); X.afterimage(tj3, W("a7", 9) - 0.1, W("a7", 11), { n: 3, gap: 0.04 });
  const fb = N.win(W("a7", 3) - 0.05, tR); el("rect", { x: 110, y: Y3 - 690, width: 860, height: 360, rx: 26, fill: "#15100C", opacity: 0.86 }, fb); L.pop(fb, "YOU'VE GOT THIS,", 540, Y3 - 560, 104, W("a7", 3), "#FFFDF6", "Anton", "pop", -2); el("path", { d: `M250,${Y3 - 400} h580`, stroke: "#FFE38A", "stroke-width": 12, "stroke-linecap": "round" }, fb);
  L.pop(fb, "your name", 540, Y3 - 420, 84, W("a7", 4), "#FFE38A", "Caveat", "pop", -3); L.pop(fb, "!", 880, Y3 - 400, 120, W("a7", 4), "#FFFDF6", "Anton", false);
  const lg = N.win(W("a7", 11) - 0.05, tR); L.pop(lg, "BROKEN LEG", 650, Y3 + 715, 76, W("a7", 11), "#FFFDF6", "Anton", "pop", -3); X.ring(630, Y3 + 470, W("a7", 12), { r: 170, col: "#FFE38A", dur: 0.5 });
  // ---------- camera
  const shots = [[0, 540, Y0 + 40, 1.0], [0.02, 540, Y0 + 20, 1.06], [S("a2") - 0.05, 430, Y0 - 430, 1.25, -2, 1], [S("a3") - 0.1, 540, Y0 + 60, 1.0, 0, 1], [W("a3", 5) - 0.1, 760, Y0 - 250, 1.2, 2],
    [W("a3", 8) - 0.1, 420, Y0 + 240, 1.22, -1], [W("a3", 13) - 0.1, 400, Y0 + 60, 1.12, 1], [S("t1") - 0.1, 500, Y0 - 100, 1.0, 0, 1], [W("t1", 6) - 0.05, 520, Y0 - 160, 1.06, -1], [S("a4") - 0.05, 420, Y0 - 600, 1.3, -1],
    [S("a5") - 0.1, 540, Y2 - 330, 1.0, 0, 1], [W("a5", 9) - 0.1, 560, Y2 - 340, 1.06, 1], [W("a5", 13) - 0.1, 620, Y2 - 330, 1.08, -1], [S("a6") - 0.1, 820, Y2 + 10, 1.45, 0, 1], [W("a6", 5), 830, Y2 - 30, 1.5, 1],
    [S("a7") - 0.1, 540, Y3 + 160, 1.0, 0, 1], [W("a7", 3) - 0.1, 540, Y3 + 60, 1.04, -1], [W("a7", 8) - 0.1, 560, Y3 + 200, 1.12, 1], [W("a7", 11) - 0.05, 660, Y3 + 450, 1.55, -1], [tR, 540, Y0 + 40, 1.0, 0, 1]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "tsuzumi", at: 0.0, gain: -12 }, { type: "slap", at: S("a2"), gain: -6 }, { type: "tsuzumi", at: tA - 0.03, gain: -5 }, { type: "creak", at: tA + 0.05, gain: -9 }, { type: "land", at: W("a3", 8) + 0.2, gain: -8 },
      { type: "tsuzumi", at: tGouge - 0.02, gain: -7 }, { type: "slash", at: tGouge + 0.02, gain: -8 }, { type: "heart", at: W("a3", 16), gain: -8 }, { type: "powerup", at: S("t1") - 0.25, gain: -16 }, { type: "chime", at: W("a4", 1), gain: -9 },
      { type: "blip", at: W("a5", 5), gain: -6 }, { type: "chime", at: W("a5", 13), gain: -10 }, { type: "chime", at: W("a5", 16), gain: -12 }, { type: "pop", at: W("a6", 2), gain: -4 }, { type: "pop", at: W("a6", 6), gain: -4 },
      { type: "tsuzumi", at: W("a7", 9), gain: -9 }, { type: "water", at: W("a7", 9) - 0.1, gain: -9 }, { type: "chime", at: W("a7", 12), gain: -10 }],
    punches: [{ t: S("a2"), z: 1.08 }, { t: tA, z: 1.08 }, { t: W("t1", 5), z: 1.1 }, { t: W("a4", 1), z: 1.05 }], shakes: [{ t: tA, a: 14 }, { t: tGouge, a: 10 }, { t: W("t1", 5), a: 8 }], extra: (t) => { N.tick(t); X.tick(t); DSK.tick(t); } });
})();
