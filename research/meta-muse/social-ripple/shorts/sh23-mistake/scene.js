/* Short 23: "You are your worst mistake." — Overwatch, Hudson (comic "No Easy Answers"): he fought humans in the Omnic Crisis, awakened, was horrified,
   and took odd jobs helping the people he had fought. Tangney, Stuewig & Martinez (2014): guilt-proneness predicted less re-offending; shame-proneness did not.
   Rule 21: the puddle in frame 0 reflects the war machine -> "Check the puddle: same machine." */
(function () {
  const K = SHORT({ keys: { mistake: 1, hudson: 1, fought: 1, crisis: 1, woke: 1, horrified: 1, hide: 1, jobs: 1, helping: 1, guilt: 1, less: 1, shame: 1, "didn't": 1, puddle: 1, machine: 1, fix: 1 },
    noCap: ["d1"], capStyle: "big", capY: 1560, fix: { d5: { 6: "guilt:", 7: "\"I", 10: "bad\"", 13: "re-offending.", 14: "Shame:", 15: "\"I", 17: "bad\"" }, d6: { 2: "puddle:", 10: "say…" } } });
  const { S, E, W, T, I, Y, el, INKC, RED, clamp, ease } = K, L = LIB(K), C = CAST(I), N = NSHORT(K, L, C), H = HERO(I), X = FX(K), O = OW(K, N), { mk } = N, ink = K.ink;
  const hero = (...a) => { const h = H.make(ink, ...a); N.cast.push(h); return h; };
  const tR = W("d6", 7), GR = { air: 0, lift: 0, root: 0, drop: 0 };
  H.designs.hudsonWake = Object.assign({}, H.designs.hudsonWar, { omni: { plate: "#17181E", jaw: "#6E7686", eye: "#FFE04A", slant: 0.02, hat: null } });
  H.designs.hudsonJob = Object.assign({}, H.designs.hudson, { haori: null, katana: null, pads: null, jacket: "#F1EEE6", jacketSh: "#CFCAC0" });
  const UMB = Object.assign({ torso: 0, head: 6, aR: -40, eR: -118, aL: 8, eL: -6, lL: 3, kL: 0, lR: -3, kR: 0 }, GR), HANDS = Object.assign({ torso: 10, head: 26, aL: -34, eL: -96, aR: -40, eR: -92, lL: 3, kL: 0, lR: -3, kR: 0 }, GR);
  const KNEEL = Object.assign({ torso: 20, head: 30, lL: -88, kL: 92, lR: 12, kR: 98, aL: 10, eL: -10, aR: -6, eR: -4 }, GR), CARRY = Object.assign({ torso: 4, head: -4, aL: -40, eL: -84, aR: -46, eR: -80 }, GR);
  // ---------- B0: rain in Midtown tonight: the detective holds his umbrella over a kid; the puddle still shows the war machine (frame 0, payoff, loop)
  const Y0 = Y(0), FL0 = Y0 + 820;
  O.city(ink, -400, 1500, Y0 - 1400, FL0, { seed: 11, gh: 400 });
  O.puddle(ink, 170, FL0 + 60, 180); O.warHead(ink, 170, FL0 + 34, 1.15);
  const kid = mk(ink, "mo", 420, FL0, 0.9, -1); kid.face(0, "smile");
  const hd = hero("hudson", 760, FL0, 2.1, -1); hd.turn(0, -0.5, 0).face(0, "neutral").key(0, UMB, 0).sword(0, false, false);
  O.canopy(ink, 357, Y0 - 560, 340, 357, Y0 - 316);
  O.rain(ink, -400, 1500, Y0 - 1400, FL0 + 400, { op: 0.45 });
  const hookOn = (t) => t < S("d2") + 0.25 || t >= tR - 0.25, n0 = ink.childNodes.length; N.band(Y0, ["YOU ARE YOUR", 132], ["WORST MISTAKE.", 150], "OVERWATCH", { dy: 100 });
  const hookG = el("g", {}, ink); Array.from(ink.childNodes).slice(n0, -1).forEach((nd) => hookG.appendChild(nd)); N.ups.push((t) => hookG.setAttribute("display", hookOn(t) ? "inline" : "none"));
  N.plate(800, Y0 - 30, "HUDSON", W("d2", 3) - 0.05, { subFill: "#F4E3A1", size: 64, sub: "omnic detective, New York", until: W("d2", 4) + 0.1 });
  const pw = N.win(S("d6"), tR - 0.3); L.pop(pw, "SAME", 130, FL0 - 330, 88, W("d6", 3), "#FF6B5E", "Anton", "slap", -3); L.pop(pw, "MACHINE.", 130, FL0 - 240, 88, W("d6", 4), "#FF6B5E", "Anton", false, -3); X.ring(170, FL0 + 60, W("d6", 2), { r: 330, col: "#FF4A3A", dur: 0.6 });
  // ---------- B1: the Omnic Crisis (his past), then the Awakening
  const Y1 = Y(1), FL1 = Y1 + 620;
  O.city(ink, -400, 1500, Y1 - 980, FL1, { seed: 5, sky: ["#2A0C10", "#5A1A16", "#A8401E"], far: "#3A1414", near: "#1A0A0C", win: "#FF9A4A", ground: "#1E1012", fire: true });
  const warG = N.win(S("d2"), W("d3", 2) + 0.02), wakeG = N.win(W("d3", 2) + 0.02, S("d4") + 0.3);
  const w1 = H.make(warG, "hudsonWar", 430, FL1, 1.6, -1); N.cast.push(w1); w1.turn(0, 0.5, 0).face(0, "shout").key(0, "ready", 0).key(W("d2", 4) - 0.1, "punch", 0.14).key(W("d2", 5) + 0.1, "ready", 0.2).key(W("d2", 8), "windup", 0.2).key(W("d2", 9), "slash", 0.14);
  L.pop(warG, "OMNIC CRISIS", 540, Y1 - 760, 120, W("d2", 8) - 0.05, "#FFD9A0", "Anton", "slam", -3); L.pop(warG, "he fought on New York's streets", 540, Y1 - 670, 44, W("d2", 8) + 0.1, "#FFD9A0", "Patrick Hand", false, -3);
  X.impact(760, FL1 - 420, W("d2", 4), {}); X.flash(W("d3", 2), {});
  const w2 = H.make(wakeG, "hudsonWake", 430, FL1, 1.6, -1); N.cast.push(w2); w2.turn(0, 0.5, 0).face(0, "wow").key(0, HANDS, 0).key(W("d3", 4), KNEEL, 0.35);
  L.pop(wakeG, "THE AWAKENING", 460, Y1 - 640, 88, W("d3", 2) + 0.05, "#FFF3C4", "Anton", false, -2); L.pop(wakeG, "WHAT HAVE I DONE?", 470, Y1 - 540, 62, W("d3", 4), "#FFE04A", "Caveat", "pop", 4);
  // ---------- B2: odd jobs for the people he had fought
  const Y2 = Y(2), FL2 = Y2 + 620;
  O.city(ink, -400, 1500, Y2 - 1100, FL2, { seed: 23, sky: ["#6FA8D8", "#9CC6E6", "#CFE4F2"], far: "#8FA6BC", near: "#5E7288", win: "#F4F1E4", ground: "#8A8C92" });
  const hj = hero("hudsonJob", 220, FL2, 1.35, S("d4") - 0.2); hj.turn(0, 0.5, 0).face(0, "neutral").key(0, CARRY, 0).move(S("d4"), 520, 1.6, { run: "walk" }).key(W("d4", 7), Object.assign({ torso: 16, head: 6, aL: -60, eL: -40, aR: -70, eR: -30 }, GR), 0.3);
  const crt = O.crate(ink, 0, 0, 1.2); N.ups.push((t) => { const u = ease(clamp((t - S("d4")) / 1.6, 0, 1)), dn = ease(clamp((t - W("d4", 7)) / 0.3, 0, 1)); crt.setAttribute("transform", `translate(${330 + 300 * u + 40 * dn},${FL2 - 250 + 250 * dn}) scale(1.2)`); });
  const rue = mk(ink, "rue", 850, FL2, 0.9, S("d4") - 0.2); rue.face(0, "wow").face(W("d4", 7), "smile").key(W("d4", 9), "wave", 0.3); const kai = mk(ink, "kai", 1010, FL2, 0.86, S("d4") - 0.2); kai.face(0, "gruff").face(W("d4", 9), "smile");
  L.pop(ink, "ODD JOBS", 560, Y2 - 640, 120, W("d4", 5), "#15161C", "Anton", "pop", -3); L.pop(ink, "for the people he'd fought", 560, Y2 - 560, 48, W("d4", 8), "#15161C", "Patrick Hand", false, -3);
  // ---------- B3: guilt vs shame
  const Y3 = Y(3), FL3 = Y3 + 150; N.floor(Y3 - 150);
  L.pop(ink, "Tangney, Stuewig & Martinez, 2014 · 476 jail inmates · followed 1 year after release", 540, Y3 - 900, 30, S("d5") + 0.1, L.GREY, "Patrick Hand", false);
  L.pop(ink, "WHO RE-OFFENDED LESS?", 540, Y3 - 800, 64, S("d5") + 0.15, INKC, "Anton", false, -2);
  const cardAt = (x, t0, fill, title, quote, res, col) => { const g = N.win(t0, 1e9); O.card(g, x, Y3 - 400, 440, 560, fill); L.pop(g, title, x, Y3 - 580, 96, t0, col, "Anton", "pop"); L.pop(g, quote, x, Y3 - 470, 46, t0 + 0.15, INKC, "Caveat", false); return g; };
  const cg = cardAt(290, W("d5", 6) - 0.05, "#E4F3E6", "GUILT", "“I did something bad.”", 0, "#2E8B57"); L.pop(cg, "↓", 290, Y3 - 300, 130, W("d5", 12), "#2E8B57", "Anton", "chime"); L.pop(cg, "LESS RE-OFFENDING", 290, Y3 - 210, 44, W("d5", 12) + 0.1, "#2E8B57", "Anton", false);
  const cs = cardAt(790, W("d5", 14) - 0.05, "#F1E6E4", "SHAME", "“I am bad.”", 0, RED); L.pop(cs, "—", 790, Y3 - 310, 130, W("d5", 18), "#7A7A7A", "Anton", "thud"); L.pop(cs, "DIDN'T HELP", 790, Y3 - 210, 44, W("d5", 18) + 0.1, "#7A7A7A", "Anton", false);
  const nia = mk(ink, "nia", 300, FL3, 0.5, S("d5") + 0.2); nia.face(0, "smile").key(W("d5", 12), "point", 0.3); const mo2 = mk(ink, "mo", 800, FL3, 0.5, S("d5") + 0.2); mo2.face(0, "neutral").face(W("d5", 18), "sad");
  // ---------- camera
  const shots = [[0, 540, Y0 + 100, 1.0], [0.02, 540, Y0 + 80, 1.05], [S("d2") - 0.1, 700, Y0 - 250, 1.15, -1], [W("d2", 4) - 0.2, 480, Y1 - 100, 1.1, 1, 1], [W("d2", 8) - 0.1, 540, Y1 - 180, 1.2, -2],
    [W("d3", 2), 460, Y1 - 300, 1.5, 0, 1], [W("d3", 4) - 0.1, 520, Y1 - 60, 1.25, 1], [S("d4") - 0.1, 480, Y2 - 220, 1.05, 0, 1], [W("d4", 7) - 0.1, 660, Y2 - 60, 1.25, -1],
    [S("d5") - 0.1, 540, Y3 - 330, 1.0, 0, 1], [W("d5", 6) - 0.1, 510, Y3 - 330, 1.08, -1], [W("d5", 14) - 0.1, 570, Y3 - 330, 1.08, 1],
    [S("d6") - 0.1, 230, FL0 - 170, 1.7, 0, 1], [W("d6", 5) - 0.1, 700, Y0 - 300, 1.2, -1], [tR - 0.7, 540, Y0 + 100, 1.0]];
  K.run({ shots, drift: 0.02, glide: 0.45, loop: true, cutSound: true,
    events: [{ type: "thud", at: 0.0, gain: -10 }, { type: "hit", at: W("d2", 4), gain: -6 }, { type: "slam", at: W("d2", 9), gain: -8 }, { type: "chime", at: W("d3", 2) + 0.02, gain: -6 }, { type: "thud", at: W("d3", 4) + 0.3, gain: -6 },
      { type: "thud", at: W("d4", 7) + 0.28, gain: -8 }, { type: "water", at: W("d6", 2) - 0.05, gain: -6 }, { type: "heart", at: W("d6", 5), gain: -8 }],
    punches: [{ t: W("d2", 4), z: 1.08 }, { t: W("d3", 2), z: 1.1 }, { t: W("d6", 3), z: 1.08 }], shakes: [{ t: W("d2", 4), a: 12 }, { t: W("d2", 9), a: 8 }], extra: (t) => { N.tick(t); X.tick(t); } });
})();
