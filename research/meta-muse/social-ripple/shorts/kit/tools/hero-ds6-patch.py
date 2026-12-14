#!/usr/bin/env python3
"""Demon Slayer set 6 for the hero rig: Gyomei Himejima (Hashira and his younger temple self), Sayo, Tengen Uzui (hair down, as in
the fight with Gyutaro), Shinjuro and Ruka Rengoku, Kyojuro as a boy.
Adds: a string of large prayer beads round the neck (`beads`), bare upper arms (`sleeveless`), and a broad cleaver in the katana
slot (`katana.cleaver`).
Usage: hero-ds6-patch.py hero.js"""
import io, sys
p = sys.argv[1]; s = io.open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    assert s.count(a) >= 1, "anchor missing: " + a[:70]
    s = s.replace(a, b, n)

# 1. the cleaver: a broad amber blade with a notch near the tip
rep('} else if (kt.gun) {',
    '} else if (kt.cleaver) { path(bd, "M-7,14 L15,14 Q30,110 25,205 L16,236 L5,214 L-6,222 Q-13,120 -7,14 Z", kt.blade, 3.6); el("path", { d: "M-4,22 Q-9,120 -3,212", fill: "none", stroke: kt.edge, "stroke-width": 4 }, bd); el("circle", { cx: 8, cy: 44, r: 5, fill: kt.guard, stroke: INK, "stroke-width": 2 }, bd); } else if (kt.gun) {')

# 2. prayer beads round the neck, drawn over the uniform and the haori
lines = s.split("\n"); i = next(k for k, l in enumerate(lines) if l.startswith("      const haoP = hao ?"))
lines.insert(i + 1, '      if (c.beads) { const n = 11; for (let i = 0; i < n; i++) { const u = i / (n - 1), x = (-sw + 34) * (1 - u) + (sw - 34) * u, y = -190 + 4 * 92 * u * (1 - u); el("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: c.beads.r || 10, fill: c.beads.col, stroke: INK, "stroke-width": 2.6 }, tG); el("circle", { cx: (x - 3).toFixed(1), cy: (y - 3).toFixed(1), r: 2.6, fill: "#FFFFFF", opacity: 0.5 }, tG); } }')
s = "\n".join(lines)

# 3. bare upper arms
rep('wide ? 40 : 25 * bkk, armF || c.jacket || c.shirt, wide ? SHADE : (c.jacketSh || c.shirtSh));',
    'wide ? 40 : 25 * bkk, armF || (c.sleeveless ? c.skin : (c.jacket || c.shirt)), wide ? SHADE : (c.sleeveless ? c.skinSh : (c.jacketSh || c.shirtSh)));')
rep('const elb = el("circle", { r: wide ? 19 : 13 * bkk, fill: armF || c.jacket || c.shirt }, fa);',
    'const elb = el("circle", { r: wide ? 19 : 13 * bkk, fill: armF || (c.sleeveless ? c.skin : (c.jacket || c.shirt)) }, fa);')

