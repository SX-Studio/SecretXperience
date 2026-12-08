#!/usr/bin/env python3
"""Demon Slayer set 3 for the hero rig: Zenitsu, Kanao, Sabito, Jigoro.
Adds: the triangle ("uroko") cloth pattern with an optional yellow-to-orange fade, a pleated skirt on the Corps uniform,
one-sided face marks (scars), a bushy moustache, and a fox mask with a mouth scar. Usage: hero-ds3-patch.py hero.js"""
import io, sys
p = sys.argv[1]; s = io.open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    assert s.count(a) >= 1, "anchor missing: " + a[:70]
    s = s.replace(a, b, n)

# 1. cloth: rows of triangles; with `c` the cloth fades from a to c towards a hem at y = at
rep('else if (spec.pat === "asanoha") {',
    'else if (spec.pat === "uroko") { const rh = spec.c ? 1400 / Math.round(1400 / (s * 0.9)) : s * 0.9, n = spec.c ? Math.round(1400 / rh) : 2, y = spec.at || 100; dim(s, n * rh);\n'
    '        if (spec.c) el("rect", { width: s + 1, height: 1400, fill: grad("ug" + id, [[0, spec.a], [Math.max(0, y - 100) / 1400, spec.a], [y / 1400, spec.c], [(y + 200) / 1400, spec.c], [(y + 201) / 1400, spec.a], [1, spec.a]]) }, p);\n'
    '        for (let r = 0; r < n; r++) { const y0 = r * rh, off = (r % 2) * s / 2; [0, s, -s].forEach((x) => pg([[x - s / 2 + off + 2, y0 + rh - 1.5], [x + off, y0 + 2], [x + s / 2 + off - 2, y0 + rh - 1.5]], spec.b)); } }\n'
    '      else if (spec.pat === "asanoha") {')

# 2. Corps uniform with a pleated skirt (Kanao)
rep('        path(tG, `M${-hw - 6},-10 L${-hw - 2},-40 Q${-sw + 12},-110 ${-sw + 2},-150 Q${-sw},-178 ${-sw + 18},-182 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 2},-40 L${hw + 6},-10 Z`, c.jacket, 4.5);',
    '        if (c.skirt) { path(tG, `M${-hw - 8},-14 L${hw + 8},-14 L${hw + 34},${c.skirtLen || 96} Q0,${(c.skirtLen || 96) + 12} ${-hw - 34},${c.skirtLen || 96} Z`, c.skirt, 4.2); [-26, -9, 9, 26].forEach((xx) => el("path", { d: `M${xx * 0.8},-6 L${xx * 1.5},${(c.skirtLen || 96) + 2}`, stroke: c.jacketSh, "stroke-width": 3, "stroke-linecap": "round" }, tG)); }\n'
    '        path(tG, `M${-hw - 6},-10 L${-hw - 2},-40 Q${-sw + 12},-110 ${-sw + 2},-150 Q${-sw},-178 ${-sw + 18},-182 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 2},-40 L${hw + 6},-10 Z`, c.jacket, 4.5);')

# 3. face marks on one side only (a scar): fmarks.sym === false keeps them on the character's own side
rep('if (fmP) fmP.setAttribute("d", c.fmarks.lines.map((l2) => [-1, 1].map((d) =>',
    'if (fmP) fmP.setAttribute("d", c.fmarks.lines.map((l2) => (c.fmarks.sym === false ? [mir ? -1 : 1] : [-1, 1]).map((d) =>')

# 4. a bushy moustache
rep('const beard = c.beard ? el("path", { d: "", fill: c.beard, stroke: INK, "stroke-width": 2.4 }, hFace) : null;',
    'const beard = c.beard ? el("path", { d: "", fill: c.beard, stroke: INK, "stroke-width": 2.4 }, hFace) : null, stacheP = c.stache ? el("path", { d: "", fill: c.stache, stroke: INK, "stroke-width": 2.6, "stroke-linejoin": "round" }, hFace) : null;')
rep('        if (beard) { beard.setAttribute("d",',
    '        if (stacheP) stacheP.setAttribute("d", `M${U(wf(0, 0.46), 0.46)} Q${U(wf(-0.26, 0.4), 0.4)} ${U(wf(-0.5, 0.7), 0.7)} Q${U(wf(-0.3, 0.8), 0.8)} ${U(wf(-0.06, 0.64), 0.64)} L${U(wf(0, 0.6), 0.6)} L${U(wf(0.06, 0.64), 0.64)} Q${U(wf(0.3, 0.8), 0.8)} ${U(wf(0.5, 0.7), 0.7)} Q${U(wf(0.26, 0.4), 0.4)} ${U(wf(0, 0.46), 0.46)} Z`);\n'
    '        if (beard) { beard.setAttribute("d",')

