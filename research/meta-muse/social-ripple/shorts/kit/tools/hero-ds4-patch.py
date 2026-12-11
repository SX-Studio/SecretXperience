#!/usr/bin/env python3
"""Demon Slayer set 4 for the hero rig: Muichiro, Yuichiro (and Muichiro as a child), Mitsuri (and her dyed-hair marriage-meeting look), Sanemi.
Adds: front braids that hang over the shoulders (`braids`), and a Corps jacket worn open over a scarred chest (`openChest`).
Usage: hero-ds4-patch.py hero.js"""
import io, sys
p = sys.argv[1]; s = io.open(p, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    assert s.count(a) >= 1, "anchor missing: " + a[:70]
    s = s.replace(a, b, n)

# 1. braids: two plaits in front of the shoulders, under the head; one gradient runs root to tip
rep('      const lhP = c.longHair ? path(Lhair, "", grad(uid + "lh", c.longHair.stops), 4.5) : null;',
    '      const lhP = c.longHair ? path(Lhair, "", grad(uid + "lh", c.longHair.stops), 4.5) : null;\n'
    '      const brP = c.braids ? (() => { const g = G(body); body.insertBefore(g, Lhead); return [-1, 1].map(() => path(g, "", grad(uid + "br", c.braids.stops), 3.6)); })() : null;')
rep('        // cloak: hangs behind, flaps with pose.cape and speed',
    '        if (brP) brP.forEach((p2, i) => { const d = i ? 1 : -1, Lb = c.braids.len, w = c.braids.w || 30, n = c.braids.n || 6, st = Lb / n, lag = -flow * 40, bx0 = hx + d * (c.braids.dx || 64), by0 = hy + (c.braids.dy || -52); let dd = "";\n'
    '          for (let k = 0; k < n; k++) { const f = k / n, ww = w * (1 - 0.4 * f), cx = bx0 + d * 7 * Math.sin(f * 2.6) + lag * f * f + Math.sin(t * 2 + x + k) * 1.5 * f, cy = by0 + k * st, o = k % 2 ? 4 : -4;\n'
    '            dd += `M${n1(cx - o)},${n1(cy - 5)} Q${n1(cx + ww * 0.66)},${n1(cy + st * 0.3)} ${n1(cx + o)},${n1(cy + st + 6)} Q${n1(cx - ww * 0.66)},${n1(cy + st * 0.3)} ${n1(cx - o)},${n1(cy - 5)} Z `; }\n'
    '          p2.setAttribute("d", dd); });\n'
    '        // cloak: hangs behind, flaps with pose.cape and speed')

# 2. Corps jacket worn open: a strip of chest with scars instead of the buttons and the closed collar
rep('path(tG, "M-11,-35 h22 v22 h-22 z", c.buckle || "#C9CED4", 3); el("path", { d: "M-5,-24 h10", stroke: INK, "stroke-width": 2.4 }, tG); }',
    'path(tG, "M-11,-35 h22 v22 h-22 z", c.buckle || "#C9CED4", 3); el("path", { d: "M-5,-24 h10", stroke: INK, "stroke-width": 2.4 }, tG);\n'
    '        if (c.openChest) { path(tG, "M-21,-184 L21,-184 L12,-38 L-12,-38 Z", c.skin, 3.6); el("path", { d: "M0,-150 V-44", stroke: c.skinSh, "stroke-width": 2.6, "stroke-linecap": "round" }, tG); el("path", { d: "M-13,-152 L11,-126 M10,-108 L-9,-88 M-8,-72 L8,-54", stroke: c.chestScar || c.skinSh, "stroke-width": 4.2, "stroke-linecap": "round" }, tG); } }')
rep('      if (c.outfit === "corps") { path(Lneck, "M-24,-199 L-5,-196 L0,-188 L5,-196 L24,-199 L28,-172 Q0,-164 -28,-172 Z", c.collar, 4.2);',
    '      if (c.outfit === "corps" && c.openChest) path(Lneck, "M-27,-200 L-15,-201 L-20,-170 L-30,-172 Z M27,-200 L15,-201 L20,-170 L30,-172 Z", c.collar, 3.6);\n'
    '      if (c.outfit === "corps" && !c.openChest) { path(Lneck, "M-24,-199 L-5,-196 L0,-188 L5,-196 L24,-199 L28,-172 Q0,-164 -28,-172 Z", c.collar, 4.2);')

# 3. designs
rep('    // Overwatch omnics.',
    '''    // Demon Slayer set 4.
    const MUI = { skin: "#F8E2D2", skinSh: "#E6BDA6", hair: "#16181D", hairSh: "#0B0C10", backCol: "#16181D", backGrad: [[0, "#16181D"], [0.56, "#16181D"], [1, "#62D2C4"]], hairHi: "#4A5560", hiW: 5, hiOp: 0.7,
      longHair: { len: 250, w: 80, stops: [[0, "#16181D"], [0.5, "#16181D"], [1, "#62D2C4"]] }, face: { jaw: 0.72, jawV: 0.6, chin: 0.95, chinW: 0.13 }, ears: false,
      hairBack: [[-1.08, 0.96], [-1.2, 0.0], [-1.12, -0.62], [-0.84, -1.12], [-0.3, -1.29], [0.3, -1.29], [0.84, -1.12], [1.12, -0.62], [1.2, 0.0], [1.08, 0.96], [0.74, 0.74], [-0.74, 0.74]],
      rootV: -0.8, cap: [[-1.1, -0.2], [-1.1, -0.68], [-0.84, -1.1], [-0.36, -1.3], [0.14, -1.32], [0.58, -1.24], [0.94, -1.02], [1.12, -0.66], [1.1, -0.2]],
      strands: [[0, 0, -1.05, 0.9, -0.03], [0, 0, -0.82, 0.14, -0.14], [0, 0, -0.56, -0.28, -0.12], [0, 0, -0.3, -0.08, -0.06], [0, 0, -0.04, -0.4, 0.0], [0, 0, 0.24, -0.06, 0.06], [0, 0, 0.54, -0.3, 0.12], [0, 0, 0.82, 0.14, 0.14], [0, 0, 1.05, 0.9, 0.03]], dip: 0.2,
      hiArcs: [[-0.62, -0.94, 0.58, -0.94]] };
    D.muichiro = Object.assign({}, CORPS, MUI, { h: 0.9, sw: 52, hw: 35, baggy: true, jacket: "#2A3138", jacketSh: "#13181D", shirt: "#2A3138", shirtSh: "#13181D", pants: "#2A3138", pantsSh: "#13181D", collar: "#2A3138", belt: "#F2F0EA", wraps: "#2A3138", wrapLine: "#2A3138", zori: { sole: "#C9A36B", strap: "#F4F1EA", tabi: "#F4F1EA" },
      eye: { w: 0.33, h: 0.29, peak: 0.5, slant: 0, iris: ["#A6E8DC", "#56B8AA", "#E6FBF7"], irisR: 0.6, cover: 0.12, lash: 0.4, lower: 0.6, pupil: "#7FCFC2" },
      brow: { thick: 0.04, ang: 0, y: -0.3, len: 0.3, arch: 0.02, col: "#20242A" },
      katana: { blade: "#F2F4F6", edge: "#FFFFFF", guard: "#B9923E", saya: "#2A2E36", grip: "#2A2A2E" } });
    D.yuichiro = Object.assign({}, MUI, { h: 0.74, sw: 46, hw: 32, outfit: "kimono", top: "#33506C", topSh: "#1E3348", inner: "#F4F1EA", obi: "#22303E", robe: 0, sleeve: "#33506C", shirt: "#33506C", shirtSh: "#1E3348", pants: "#3A3F48", pantsSh: "#22262E", baggy: true, wraps: "#F1EEE6", wrapLine: "#B9B4A6", zori: { sole: "#C9A36B", strap: "#35485A", tabi: "#F4F1EA" },
      longHair: { len: 190, w: 70, stops: [[0, "#16181D"], [0.5, "#16181D"], [1, "#62D2C4"]] },
      eye: { w: 0.33, h: 0.26, peak: 0.54, slant: 5, iris: ["#A6E8DC", "#56B8AA", "#E6FBF7"], irisR: 0.58, cover: 0.2, lash: 0.4, lower: 0.6, pupil: "#3E8E84" },
      brow: { thick: 0.055, ang: 13, y: -0.25, len: 0.32, arch: 0, col: "#20242A" } });
    D.muichiroKid = Object.assign({}, D.yuichiro, { top: "#A9D2C6", topSh: "#7FB0A4", sleeve: "#A9D2C6", shirt: "#A9D2C6", shirtSh: "#7FB0A4", obi: "#5E7A74",
      eye: { w: 0.34, h: 0.3, peak: 0.5, slant: -1, iris: ["#A6E8DC", "#56B8AA", "#E6FBF7"], irisR: 0.6, cover: 0.04, lash: 0.4, lower: 0.6, pupil: "#3E8E84" },
      brow: { thick: 0.04, ang: -5, y: -0.31, len: 0.3, arch: 0.04, col: "#20242A" } });
    const MIT = { skin: "#FAE3D4", skinSh: "#EABFA8", face: { jaw: 0.7, jawV: 0.6, chin: 0.94, chinW: 0.12 }, ears: false, fem: true,
      eye: { w: 0.34, h: 0.3, peak: 0.5, slant: -2, iris: ["#B4E486", "#62AC40", "#EEFBD8"], irisR: 0.6, cover: 0.04, lash: 0.9, lower: 0.6, pupil: "#4E9434" },
      dots: { col: "#3A2A2E", at: [[0.52, 0.27, 0.034]] },
      hairBack: [[-1.06, 0.7, 0.08], [-1.2, 0.0], [-1.12, -0.62], [-0.84, -1.12], [-0.3, -1.29], [0.3, -1.29], [0.84, -1.12], [1.12, -0.62], [1.2, 0.0], [1.06, 0.7, 0.08], [0.76, 0.4], [-0.76, 0.4]],
      rootV: -0.8, cap: [[-1.1, -0.2], [-1.1, -0.68], [-0.84, -1.1], [-0.36, -1.3], [0.14, -1.32], [0.58, -1.24], [0.94, -1.02], [1.12, -0.66], [1.1, -0.2]],
      strands: [[0, 0, -1.05, 0.5, -0.03], [0, 0, -0.84, -0.02, -0.14], [0, 0, -0.58, -0.38, -0.12], [0, 0, -0.3, -0.24, -0.06], [0, 0, 0.0, -0.44, 0.0], [0, 0, 0.3, -0.24, 0.06], [0, 0, 0.58, -0.38, 0.12], [0, 0, 0.84, -0.02, 0.14], [0, 0, 1.05, 0.5, 0.03]], dip: 0.16,
      hiArcs: [[-0.62, -0.94, 0.58, -0.94]], hiW: 5, hiOp: 0.75 };
    D.mitsuri = Object.assign({}, CORPS, MIT, { h: 0.97, sw: 50, hw: 34, baggy: false, jacket: "#33282E", jacketSh: "#1B1318", shirt: "#33282E", shirtSh: "#1B1318", collar: "#33282E", belt: "#F2F0EA", skirt: "#33282E", skirtLen: 74,
      pants: "#93D26C", pantsSh: "#62A848", wraps: null, zori: { sole: "#C9A36B", strap: "#F29BBC", tabi: "#93D26C" },
      hair: "#F6A6C4", hairSh: "#E07FA8", backCol: "#F6A6C4", backGrad: [[0, "#F6A6C4"], [0.6, "#F6A6C4"], [1, "#A4DA62"]], hairHi: "#FFE0EC",
      longHair: { len: 236, w: 38, stops: [[0, "#F6A6C4"], [0.5, "#F6A6C4"], [0.8, "#A4DA62"], [1, "#8ACB4C"]] },
      braids: { len: 214, w: 36, n: 6, dx: 66, dy: -54, stops: [[0, "#F6A6C4"], [0.52, "#F6A6C4"], [0.8, "#A4DA62"], [1, "#8ACB4C"]] },
      brow: { thick: 0.04, ang: -4, y: -0.31, len: 0.3, arch: 0.05, col: "#C46A90" },
      haori: { fill: "#F7F5F1", arm: "#F7F5F1", slv: "#F7F5F1", len: 80, band: "#E4DFE8" } });
    D.mitsuriOmiai = Object.assign({}, MIT, { h: 0.97, sw: 50, hw: 34, outfit: "kimono", top: "#EADCC6", topSh: "#CDBBA0", inner: "#F6F1EA", obi: "#B85A72", obiCord: "#E8C36A", robe: 200, sleeve: "#EADCC6",
      shirt: "#EADCC6", shirtSh: "#CDBBA0", pants: "#EADCC6", pantsSh: "#CDBBA0", wraps: "#F4F1EA", wrapLine: "#F4F1EA", zori: { sole: "#C9A36B", strap: "#B85A72", tabi: "#F4F1EA" },
      hair: "#1C181E", hairSh: "#0E0B10", backCol: "#1C181E", hairHi: "#4E4658",
      braids: { len: 214, w: 36, n: 6, dx: 66, dy: -54, stops: [[0, "#1C181E"], [1, "#2A242C"]] },
      brow: { thick: 0.04, ang: -8, y: -0.31, len: 0.3, arch: 0.05, col: "#2A2228" } });
    D.sanemi = Object.assign({}, CORPS, { h: 1.06, sw: 62, hw: 38, jacket: "#30292E", jacketSh: "#18131A", shirt: "#30292E", shirtSh: "#18131A", pants: "#30292E", pantsSh: "#18131A", collar: "#30292E", belt: "#F2F0EA", wraps: "#F1EEE6", wrapLine: "#B9B4A6", zori: { sole: "#C9A36B", strap: "#35485A", tabi: "#F4F1EA" },
      openChest: true, chestScar: "#D99C8C", skin: "#F4D8C2", skinSh: "#DDB298", hair: "#EFEDE8", hairSh: "#BDB9B0", backCol: "#DAD6CE", hairHi: "#FFFFFF", hiW: 5, hiOp: 0.8,
      eye: { w: 0.31, h: 0.27, peak: 0.5, slant: 6, iris: ["#C9B6E2", "#7C6A9E", "#F0EAF8"], irisR: 0.36, cover: 0.0, lash: 0.5, lower: 0.75 },
      brow: { thick: 0.07, ang: 15, y: -0.25, len: 0.34, arch: -0.02, col: "#A9A59C" }, face: { jaw: 0.78, jawV: 0.6, chin: 0.97, chinW: 0.17 }, ears: true,
      fmarks: { col: "#D99C8C", w: 5, sym: false, lines: [[[-0.7, -0.62], [-0.16, -0.22], [0.46, 0.12]], [[0.34, -0.7], [0.66, -0.34]], [[-0.74, 0.22], [-0.34, 0.5]]] },
      hairBack: [[-0.94, 0.3, 0.1], [-1.34, 0.4, -0.12], [-1.16, -0.06, 0.12], [-1.5, -0.3, -0.12], [-1.14, -0.56, 0.14], [-1.44, -1.0, -0.12], [-1.0, -1.06, 0.14], [-0.96, -1.54, -0.12], [-0.48, -1.32, 0.14], [-0.14, -1.66, -0.12], [0.28, -1.32, 0.14], [0.76, -1.56, -0.12], [0.96, -1.06, 0.14], [1.42, -1.0, -0.12], [1.14, -0.56, 0.14], [1.5, -0.3, -0.12], [1.16, -0.06, 0.12], [1.34, 0.4, -0.12], [0.94, 0.3]],
      rootV: -0.86, cap: [[-1.04, -0.36], [-1.08, -0.76], [-0.86, -1.12], [-0.42, -1.32], [0.08, -1.36], [0.56, -1.28], [0.92, -1.06], [1.1, -0.76], [1.04, -0.36]],
      strands: [[0, 0, -1.02, 0.1, -0.08], [0, 0, -0.74, -0.44, -0.14], [0, 0, -0.44, -0.24, -0.1], [0, 0, -0.14, -0.6, -0.04], [0, 0, 0.16, -0.3, 0.04], [0, 0, 0.46, -0.62, 0.1], [0, 0, 0.76, -0.4, 0.14], [0, 0, 1.02, 0.1, 0.08]], dip: 0.3, hiArcs: [],
      haori: { fill: "#F4F1EA", arm: "#F4F1EA", slv: "#F4F1EA", len: 78, band: "#DDD8CC" },
      katana: { blade: "#7FBF6A", edge: "#E2F6D8", guard: "#8A8E96", saya: "#1C212B", grip: "#2A2A2E" } });
    // Overwatch omnics.''')
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
