#!/usr/bin/env python3
"""Demon Slayer set 2 for the hero rig: Shinobu, Rengoku, Akaza.
Adds: gradient cloth ({stops}), a flame-hem cloth pattern, separate haori arm / hanging-sleeve cloth, arm bands,
chest marks and an open vest on the bare outfit, ankle beads, a thin blade. Usage: hero-ds2-patch.py hero.js"""
import io, sys
p = sys.argv[1]; s = io.open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    assert s.count(a) >= 1, "anchor missing: " + a[:70]
    s = s.replace(a, b, n)

# 1. cloth: vertical gradients and the flame hem
rep('const cloth = (spec) => { if (!spec || typeof spec === "string") return spec; const id =',
    'const cloth = (spec) => { if (!spec || typeof spec === "string") return spec; if (spec.stops) return grad("hg" + JSON.stringify(spec).replace(/[^a-zA-Z0-9]/g, ""), spec.stops); const id =')
rep('else if (spec.pat === "asanoha") {',
    'else if (spec.pat === "flame") { const w = 4 * s, y = spec.at || 100; dim(w, 1400); // tongues of flame rising from a hem that sits at y = spec.at in the cloth\'s own space\n'
    '        const tong = (dy, k) => `M0,${y + 80} L0,${y - 8 * k + dy} Q${0.25 * s},${y - 20 * k + dy} ${0.5 * s},${y - 56 * k + dy} Q${0.75 * s},${y - 18 * k + dy} ${s},${y - 6 * k + dy} Q${1.3 * s},${y - 22 * k + dy} ${1.5 * s},${y - 40 * k + dy} Q${1.8 * s},${y - 14 * k + dy} ${2 * s},${y - 8 * k + dy} Q${2.3 * s},${y - 26 * k + dy} ${2.5 * s},${y - 62 * k + dy} Q${2.8 * s},${y - 18 * k + dy} ${3 * s},${y - 4 * k + dy} Q${3.3 * s},${y - 20 * k + dy} ${3.5 * s},${y - 36 * k + dy} Q${3.8 * s},${y - 12 * k + dy} ${4 * s},${y - 8 * k + dy} L${4 * s},${y + 80} Z`;\n'
    '        el("path", { d: tong(0, 1), fill: spec.c || spec.b }, p); el("path", { d: tong(16, 0.7), fill: spec.b }, p); }\n'
    '      else if (spec.pat === "asanoha") {')

# 2. haori: its own cloth for the upper arm (arm) and for the hanging sleeve (slv)
rep('const uaP = seg(ua, 104, wide ? 40 : 31 * bkk, wide ? 40 : 25 * bkk, wide || c.jacket || c.shirt,',
    'const armF = wide && c.haori && c.haori.arm ? cloth(c.haori.arm) : wide, slvF = wide && c.haori && c.haori.slv ? cloth(c.haori.slv) : wide;\n'
    '        const uaP = seg(ua, 104, wide ? 40 : 31 * bkk, wide ? 40 : 25 * bkk, armF || c.jacket || c.shirt,')
rep('const elb = el("circle", { r: wide ? 19 : 13 * bkk, fill: wide || c.jacket || c.shirt }, fa);',
    'const elb = el("circle", { r: wide ? 19 : 13 * bkk, fill: armF || c.jacket || c.shirt }, fa);')
rep('const slv = wide ? path(fa, "", wide, 4.2) : null,', 'const slv = wide ? path(fa, "", slvF, 4.2) : null,')
# arm bands (tattoo lines) on bare arms
rep('if (c.rolled) path(fa, "M-14,20 L14,20 L13,34 L-13,34 Z", c.jacketSh, 3.5);',
    'if (c.rolled) path(fa, "M-14,20 L14,20 L13,34 L-13,34 Z", c.jacketSh, 3.5);\n'
    '        if (c.bands) { el("path", { d: "M-14,34 L14,30 M-13,58 L13,54 M-12,82 L12,78", stroke: c.bands, "stroke-width": 7, "stroke-linecap": "butt", fill: "none" }, ua); el("path", { d: "M-11,22 L11,18 M-10,44 L10,40 M-9,66 L9,62", stroke: c.bands, "stroke-width": 6.5, fill: "none" }, fa); }')
