#!/usr/bin/env python3
"""Demon Slayer set 5 for the hero rig: Genya Shinazugawa, Gyutaro (demon and human), Ume (his sister as a child).
Adds: a double-barrelled gun in the katana slot (`katana.gun`), ribs and dark body marks on a bare torso (`ribs`, `bodyMarks`),
bands on the neck, upper arms and wrists (`limbBands`), and two cloth patterns: "stripe" (vertical) and "petal" (small flowers).
Usage: hero-ds5-patch.py hero.js"""
import io, sys
p = sys.argv[1]; s = io.open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    assert s.count(a) >= 1, "anchor missing: " + a[:70]
    s = s.replace(a, b, n)

# 1. the gun: two barrels along the blade line, a wooden stock behind the hand
rep('} else if (kt.thin) { path(bd, "M-2.6,16 L2.6,16 L2.2,186 L5,196 L0,226 L-5,196 L-2.2,186 Z", kt.blade, 2.6); }',
    '} else if (kt.gun) { path(bl, "M-11,-38 L11,-38 L17,-110 Q0,-124 -17,-110 Z", kt.grip, 3.6); path(bd, "M-15,6 L15,6 L13,196 L-13,196 Z", kt.blade, 3.6); el("path", { d: "M0,8 V196", stroke: INK, "stroke-width": 3 }, bd); el("path", { d: "M-8,16 V188 M8,16 V188", stroke: kt.edge, "stroke-width": 3, opacity: 0.85 }, bd); path(bd, "M-17,4 L17,4 L17,40 L-17,40 Z", kt.guard, 3.4); el("path", { d: "M-13,196 a6.5,4 0 1,0 13,0 a6.5,4 0 1,0 13,0", fill: "#0D0D10", stroke: INK, "stroke-width": 2 }, bd); }\n'
    '            else if (kt.thin) { path(bd, "M-2.6,16 L2.6,16 L2.2,186 L5,196 L0,226 L-5,196 L-2.2,186 Z", kt.blade, 2.6); }')

# 2. bare torso: ribs showing, and dark marks on the skin
rep('        if (c.bands) el("path", { d: `M${-sw + 20},-136 Q0,-118 ${sw - 20},-136',
    '        if (c.ribs) el("path", { d: [-1, 1].map((d) => [0, 1, 2, 3].map((k2) => `M${d * 7},${-106 + k2 * 15} Q${d * (hw * 0.6)},${-112 + k2 * 15} ${d * (hw + 6 - k2 * 2)},${-98 + k2 * 15}`).join(" ")).join(" "), fill: "none", stroke: c.ribs, "stroke-width": 3, "stroke-linecap": "round" }, tG);\n'
    '        if (c.bodyMarks) el("path", { d: `M${-sw + 16},-168 q14,-8 24,4 q6,14 -8,20 q-16,2 -16,-24 Z M${sw - 40},-150 q16,-6 22,8 q2,16 -14,18 q-14,-4 -8,-26 Z M-12,-74 q14,-8 22,2 q4,12 -10,16 q-14,0 -12,-18 Z M${hw - 6},-112 q10,-2 10,10 q-6,10 -14,2 Z`, fill: c.bodyMarks, opacity: 0.9 }, tG);\n'
    '        if (c.bands) el("path", { d: `M${-sw + 20},-136 Q0,-118 ${sw - 20},-136')

# 2b. bands on the neck, upper arms and wrists; two cloth patterns
rep('        if (c.bands) el("path", { d: `M${-sw + 20},-136 Q0,-118 ${sw - 20},-136',
    '        if (c.limbBands) path(tG, "M-17,-197 L17,-197 L18,-183 L-18,-183 Z", c.limbBands, 3);\n'
    '        if (c.bands) el("path", { d: `M${-sw + 20},-136 Q0,-118 ${sw - 20},-136')
rep('        fa.setAttribute("transform", "translate(0,104)"); const elb = el("circle", { r: wide ? 19 : 13 * bkk, fill: armF || c.jacket || c.shirt }, fa);',
    '        if (c.limbBands) path(ua, `M${-15 * bkk},30 L${15 * bkk},27 L${14.5 * bkk},45 L${-14.5 * bkk},48 Z`, c.limbBands, 3);\n'
    '        fa.setAttribute("transform", "translate(0,104)"); const elb = el("circle", { r: wide ? 19 : 13 * bkk, fill: armF || c.jacket || c.shirt }, fa);')