# 4. designs
rep('    // Overwatch omnics.',
    '''    // Demon Slayer set 6.
    const SPIKY = { hairBack: [[-0.6, -0.4, 0.04], [-0.86, -0.7, 0.1], [-1.1, -1.0, -0.1], [-0.8, -1.16, 0.12], [-0.84, -1.56, -0.1], [-0.44, -1.42, 0.12], [-0.3, -1.84, -0.1], [-0.02, -1.5, 0.12], [0.24, -1.88, -0.1], [0.44, -1.44, 0.12], [0.84, -1.58, -0.1], [0.8, -1.16, 0.12], [1.1, -1.0, -0.1], [0.86, -0.7, 0.1], [0.6, -0.4]],
      rootV: -0.92, cap: [[-0.98, -0.5], [-1.04, -0.86], [-0.82, -1.16], [-0.4, -1.32], [0.08, -1.36], [0.54, -1.28], [0.88, -1.1], [1.04, -0.84], [0.98, -0.5]],
      strands: [[0, 0, -0.96, -0.5, -0.06], [0, 0, -0.6, -0.84, -0.08], [0, 0, -0.26, -0.7, -0.04], [0, 0, 0.1, -0.88, 0.04], [0, 0, 0.5, -0.74, 0.08], [0, 0, 0.96, -0.5, 0.06]], dip: 0.08, hiArcs: [] };
    const GYO = Object.assign({ skin: "#EFD2B8", skinSh: "#D2A988", hair: "#1A181C", hairSh: "#0C0B0E", backCol: "#1A181C", hairHi: "#4A4650", hiW: 4, hiOp: 0.5,
      eye: { w: 0.3, h: 0.2, peak: 0.5, slant: -3, iris: ["#F6F6FA", "#D9D9E2", "#FFFFFF"], irisR: 0.5, cover: 0.12, lash: 0.3, lower: 0.7, pupil: "#F1F1F6" },
      brow: { thick: 0.1, ang: -7, y: -0.27, len: 0.34, arch: 0.03, col: "#1A181C" }, face: { jaw: 0.84, jawV: 0.62, chin: 1.0, chinW: 0.22 }, ears: true }, SPIKY);
    D.gyomei = Object.assign({}, CORPS, GYO, { h: 1.26, sw: 76, hw: 46, bulk: 1.28, jacket: "#3A3630", jacketSh: "#1F1C18", shirt: "#3A3630", shirtSh: "#1F1C18", pants: "#3A3630", pantsSh: "#1F1C18", collar: "#3A3630", belt: "#F2F0EA", wraps: "#F1EEE6", wrapLine: "#B9B4A6", zori: { sole: "#C9A36B", strap: "#7A3A2A", tabi: "#F4F1EA" },
      fmarks: { col: "#A8705C", w: 9, lines: [[[-0.92, -0.46], [-0.4, -0.52], [0.0, -0.46], [0.4, -0.52], [0.92, -0.46]]] }, beads: { col: "#B5342A", r: 11 },
      haori: { fill: "#6C7A44", arm: "#6C7A44", slv: "#6C7A44", len: 104, band: "#EDE8D6" } });
    D.gyomeiYoung = Object.assign({}, GYO, { h: 1.1, sw: 60, hw: 36, bulk: 0.9, outfit: "kimono", top: "#D9D4C6", topSh: "rgba(60,50,40,0.22)", inner: "#F4F1EA", obi: "#5A5246", robe: 150, skirt: "#D9D4C6", sleeve: "#D9D4C6", shirt: "#D9D4C6", shirtSh: "#B4AE9E", pants: "#D9D4C6", pantsSh: "#B4AE9E", barefoot: true, bareShin: true,
      face: { jaw: 0.76, jawV: 0.6, chin: 0.98, chinW: 0.16 } });
    D.sayo = Object.assign({}, D.ume, { h: 0.46, top: "#C9684E", topSh: "rgba(90,30,20,0.25)", skirt: "#C9684E", sleeve: "#C9684E", shirt: "#C9684E", shirtSh: "#9E4A34", pants: "#C9684E", pantsSh: "#9E4A34", obi: "#E9D9A8", robe: 150,
      hair: "#2A1E1C", hairSh: "#150E0D", backCol: "#2A1E1C", hairHi: "#5A4640", longHair: null,
      hairBack: [[-1.08, 0.5], [-1.2, 0.0], [-1.12, -0.62], [-0.84, -1.12], [-0.3, -1.29], [0.3, -1.29], [0.84, -1.12], [1.12, -0.62], [1.2, 0.0], [1.08, 0.5], [0.74, 0.3], [-0.74, 0.3]],
      eye: { w: 0.36, h: 0.33, peak: 0.5, slant: 0, iris: ["#8A6A52", "#4A3222", "#C9A88C"], irisR: 0.6, cover: 0.02, lash: 0.6, lower: 0.6 }, brow: { thick: 0.035, ang: -3, y: -0.31, len: 0.26, arch: 0.04, col: "#2A1E1C" } });
    D.uzui = Object.assign({}, CORPS, { h: 1.16, sw: 72, hw: 42, bulk: 1.2, sleeveless: true, shortSleeve: true, jacket: "#2E2A3A", jacketSh: "#171420", shirt: "#2E2A3A", shirtSh: "#171420", pants: "#2E2A3A", pantsSh: "#171420", collar: "#2E2A3A", belt: "#F2F0EA", wraps: "#B9342E", wrapLine: "#7A1E1A", zori: { sole: "#C9A36B", strap: "#35304A", tabi: "#2A2630" },
      limbBands: "#E8B93A", skin: "#F6DCC8", skinSh: "#DDB69C", hair: "#F1EFF2", hairSh: "#C2BDC8", backCol: "#DDD8E2", hairHi: "#FFFFFF", hiW: 5, hiOp: 0.8,
      eye: { w: 0.31, h: 0.25, peak: 0.5, slant: 6, iris: ["#D6457A", "#8E1E4A", "#F7B4CC"], irisR: 0.5, cover: 0.06, lash: 0.5, lower: 0.7, pupil: "#6E1236" },
      brow: { thick: 0.07, ang: 12, y: -0.26, len: 0.34, arch: 0.0, col: "#B9B4C0" }, face: { jaw: 0.78, jawV: 0.6, chin: 0.98, chinW: 0.17 }, ears: true,
      fmarks: { col: "#C8322E", w: 5, sym: false, lines: [[[-0.74, -0.12], [-0.6, 0.02]], [[-0.84, 0.0], [-0.66, 0.16]], [[-0.8, 0.2], [-0.62, 0.3]]] },
      hairBack: [[-0.84, 1.0, 0.1], [-1.14, 1.3, -0.12], [-1.14, 0.7, 0.12], [-1.4, 0.56, -0.12], [-1.2, 0.0, 0.12], [-1.3, -0.6, -0.08], [-1.06, -0.96, 0.1], [-0.7, -1.26, 0.1], [-0.2, -1.38, 0.06], [0.3, -1.36, 0.06], [0.76, -1.22, 0.1], [1.08, -0.92, 0.1], [1.3, -0.6, -0.08], [1.2, 0.0, 0.12], [1.4, 0.56, -0.12], [1.14, 0.7, 0.12], [1.14, 1.3, -0.12], [0.84, 1.0]],
      rootV: -0.86, cap: [[-1.06, -0.3], [-1.1, -0.74], [-0.86, -1.12], [-0.42, -1.32], [0.08, -1.36], [0.56, -1.28], [0.92, -1.06], [1.12, -0.74], [1.06, -0.3]],
      strands: [[0, 0, -1.04, 0.7, -0.06], [0, 0, -0.8, 0.2, -0.16], [0, 0, -0.5, -0.24, -0.14], [0, 0, -0.2, 0.06, -0.06], [0, 0, 0.1, -0.3, 0.04], [0, 0, 0.42, 0.04, 0.1], [0, 0, 0.76, -0.2, 0.16], [0, 0, 1.04, 0.7, 0.06]], dip: 0.26, hiArcs: [[-0.6, -0.96, 0.56, -0.96]],
      katana: { cleaver: true, blade: "#E9A23A", edge: "#FFE2A0", guard: "#C8322E", grip: "#F1EEE6", wrap: "#2A2630", noSaya: true } });
    const KIM = (a, sh, obi) => ({ outfit: "kimono", top: a, topSh: "rgba(20,16,20,0.25)", inner: "#F4F1EA", obi, robe: 150, skirt: a, sleeve: a, shirt: a, shirtSh: sh, pants: a, pantsSh: sh, haori: null, katana: null, baggy: false, barefoot: true, bareShin: true });
    D.shinjuro = Object.assign({}, D.rengoku, KIM("#4A4E5E", "#2C2F3A", "#23252E"), { h: 1.06, brow: { thick: 0.12, ang: 16, y: -0.27, len: 0.36, arch: -0.02, col: "#1B1418" },
      eye: { w: 0.3, h: 0.22, peak: 0.5, slant: 6, iris: ["#F6C232", "#D63C22", "#FFF4B0"], irisR: 0.46, cover: 0.24, lash: 0.3, lower: 0.7, pupil: "#D63C22", bags: true } });
    D.kyojuroKid = Object.assign({}, D.rengoku, KIM("#F4F1EA", "#CFCABC", "#D8532A"), { h: 0.6, sw: 44, hw: 30, skirt: "#D8532A", pants: "#D8532A", pantsSh: "#A63A1C",
      eye: { w: 0.34, h: 0.34, peak: 0.5, slant: 1, iris: ["#F6C232", "#D63C22", "#FFF4B0"], irisR: 0.56, cover: 0.0, lash: 0.3, lower: 0.6, pupil: "#D63C22" }, brow: { thick: 0.1, ang: 8, y: -0.31, len: 0.32, arch: 0.03, col: "#1B1418" } });
    D.ruka = Object.assign({}, D.ume, { h: 0.9, sw: 46, hw: 31, top: "#F2D6C8", topSh: "rgba(150,80,60,0.2)", skirt: "#F2D6C8", sleeve: "#F2D6C8", shirt: "#F2D6C8", shirtSh: "#D6B09E", pants: "#F2D6C8", pantsSh: "#D6B09E", obi: "#C8502E", inner: "#FFFDF6", robe: 176,
      skin: "#FAE8DC", skinSh: "#EAC6B2", hair: "#1C161A", hairSh: "#0D0A0C", backCol: "#1C161A", hairHi: "#54464E", hiW: 5, hiOp: 0.6, longHair: { len: 150, w: 66, stops: [[0, "#1C161A"], [1, "#1C161A"]] },
      eye: { w: 0.33, h: 0.25, peak: 0.5, slant: 3, iris: ["#D8402E", "#8A1E14", "#F7B6A6"], irisR: 0.56, cover: 0.1, lash: 0.8, lower: 0.6, pupil: "#6E140C" },
      brow: { thick: 0.04, ang: 4, y: -0.3, len: 0.3, arch: 0.04, col: "#1C161A" }, face: { jaw: 0.7, jawV: 0.6, chin: 0.95, chinW: 0.12 } });
    // Overwatch omnics.''')
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