# hands can be tinted (dark fingertips)
# 3. bare outfit: chest marks and an open vest
rep('if (c.drums) drum(tG, 0, -72, 23, 23, 0); }',
    'if (c.drums) drum(tG, 0, -72, 23, 23, 0);\n'
    '        if (c.bands) el("path", { d: `M${-sw + 20},-136 Q0,-118 ${sw - 20},-136 M${-hw - 2},-96 Q0,-84 ${hw + 2},-96 M${-hw - 4},-66 Q0,-56 ${hw + 4},-66 M-9,-176 L-9,-150 M9,-176 L9,-150`, fill: "none", stroke: c.bands, "stroke-width": 6.5, "stroke-linecap": "round" }, tG);\n'
    '        if (c.openVest) [-1, 1].forEach((d) => { path(tG, `M${d * (sw - 4)},-178 L${d * 26},-184 L${d * 34},-112 L${d * (hw + 8)},-74 Q${d * (sw + 2)},-120 ${d * (sw - 4)},-178 Z`, c.openVest, 4); }); }')
# 4. ankle beads
rep('const foot = G(sh, { transform: "translate(0,140)" });',
    'if (c.anklets) [-11, 0, 11].forEach((bx2) => el("circle", { cx: bx2, cy: 128, r: 8.5, fill: c.anklets, stroke: INK, "stroke-width": 3 }, sh));\n'
    '        const foot = G(sh, { transform: "translate(0,140)" });')
# 5. a thin, needle-like blade
rep('} else { path(bd, "M-6.5,16 L6.5,16 Q12,120 6.5,208 L1,224 Q-9,120 -6.5,16 Z", kt.blade, 3.2);',
    '} else if (kt.thin) { path(bd, "M-2.6,16 L2.6,16 L2.2,186 L5,196 L0,226 L-5,196 L-2.2,186 Z", kt.blade, 2.6); } else { path(bd, "M-6.5,16 L6.5,16 Q12,120 6.5,208 L1,224 Q-9,120 -6.5,16 Z", kt.blade, 3.2);')