rep('seg(fa, 96, 25 * bkk, 20 * bkk, c.shortSleeve ? c.skin : (c.jacket || c.shirt), c.shortSleeve ? c.skinSh : (c.jacketSh || c.shirtSh));',
    'seg(fa, 96, 25 * bkk, 20 * bkk, c.shortSleeve ? c.skin : (c.jacket || c.shirt), c.shortSleeve ? c.skinSh : (c.jacketSh || c.shirtSh)); if (c.limbBands) path(fa, `M${-11 * bkk},70 L${11 * bkk},68 L${10.4 * bkk},86 L${-10.4 * bkk},88 Z`, c.limbBands, 3);')
rep('      if (spec.pat === "check") {',
    '      if (spec.pat === "stripe") { dim(2 * s, 2 * s); el("rect", { width: s, height: 2 * s, fill: spec.b }, p); }\n'
    '      else if (spec.pat === "petal") { dim(2 * s, 2 * s); [[0.5, 0.5], [1.5, 1.5]].forEach(([u, v]) => { el("circle", { cx: u * s, cy: v * s, r: s * 0.3, fill: spec.b }, p); el("circle", { cx: u * s, cy: v * s, r: s * 0.1, fill: spec.c || spec.a }, p); }); }\n'
    '      else if (spec.pat === "check") {')