# 5. fox mask with a scar at the mouth (Sabito's) instead of the sun mark (Tanjiro's)
rep('        el("circle", { cx: 14, cy: -19, r: 5, fill: RD }, fox); el("path", { d: "M14,-27 v-3 M20.5,-24 l2.4,-2 M22.5,-18 l3,0.4 M7.5,-24 l-2.2,-2.2", stroke: RD, "stroke-width": 1.9, "stroke-linecap": "round" }, fox); return fox; };',
    '        if (c.foxMark === "scar") el("path", { d: "M9,21 Q20,16 28,4", fill: "none", stroke: "#D98A80", "stroke-width": 4.2, "stroke-linecap": "round" }, fox);\n'
    '        else { el("circle", { cx: 14, cy: -19, r: 5, fill: RD }, fox); el("path", { d: "M14,-27 v-3 M20.5,-24 l2.4,-2 M22.5,-18 l3,0.4 M7.5,-24 l-2.2,-2.2", stroke: RD, "stroke-width": 1.9, "stroke-linecap": "round" }, fox); } return fox; };')

# 5b. a side ponytail (hairSide) stays on the character's own side when the head is mirrored
rep('parts.back.setAttribute("d", curvy(c.hairBack, UH));',
    'parts.back.setAttribute("d", curvy(c.hairSide && mir ? c.hairBack.map(([u, v, b]) => [-u, v, -(b ?? 0.06)]) : c.hairBack, UH)); // hairSide: a side ponytail stays on the character\'s own side')