# 6. designs
rep('    // Overwatch omnics.',
'''    // Demon Slayer set 2: the Insect Hashira, the Flame Hashira, Upper Rank Three.
    D.shinobu = Object.assign({}, CORPS, { h: 0.88, sw: 48, hw: 33, fem: true, jacket: "#33293F", jacketSh: "#1B1424", shirt: "#33293F", shirtSh: "#1B1424", pants: "#33293F", pantsSh: "#1B1424", collar: "#33293F", belt: "#F2F0EA", wraps: "#F3EEF6", wrapLine: "#B9A6D0", zori: { sole: "#C9A36B", strap: "#8E5CC0", tabi: "#F4F1EA" },
      skin: "#F8E3D4", skinSh: "#E6BFA8", hair: "#1D1826", hairSh: "#0E0A14", backCol: "#1D1826", backGrad: [[0, "#1D1826"], [0.62, "#1D1826"], [1, "#9A66CC"]], hairHi: "#5A4A78", hiW: 5, hiOp: 0.7,
      eye: { w: 0.32, h: 0.27, peak: 0.5, slant: 2, iris: ["#B58AE2", "#6C3FA8", "#EBDCFB"], irisR: 0.6, cover: 0.08, lash: 0.85, lower: 0.6, pupil: "#9A6CD0" },
      brow: { thick: 0.04, ang: -2, y: -0.3, len: 0.3, arch: 0.05, col: "#241C2E" }, face: { jaw: 0.7, jawV: 0.6, chin: 0.94, chinW: 0.12 }, ears: false,
      ribbon: "#8FD9CF", ribbonAt: [-0.5, -1.2],
      hairBack: [[-1.02, 0.62, 0.08], [-1.16, 0.0], [-1.1, -0.62], [-0.9, -1.06], [-0.74, -1.42, 0.2], [-0.2, -1.5, 0.16], [0.1, -1.3], [0.5, -1.26], [0.9, -1.06], [1.1, -0.62], [1.16, 0.0], [1.02, 0.62, 0.08], [0.76, 0.3], [-0.76, 0.3]],
      rootV: -0.8, cap: [[-1.08, -0.2], [-1.1, -0.68], [-0.84, -1.1], [-0.36, -1.3], [0.14, -1.32], [0.58, -1.24], [0.94, -1.02], [1.12, -0.66], [1.08, -0.2]],
      strands: [[0, 0, -1.04, 0.6, -0.03], [0, 0, -0.84, 0.1, -0.16], [0, 0, -0.56, -0.36, -0.18], [0, 0, -0.14, -0.72, -0.12], [0, 0, 0.2, -0.7, 0.12], [0, 0, 0.56, -0.36, 0.18], [0, 0, 0.84, 0.1, 0.16], [0, 0, 1.04, 0.6, 0.03]], dip: 0.16,
      hiArcs: [[-0.6, -0.96, 0.56, -0.96]],
      haori: { fill: { stops: [[0, "#F7F5F1"], [0.5, "#F7F5F1"], [0.76, "#9BE0D4"], [1, "#F2A9C6"]] }, arm: "#F7F5F1", slv: { stops: [[0, "#F7F5F1"], [0.3, "#F7F5F1"], [0.68, "#9BE0D4"], [1, "#F2A9C6"]] }, len: 92, band: "#2A2433" },
      katana: { blade: "#C9CED6", edge: "#FFFFFF", guard: "#8FD9CF", saya: "#EDE7F2", grip: "#2A2433", thin: true } });
    D.rengoku = Object.assign({}, CORPS, { h: 1.04, sw: 62, hw: 39, jacket: "#3B2B2C", jacketSh: "#1E1416", shirt: "#3B2B2C", shirtSh: "#1E1416", pants: "#3B2B2C", pantsSh: "#1E1416", collar: "#3B2B2C", belt: "#F2F0EA", wraps: "#F1EEE6", wrapLine: "#B9B4A6", zori: { sole: "#C9A36B", strap: "#C8402A", tabi: "#F4F1EA" },
      skin: "#F7DEC6", skinSh: "#E3B798", hair: "#F5C636", hairSh: "#D99A1E", backCol: "#F5C636", backGrad: [[0, "#F5C636"], [0.5, "#F5C636"], [0.8, "#EE7A26"], [1, "#D2331F"]], hairHi: "#FFE98A", hiW: 5, hiOp: 0.8,
      eye: { w: 0.31, h: 0.31, peak: 0.5, slant: 3, iris: ["#F6C232", "#D63C22", "#FFF4B0"], irisR: 0.5, cover: 0.0, lash: 0.3, lower: 0.6, pupil: "#D63C22" },
      brow: { thick: 0.12, ang: 12, y: -0.3, len: 0.36, arch: 0.02, col: "#1B1418" }, face: { jaw: 0.76, jawV: 0.6, chin: 0.97, chinW: 0.16 }, ears: true,
      hairBack: [[-0.96, 0.5, 0.1], [-1.44, 0.86, -0.12], [-1.2, 0.2, 0.12], [-1.56, -0.14, -0.12], [-1.14, -0.5, 0.14], [-1.5, -0.98, -0.12], [-1.0, -1.06, 0.14], [-1.0, -1.6, -0.12], [-0.5, -1.36, 0.14], [-0.2, -1.84, -0.12], [0.1, -1.4, 0.14], [0.5, -1.78, -0.12], [0.62, -1.3, 0.14], [1.2, -1.5, -0.12], [1.04, -0.98, 0.14], [1.56, -0.86, -0.12], [1.14, -0.44, 0.14], [1.54, -0.1, -0.12], [1.2, 0.2, 0.12], [1.44, 0.86, -0.12], [0.96, 0.5]],
      rootV: -0.86, cap: [[-1.06, -0.3], [-1.1, -0.74], [-0.86, -1.14], [-0.42, -1.34], [0.08, -1.38], [0.56, -1.3], [0.92, -1.08], [1.12, -0.74], [1.06, -0.3]],
      strands: [[0, 0, -1.04, 0.52, -0.06], [0, 0, -0.84, -0.3, -0.2], [0, 0, -0.5, -0.8, -0.12], [0, 0, -0.12, -0.58, -0.06], [0, 0, 0.2, -0.82, 0.06], [0, 0, 0.54, -0.6, 0.12], [0, 0, 0.84, -0.3, 0.2], [0, 0, 1.04, 0.52, 0.06]], dip: 0.2, hiArcs: [],
      haori: { fill: { pat: "flame", a: "#F7F4EE", b: "#D8361F", c: "#F2B62E", size: 15, at: 104 }, arm: "#F7F4EE", slv: { stops: [[0, "#F7F4EE"], [0.56, "#F7F4EE"], [0.6, "#F2B62E"], [0.8, "#EC6A22"], [1, "#D8361F"]] }, len: 104 },
      katana: { blade: "#D8402A", edge: "#FFC9A8", guard: "#F0962E", saya: "#F4F1EA", grip: "#F4F1EA", wrap: "#C8402A" } });
    D.akaza = { h: 1.03, sw: 62, hw: 38, bulk: 1.12, outfit: "bare", skin: "#F3EDEF", skinSh: "#CFC3CD", shirt: "#F3EDEF", shirtSh: "#CFC3CD", shortSleeve: true, pants: "#F2EFF3", pantsSh: "#C7C0CC", sash: "#3E63B4", rope: true, baggy: true, barefoot: true,
      bands: "#2E55AE", openVest: "#6E2F58", anklets: "#EFA9C0",
      hair: "#F0739A", hairSh: "#C84E78", backCol: "#DC5E88", hairHi: "#FFB4CC", hiW: 4, hiOp: 0.6,
      fmarks: { col: "#2E55AE", w: 5, lines: [[[0.16, -0.62], [0.74, -0.52]], [[0.3, 0.3], [0.86, 0.2]], [[0.14, 0.62], [0.6, 0.52]]] },
      eye: { w: 0.29, h: 0.24, peak: 0.52, slant: 7, iris: ["#F4D83A", "#B48A10", "#FFF7B8"], irisR: 0.5, cover: 0.12, lash: 0.6, lower: 0.7, sclera: "#5E9ADE", slit: true, lashCol: "#E0608C" },
      brow: { thick: 0.07, ang: 14, y: -0.24, len: 0.34, arch: 0, col: "#D85A86" }, face: { jaw: 0.76, jawV: 0.6, chin: 0.98, chinW: 0.16 }, ears: true,
      hairBack: [[-0.96, -0.1, 0.1], [-1.2, -0.44, -0.12], [-1.04, -0.7, 0.14], [-1.24, -1.1, -0.12], [-0.84, -1.16, 0.14], [-0.7, -1.54, -0.12], [-0.32, -1.32, 0.14], [0.0, -1.62, -0.12], [0.3, -1.32, 0.14], [0.74, -1.5, -0.12], [0.86, -1.12, 0.14], [1.24, -1.06, -0.12], [1.06, -0.66, 0.14], [1.2, -0.4, -0.1], [0.96, -0.1]],
      rootV: -0.88, cap: [[-1.02, -0.4], [-1.06, -0.78], [-0.84, -1.12], [-0.42, -1.32], [0.08, -1.36], [0.56, -1.28], [0.9, -1.06], [1.08, -0.78], [1.02, -0.4]],
      strands: [[0, 0, -1.0, -0.2, -0.06], [0, 0, -0.74, -0.74, -0.1], [0, 0, -0.4, -0.6, -0.06], [0, 0, -0.06, -0.8, 0.02], [0, 0, 0.3, -0.62, 0.06], [0, 0, 0.64, -0.76, 0.1], [0, 0, 1.0, -0.2, 0.06]], dip: 0.14, hiArcs: [] };
    // Overwatch omnics.''')
io.open(p, "w", encoding="utf-8").write(s)
print("patched", p)