# 3. designs
rep('    // Overwatch omnics.',
    '''    // Demon Slayer set 5.
    D.genya = Object.assign({}, CORPS, { h: 1.1, sw: 64, hw: 39, jacket: "#34382E", jacketSh: "#1B1E17", shirt: "#34382E", shirtSh: "#1B1E17", pants: "#34382E", pantsSh: "#1B1E17", collar: "#34382E", belt: "#F2F0EA", wraps: "#F1EEE6", wrapLine: "#B9B4A6", zori: { sole: "#C9A36B", strap: "#35304A", tabi: "#F4F1EA" },
      skin: "#F4D9C4", skinSh: "#DDB49A", hair: "#17151B", hairSh: "#0B0A0E", backCol: "#17151B", hairHi: "#4A4656", hiW: 4, hiOp: 0.6, shaved: "#6A6470",
      undercut: [[-0.6, -1.14], [-0.9, -0.96], [-1.03, -0.62], [-1.02, -0.3], [-0.9, -0.12], [-0.8, -0.44], [-0.66, -0.7]],
      eye: { w: 0.3, h: 0.25, peak: 0.5, slant: 8, iris: ["#5A4A78", "#2A2038", "#B4A6D0"], irisR: 0.3, cover: 0.0, lash: 0.4, lower: 0.75 },
      brow: { thick: 0.07, ang: 17, y: -0.23, len: 0.3, arch: -0.02, col: "#17151B" }, face: { jaw: 0.8, jawV: 0.6, chin: 0.98, chinW: 0.18 }, ears: true,
      fmarks: { col: "#C9877A", w: 6, sym: false, lines: [[[-0.98, 0.02], [-0.72, 0.16], [-0.46, 0.06], [-0.2, 0.14], [0.02, 0.02], [0.2, -0.06]]] },
      hairBack: [[-0.56, -0.5, 0.04], [-0.66, -0.96, 0.1], [-0.76, -1.5, -0.1], [-0.44, -1.42, 0.12], [-0.34, -1.86, -0.1], [-0.04, -1.56, 0.12], [0.22, -1.92, -0.1], [0.42, -1.5, 0.12], [0.76, -1.62, -0.1], [0.66, -1.0, 0.1], [0.56, -0.5]],
      rootV: -0.92, cap: [[-0.56, -0.56], [-0.62, -0.92], [-0.46, -1.22], [-0.2, -1.34], [0.06, -1.36], [0.32, -1.3], [0.5, -1.16], [0.62, -0.92], [0.56, -0.56]],
      strands: [[0, 0, -0.54, -0.6, -0.06], [0, 0, -0.3, -0.78, -0.08], [0, 0, -0.04, -0.66, 0.0], [0, 0, 0.26, -0.8, 0.08], [0, 0, 0.54, -0.6, 0.06]], dip: 0.1, hiArcs: [],
      haori: { fill: "#4F3A6E", slim: true, len: 96, band: "#33244A" },
      katana: { gun: true, blade: "#5C6068", edge: "#B9BEC6", guard: "#2A2A30", grip: "#6E4A2E", wrap: "#4A2E1A", noSaya: true } });
    const GYU = { h: 1.06, sw: 58, hw: 23, bulk: 0.92, skin: "#D9D8C6", skinSh: "#A9A893", hair: "#1B1F1C", hairSh: "#0D100E", backCol: "#1B1F1C", backGrad: [[0, "#1B1F1C"], [0.62, "#1B1F1C"], [0.86, "#5E9A34"], [1, "#8FD452"]], hairHi: "#3E4A40", hiW: 4, hiOp: 0.5,
      eye: { w: 0.31, h: 0.2, peak: 0.42, slant: -9, iris: ["#DDE8E0", "#9FB2A6", "#FFFFFF"], irisR: 0.36, cover: 0.3, lash: 0.3, lower: 0.8, bags: true, pupil: "#3A4A40" },
      brow: { thick: 0.045, ang: -10, y: -0.2, len: 0.3, arch: 0.0, col: "#1B1F1C" }, face: { jaw: 0.66, jawV: 0.62, chin: 1.02, chinW: 0.1 }, ears: true,
      dots: { col: "#2A2D28", sym: false, at: [[-0.62, 0.12, 0.13], [-0.36, 0.16, 0.11], [-0.1, 0.14, 0.1], [0.14, 0.15, 0.1], [0.4, 0.16, 0.11], [0.64, 0.12, 0.13], [-0.5, -0.6, 0.07], [0.3, -0.66, 0.06], [-0.34, 0.6, 0.06], [0.46, 0.5, 0.06], [0.06, 0.8, 0.05]] },
      hairBack: [[-0.9, 0.86, 0.1], [-1.2, 1.16, -0.14], [-1.12, 0.52, 0.12], [-1.4, 0.36, -0.14], [-1.14, -0.1, 0.12], [-1.36, -0.5, -0.14], [-1.1, -0.66, 0.14], [-1.22, -1.08, -0.12], [-0.86, -1.1, 0.14], [-0.7, -1.44, -0.12], [-0.34, -1.3, 0.14], [0.02, -1.5, -0.12], [0.34, -1.3, 0.14], [0.74, -1.42, -0.12], [0.88, -1.08, 0.14], [1.22, -1.06, -0.12], [1.1, -0.66, 0.14], [1.36, -0.5, -0.14], [1.14, -0.1, 0.12], [1.4, 0.36, -0.14], [1.12, 0.52, 0.12], [1.2, 1.16, -0.14], [0.9, 0.86]],
      rootV: -0.86, cap: [[-1.06, -0.3], [-1.1, -0.74], [-0.86, -1.12], [-0.42, -1.32], [0.08, -1.36], [0.56, -1.28], [0.92, -1.06], [1.12, -0.74], [1.06, -0.3]],
      strands: [[0, 0, -1.06, 0.56, -0.08], [0, 0, -0.82, 0.1, -0.2], [0, 0, -0.56, -0.2, -0.16], [0, 0, -0.28, 0.3, -0.1], [0, 0, 0.0, -0.14, 0.02], [0, 0, 0.26, 0.38, 0.12], [0, 0, 0.56, -0.16, 0.18], [0, 0, 0.82, 0.14, 0.2], [0, 0, 1.06, 0.56, 0.08]], dip: 0.3, hiArcs: [] };
    D.gyutaro = Object.assign({}, GYU, { outfit: "bare", shirt: "#D9D8C6", shirtSh: "#A9A893", shortSleeve: true, pants: "#2B3350", pantsSh: "#161B30", sash: "#7A5A3E", rope: true, baggy: true, barefoot: true, limbBands: "#D9582E",
      ribs: "#8E8D78", bodyMarks: "#2A2D28", eye: Object.assign({}, GYU.eye, { sclera: "#F2B23A" }) });
    D.gyutaroHuman = Object.assign({}, GYU, { outfit: "kimono", top: { pat: "stripe", a: "#6E7A86", b: "#3E4854", size: 9 }, topSh: "rgba(20,24,30,0.3)", inner: "#D9D8C6", obi: "#2E2A30", robe: 120, skirt: { pat: "stripe", a: "#6E7A86", b: "#3E4854", size: 9 }, sleeve: { pat: "stripe", a: "#6E7A86", b: "#3E4854", size: 9 }, shirt: "#6E7A86", shirtSh: "#3E4854", pants: "#6E7A86", pantsSh: "#3E4854", barefoot: true, bareShin: true, bulk: 0.8, sw: 52, hw: 26,
      skin: "#EADFCB", skinSh: "#C4B69C", backGrad: null, backCol: "#1B1F1C",
      eye: Object.assign({}, GYU.eye, { iris: ["#7FB4E0", "#2E6A9E", "#E2F2FF"], irisR: 0.46, pupil: "#1E4A78" }) });
    D.ume = { h: 0.7, sw: 42, hw: 29, fem: true, outfit: "kimono", top: { pat: "petal", a: "#F8D2DA", b: "#EE9DB2", c: "#FFF3D6", size: 11 }, topSh: "rgba(160,70,100,0.22)", inner: "#F6F1EA", obi: "#34305C", robe: 176, skirt: { pat: "petal", a: "#F8D2DA", b: "#EE9DB2", c: "#FFF3D6", size: 11 }, sleeve: { pat: "petal", a: "#F8D2DA", b: "#EE9DB2", c: "#FFF3D6", size: 11 }, shirt: "#F2B8C6", shirtSh: "#D68EA2", pants: "#F2B8C6", pantsSh: "#D68EA2", barefoot: true, bareShin: true,
      skin: "#FBE9DE", skinSh: "#EBC6B4", hair: "#F1EEF2", hairSh: "#BDB6C4", backCol: "#DAD4DE", hairHi: "#FFFFFF", hiW: 5, hiOp: 0.8,
      longHair: { len: 170, w: 74, stops: [[0, "#F1EEF2"], [1, "#DAD4DE"]] },
      eye: { w: 0.35, h: 0.31, peak: 0.5, slant: 2, iris: ["#7FC4F0", "#2E78B4", "#E2F4FF"], irisR: 0.6, cover: 0.04, lash: 0.8, lower: 0.6, pupil: "#1E5A8E" },
      brow: { thick: 0.035, ang: -2, y: -0.31, len: 0.28, arch: 0.04, col: "#B9B2C0" }, face: { jaw: 0.7, jawV: 0.6, chin: 0.93, chinW: 0.12 }, ears: false,
      hairBack: [[-1.08, 0.96], [-1.2, 0.0], [-1.12, -0.62], [-0.84, -1.12], [-0.3, -1.29], [0.3, -1.29], [0.84, -1.12], [1.12, -0.62], [1.2, 0.0], [1.08, 0.96], [0.74, 0.74], [-0.74, 0.74]],
      rootV: -0.8, cap: [[-1.1, -0.2], [-1.1, -0.68], [-0.84, -1.1], [-0.36, -1.3], [0.14, -1.32], [0.58, -1.24], [0.94, -1.02], [1.12, -0.66], [1.1, -0.2]],
      strands: [[0, 0, -1.05, 0.8, -0.03], [0, 0, -0.84, 0.0, -0.14], [0, 0, -0.58, -0.3, -0.12], [0, 0, -0.3, -0.16, -0.06], [0, 0, 0.0, -0.36, 0.0], [0, 0, 0.3, -0.16, 0.06], [0, 0, 0.58, -0.3, 0.12], [0, 0, 0.84, 0.0, 0.14], [0, 0, 1.05, 0.8, 0.03]], dip: 0.18,
      hiArcs: [[-0.62, -0.94, 0.58, -0.94]] };
    // Overwatch omnics.''')
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