# 6. designs
rep('    // Overwatch omnics.',
    '''    // Demon Slayer set 3.
    D.zenitsu = Object.assign({}, CORPS, { h: 0.95, sw: 56, hw: 36, jacket: "#33282C", jacketSh: "#1A1216", shirt: "#33282C", shirtSh: "#1A1216", pants: "#33282C", pantsSh: "#1A1216", collar: "#33282C", belt: "#F2F0EA", wraps: "#F1EEE6", wrapLine: "#B9B4A6", zori: { sole: "#C9A36B", strap: "#E0A030", tabi: "#F4F1EA" },
      skin: "#F8E0C8", skinSh: "#E6BB9C", hair: "#F7CE3E", hairSh: "#E39E22", backCol: "#F7CE3E", backGrad: [[0, "#F7CE3E"], [0.5, "#F7CE3E"], [0.82, "#F09A2A"], [1, "#E87A22"]], hairHi: "#FFF2A8", hiW: 5, hiOp: 0.8,
      eye: { w: 0.33, h: 0.32, peak: 0.5, slant: -3, iris: ["#EDB03A", "#8A5210", "#FFEBA8"], irisR: 0.56, cover: 0.0, lash: 0.3, lower: 0.6 },
      brow: { thick: 0.11, ang: -8, y: -0.31, len: 0.28, arch: 0.03, col: "#6A4322" }, face: { jaw: 0.76, jawV: 0.6, chin: 0.97, chinW: 0.16 }, ears: true,
      hairBack: [[-0.9, 0.56, 0.1], [-1.26, 0.74, -0.12], [-1.14, 0.22, 0.12], [-1.44, 0.14, -0.12], [-1.16, -0.36, 0.14], [-1.4, -0.78, -0.12], [-1.0, -1.0, 0.14], [-0.94, -1.42, -0.12], [-0.5, -1.3, 0.14], [-0.12, -1.54, -0.12], [0.3, -1.3, 0.14], [0.8, -1.44, -0.12], [0.98, -1.0, 0.14], [1.4, -0.78, -0.12], [1.16, -0.36, 0.14], [1.44, 0.14, -0.12], [1.14, 0.22, 0.12], [1.26, 0.74, -0.12], [0.9, 0.56]],
      rootV: -0.84, cap: [[-1.04, -0.3], [-1.08, -0.74], [-0.86, -1.12], [-0.42, -1.32], [0.08, -1.36], [0.56, -1.28], [0.92, -1.06], [1.1, -0.74], [1.04, -0.3]],
      strands: [[0, 0, -1.04, 0.44, -0.06], [0, 0, -0.78, -0.16, -0.16], [0, 0, -0.48, -0.5, -0.1], [0, 0, -0.14, -0.26, -0.04], [0, 0, 0.18, -0.54, 0.06], [0, 0, 0.5, -0.24, 0.12], [0, 0, 0.8, -0.18, 0.16], [0, 0, 1.04, 0.44, 0.06]], dip: 0.2, hiArcs: [],
      haori: { fill: { pat: "uroko", a: "#F8CB3E", b: "#FFFCF2", c: "#EE8424", size: 30, at: 100 }, arm: { pat: "uroko", a: "#F8CB3E", b: "#FFFCF2", size: 26 }, slv: { pat: "uroko", a: "#F4A932", b: "#FFFCF2", size: 26 }, len: 100 },
      katana: { blade: "#C9CED6", edge: "#F7D64A", guard: "#D9DCE2", saya: "#F4F1EA", grip: "#F4F1EA", wrap: "#2A2A30" } });
    D.kanao = Object.assign({}, CORPS, { h: 0.9, sw: 48, hw: 33, fem: true, baggy: false, jacket: "#2D2836", jacketSh: "#18141F", shirt: "#2D2836", shirtSh: "#18141F", pants: "#F8E3D4", pantsSh: "#E6BFA8", collar: "#2D2836", belt: "#F2F0EA", skirt: "#2D2836", skirtLen: 92,
      wraps: "#F6F3EE", wrapLine: "#C9C2D2", zori: { sole: "#E6DFD2", strap: "#F6F3EE", tabi: "#F6F3EE" },
      skin: "#F8E3D4", skinSh: "#E6BFA8", hair: "#1B1820", hairSh: "#0D0B12", backCol: "#1B1820", hairHi: "#4E4860", hiW: 5, hiOp: 0.7,
      eye: { w: 0.33, h: 0.29, peak: 0.5, slant: 1, iris: ["#E7A6DA", "#9E5CB6", "#FCE6F6"], irisR: 0.6, cover: 0.06, lash: 0.85, lower: 0.6, pupil: "#C583CC" },
      brow: { thick: 0.04, ang: -3, y: -0.3, len: 0.3, arch: 0.05, col: "#221C2A" }, face: { jaw: 0.7, jawV: 0.6, chin: 0.94, chinW: 0.12 }, ears: false,
      ribbon: "#F3A3C6", ribbonAt: [-1.22, -0.94], hairSide: true,
      hairBack: [[-1.0, 0.5, 0.08], [-1.12, -0.12], [-1.36, 0.36, -0.08], [-1.52, 1.2, 0.1], [-1.88, 0.3, 0.1], [-1.74, -0.62, 0.12], [-1.3, -1.0, 0.1], [-0.84, -1.12], [-0.3, -1.29], [0.3, -1.29], [0.84, -1.12], [1.12, -0.62], [1.16, 0.0], [1.0, 0.5, 0.08], [0.76, 0.3], [-0.76, 0.3]],
      rootV: -0.8, cap: [[-1.08, -0.2], [-1.1, -0.68], [-0.84, -1.1], [-0.36, -1.3], [0.14, -1.32], [0.58, -1.24], [0.94, -1.02], [1.12, -0.66], [1.08, -0.2]],
      strands: [[0, 0, -1.04, 0.62, -0.03], [0, 0, -0.8, -0.22, -0.12], [0, 0, -0.5, -0.5, -0.08], [0, 0, -0.18, -0.54, -0.04], [0, 0, 0.14, -0.52, 0.04], [0, 0, 0.46, -0.52, 0.08], [0, 0, 0.8, -0.22, 0.12], [0, 0, 1.04, 0.62, 0.03]], dip: 0.07,
      hiArcs: [[-0.6, -0.96, 0.56, -0.96]],
      haori: { fill: "#F7F5F1", arm: "#F7F5F1", slv: "#F7F5F1", len: 84, band: "#E4DFE8" }, katana: { blade: "#F0C6D8", edge: "#FFFFFF", guard: "#E88AB0", saya: "#F4F1EA", grip: "#F4F1EA" } });
    D.sabito = { h: 0.94, sw: 56, hw: 36, outfit: "kimono", top: { pat: "cubes", a: "#699A5E", b: "#E6B856", c: "#8A6238", size: 22 }, inner: "#F4F1EA", obi: "#F2F0EA", robe: 0, sleeve: { pat: "cubes", a: "#699A5E", b: "#E6B856", c: "#8A6238", size: 22 },
      shirt: "#2E3A44", shirtSh: "#1C252D", haori: { fill: "#F4F1EA", arm: "#F4F1EA", slv: "#F4F1EA", len: 70, band: "#DDD8CC" }, pants: "#3A3F48", pantsSh: "#22262E", baggy: true, wraps: "#F1EEE6", wrapLine: "#B9B4A6", zori: { sole: "#C9A36B", strap: "#35485A", tabi: "#F4F1EA" },
      skin: "#F7DCC6", skinSh: "#E2B69A", hair: "#F0A88E", hairSh: "#CC7C64", backCol: "#E2937A", hairHi: "#FFD6C4", hiW: 5, hiOp: 0.8, acc: "fox", foxMark: "scar",
      eye: { w: 0.3, h: 0.24, peak: 0.56, slant: 5, iris: ["#B8AACC", "#6A5C86", "#EEE8F6"], irisR: 0.54, cover: 0.14, lash: 0.3, lower: 0.6 },
      brow: { thick: 0.07, ang: 10, y: -0.24, len: 0.34, arch: 0, col: "#B8705A" }, face: { jaw: 0.76, jawV: 0.6, chin: 0.97, chinW: 0.16 }, ears: true,
      fmarks: { col: "#C9796C", w: 5, sym: false, lines: [[[-0.26, 0.66], [-0.5, 0.5], [-0.78, 0.2]]] },
      hairBack: [[-0.94, 0.5, 0.1], [-1.3, 0.7, -0.12], [-1.16, 0.16, 0.12], [-1.46, 0.0, -0.12], [-1.14, -0.44, 0.14], [-1.4, -0.9, -0.12], [-1.0, -1.02, 0.14], [-0.9, -1.48, -0.12], [-0.46, -1.3, 0.14], [-0.1, -1.6, -0.12], [0.3, -1.3, 0.14], [0.76, -1.5, -0.12], [0.96, -1.04, 0.14], [1.38, -0.9, -0.12], [1.14, -0.44, 0.14], [1.46, 0.0, -0.12], [1.16, 0.16, 0.12], [1.3, 0.7, -0.12], [0.94, 0.5]],
      rootV: -0.82, cap: [[-1.04, -0.3], [-1.08, -0.74], [-0.86, -1.12], [-0.42, -1.32], [0.08, -1.36], [0.56, -1.28], [0.92, -1.06], [1.1, -0.74], [1.04, -0.3]],
      strands: [[0, 0, -1.02, 0.36, -0.08], [0, 0, -0.78, -0.24, -0.16], [0, 0, -0.5, -0.02, -0.12], [0, 0, -0.22, -0.4, -0.06], [0, 0, 0.06, -0.04, 0.02], [0, 0, 0.34, -0.42, 0.1], [0, 0, 0.62, -0.1, 0.14], [0, 0, 0.84, -0.3, 0.16], [0, 0, 1.02, 0.36, 0.08]], dip: 0.26, hiArcs: [],
      katana: { blade: "#9AA6B4", edge: "#E6ECF2", guard: "#8A8E96", saya: "#1C212B", grip: "#2A2A2E" } };
    D.jigoro = { h: 0.8, sw: 56, hw: 38, outfit: "kimono", top: { pat: "uroko", a: "#F4B93A", b: "#FFFCF2", size: 26 }, inner: "#F4F1EA", obi: "#4A3226", robe: 0, sleeve: { pat: "uroko", a: "#F4B93A", b: "#FFFCF2", size: 26 },
      shirt: "#F4B93A", shirtSh: "#D2922A", pants: "#3A3436", pantsSh: "#221E20", baggy: true, wraps: "#C9C1B3", wrapLine: "#8E8676", zori: { sole: "#C9A36B", strap: "#35485A", tabi: "#1B1B1F" },
      skin: "#E9C4A2", skinSh: "#CFA07E", hair: "#DAD7D0", hairSh: "#A9A59C", backCol: "#C9C5BC", hairHi: "#FFFFFF", stache: "#DAD7D0",
      eye: { w: 0.25, h: 0.15, peak: 0.5, slant: 6, iris: ["#6A5A40", "#3A2E1E", "#A8987C"], irisR: 0.46, cover: 0.28, lash: 0.15, lower: 0.5 }, brow: { thick: 0.1, ang: 16, y: -0.2, len: 0.36, arch: -0.02, col: "#BEBAB2" }, face: { jaw: 0.8, jawV: 0.62, chin: 0.98, chinW: 0.22 }, ears: true,
      fmarks: { col: "#B07A66", w: 4, sym: false, lines: [[[0.3, 0.22], [0.62, 0.36]]] },
      hairBack: [[-0.96, 0.1, 0.1], [-1.2, -0.3, -0.1], [-1.06, -0.66, 0.12], [-1.2, -1.06, -0.1], [-0.8, -1.2, 0.12], [-0.5, -1.46, -0.1], [-0.1, -1.34, 0.12], [0.3, -1.5, -0.1], [0.6, -1.26, 0.12], [1.0, -1.3, -0.1], [1.04, -0.9, 0.12], [1.2, -0.5, -0.1], [0.96, 0.1]],
      rootV: -0.98, cap: [[-1.0, -0.56], [-1.04, -0.86], [-0.8, -1.14], [-0.34, -1.3], [0.2, -1.3], [0.68, -1.18], [0.98, -0.9], [1.0, -0.56]],
      strands: [[0, 0, -0.98, -0.46, -0.06], [0, 0, -0.5, -0.86, -0.06], [0, 0, 0.0, -0.9, 0.0], [0, 0, 0.5, -0.86, 0.06], [0, 0, 0.98, -0.46, 0.06]], dip: 0.06, hiArcs: [] };
    // Overwatch omnics.''')
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
