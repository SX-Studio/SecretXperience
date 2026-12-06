#!/usr/bin/env python3
"""Adds Overwatch omnics (Hudson, Rigby) to hero.js: outfit "noir", slim coat, umbrella-as-katana without scabbard, omnic head (faceplate, glowing eyes, hats)."""
import sys, io
p = sys.argv[1]; s = io.open(p, encoding="utf-8").read()
if "D.hudson" in s: print("already patched"); sys.exit(0)
def rep(a, b, n=1):
    global s
    assert s.count(a) >= 1, "anchor missing: " + a[:60]
    s = s.replace(a, b, n)
# 1 designs
designs = r'''    // Overwatch omnics. `omni` replaces the face with a plate, glowing eyes and a hat; the closed umbrella rides the katana slot.
    const DOME = [[-0.9, -0.2], [-0.94, -0.7], [-0.58, -1.06], [0, -1.12], [0.58, -1.06], [0.94, -0.7], [0.9, -0.2]];
    const OMH = { hairBack: DOME, rootV: -1.0, cap: DOME, strands: [], dip: 0, hiArcs: [], ears: false,
      eye: { w: 0.27, h: 0.2, peak: 0.5, slant: 8, iris: ["#FFE04A", "#B08A10", "#FFF6C0"], irisR: 0.5, cover: 0.1, lash: 0.2, lower: 0.5 }, brow: { thick: 0.06, ang: 10, y: -0.2, len: 0.34, arch: 0 } };
    D.hudson = Object.assign({}, OMH, { h: 1.12, sw: 70, hw: 42, bulk: 1.14, outfit: "noir", shirt: "#F1EEE6", shirtSh: "#CFCAC0", vest: "#383A44", vestSh: "#23252C", tie: "#B5302A", button: "#C9A24E", belt: "#5A3A24",
      jacket: "#B27C4A", jacketSh: "#86562E", pants: "#2B2D36", pantsSh: "#1A1B22", shoe: "#4A3020", sole: "#1A1410", skin: "#8D97A8", skinSh: "#5E6878", hair: "#17181E", hairSh: "#0C0D11", backCol: "#17181E", hairHi: "#3A3E4A",
      face: { jaw: 0.8, jawV: 0.58, chin: 1.0, chinW: 0.26 }, haori: { fill: "#B27C4A", len: 158, band: "#7A4E28", slim: true },
      katana: { blade: "#1E1F26", edge: "#3C3F4C", guard: "#C9A24E", grip: "#7A4A28", wrap: "#5A3418", noSaya: true, umbrella: true }, pads: "#9A6A3C", padLight: "#FFE04A",
      omni: { plate: "#17181E", jaw: "#D9B24E", eye: "#FFE04A", slant: 0.1, hat: { kind: "fedora", fill: "#A8713F", sh: "#7A4E28", band: "#1E1A1A", fin: "#E2C25A" } } });
    D.hudsonWar = Object.assign({}, D.hudson, { outfit: "bare", shirt: "#5E6878", shirtSh: "#3E4654", jacket: "#5E6878", jacketSh: "#3E4654", haori: null, katana: null, pads: "#3E4654", padLight: "#FF4A3A", pants: "#4A5262", pantsSh: "#323846", sash: "#2A2E38", panel: "#2A2E38", shoe: "#2A2E38", sole: "#15171C",
      omni: { plate: "#17181E", jaw: "#6E7686", eye: "#FF4A3A", slant: 0.16, hat: null } });
    D.rigby = Object.assign({}, OMH, { h: 0.98, sw: 56, hw: 36, outfit: "noir", shirt: "#E6ECF4", shirtSh: "#B9C4D2", vest: "#2A2C36", vestSh: "#1A1B22", tie: "#3E7A4E", button: "#C9A24E", belt: "#3A2A20",
      jacket: "#E6ECF4", jacketSh: "#B9C4D2", pants: "#2A2C36", pantsSh: "#1A1B22", shoe: "#3A2A20", sole: "#15110E", skin: "#5E6A80", skinSh: "#3E4658", hair: "#4A5468", hairSh: "#2E3544", backCol: "#4A5468", hairHi: "#7A869C",
      face: { jaw: 0.76, jawV: 0.6, chin: 0.98, chinW: 0.2 },
      omni: { plate: "#4A5468", jaw: "#E0A030", eye: "#BFE8FF", glasses: true, stache: "#15151A", hat: { kind: "cap", fill: "#3F6B45", sh: "#2C4E32" } } });
'''
rep("    // ---------------------------------------------------------------- poses (facing screen-right)", designs + "    // ---------------------------------------------------------------- poses (facing screen-right)")
# 2 slim coat sleeves, no scabbard
rep("wide = hao ? (d > 0 ? hao.L : hao.R) : c.sleeve", "wide = hao && !c.haori.slim ? (d > 0 ? hao.L : hao.R) : c.sleeve")
rep("const saya = c.katana ? G(Lback", "const saya = c.katana && !c.katana.noSaya ? G(Lback")
# 3 noir torso
noir = r'''      if (c.outfit === "noir") { // white shirt, tie, buttoned vest, belt (a coat goes on top as a slim haori)
        path(tG, "M-8,-178 L8,-178 L10,-122 L0,-104 L-10,-122 Z", c.tie, 3);
        path(tG, `M${-hw - 5},20 L${-hw - 1},-40 Q${-sw + 12},-110 ${-sw + 6},-150 L-24,-180 L0,-96 L24,-180 L${sw - 6},-150 Q${sw - 12},-110 ${hw + 1},-40 L${hw + 5},20 Q0,32 ${-hw - 5},20 Z`, c.vest, 4.2);
        el("path", { d: `M${hw * 0.5},-150 L${sw - 6},-150 Q${sw - 12},-110 ${hw + 1},-40 L${hw + 5},20 L${hw * 0.55},24 Z`, fill: c.vestSh, opacity: 0.8 }, tG);
        el("path", { d: "M0,-96 V18", stroke: "#0E0F14", "stroke-width": 2.6 }, tG); [-74, -48, -22].forEach((yy) => el("circle", { cx: 0, cy: yy, r: 4.6, fill: c.button || "#C9A24E", stroke: INK, "stroke-width": 2 }, tG));
        path(tG, `M${-hw - 5},2 L${hw + 5},2 L${hw + 5},16 L${-hw - 5},16 Z`, c.belt || "#5A3A24", 3); path(tG, "M-9,0 h18 v18 h-18 z", "#C9A24E", 2.6); }
'''
rep('      if (c.outfit === "jjk") { // Jujutsu High uniform', noir + '      if (c.outfit === "jjk") { // Jujutsu High uniform')
rep('      if (c.outfit === "bare") { el("path", { d: "M-12.5,-190', '      if (c.outfit === "noir") path(Lneck, "M-28,-208 L-3,-190 L-18,-166 Z M28,-208 L3,-190 L18,-166 Z", "#F6F3EC", 3.2);\n      if (c.outfit === "bare") { el("path", { d: "M-12.5,-190')
# 4 omnic head: elements
setup = r'''      const om = c.omni ? G(hFront) : null, omE = {};
      if (om) { const o = c.omni, ht = o.hat; omE.plate = path(om, "", o.plate, 4.4); omE.hi = el("path", { d: "", fill: "#FFFFFF", opacity: 0.1 }, om); omE.jaw = path(om, "", o.jaw, 3.4);
        omE.seam = el("path", { d: "", fill: "none", stroke: "#000", "stroke-width": 2.4, opacity: 0.55, "stroke-linecap": "round" }, om);
        omE.gl = o.glasses ? el("path", { d: "", fill: "rgba(205,232,255,0.5)", stroke: INK, "stroke-width": 4 }, om) : null;
        omE.glow = el("path", { d: "", fill: o.eye, opacity: 0.32 }, om); omE.eye = el("path", { d: "", fill: o.eye, stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, om);
        omE.st = o.stache ? path(om, "", o.stache, 2.6) : null;
        if (ht) { omE.fin = ht.fin ? path(om, "", ht.fin, 3.4) : null; omE.crown = path(om, "", ht.fill, 4.4); omE.crSh = el("path", { d: "", fill: ht.sh, opacity: 0.85 }, om); omE.band = ht.band ? path(om, "", ht.band, 3) : null; omE.brim = path(om, "", ht.fill, 4.4); omE.brSh = el("path", { d: "", fill: ht.sh, opacity: 0.7 }, om); } }
'''
rep("      const EX = { // o: lid openness", setup + "      const EX = { // o: lid openness")
update = r'''        if (om) { const o = c.omni, ht = o.hat, f2 = c.face, P = (a) => a[0].toFixed(1) + "," + a[1].toFixed(1), CIR = (a, r) => `M${(a[0] - r).toFixed(1)},${a[1].toFixed(1)} a${r.toFixed(1)},${r.toFixed(1)} 0 1,0 ${(2 * r).toFixed(1)},0 a${r.toFixed(1)},${r.toFixed(1)} 0 1,0 ${(-2 * r).toFixed(1)},0 `;
          eyes.forEach((q) => q.g.style.display = "none"); brows.forEach((b2) => b2.style.display = "none"); nose.setAttribute("d", ""); mouth.setAttribute("d", ""); teeth.setAttribute("d", ""); tongue.setAttribute("d", "");
          omE.plate.setAttribute("d", faceD); omE.hi.setAttribute("d", `M${P(UF(-0.72, -0.5))} Q${P(UF(-0.3, -0.62))} ${P(UF(0.0, -0.5))} L${P(UF(-0.14, -0.16))} Q${P(UF(-0.5, -0.22))} ${P(UF(-0.72, -0.5))} Z`);
          omE.jaw.setAttribute("d", `M${P(UF(-f2.jaw * 0.96, 0.36))} L${P(UF(-0.3, 0.3))} L${P(UF(0, 0.47))} L${P(UF(0.3, 0.3))} L${P(UF(f2.jaw * 0.96, 0.36))} L${P(UF(f2.jaw * 0.94, f2.jawV))} L${P(UF(f2.chinW, f2.chin - 0.02))} L${P(UF(-f2.chinW, f2.chin - 0.02))} L${P(UF(-f2.jaw * 0.94, f2.jawV))} Z`);
          omE.seam.setAttribute("d", `M${P(UF(0, 0.47))} L${P(UF(0, f2.chin - 0.05))} M${P(UF(-0.24, 0.74))} L${P(UF(0.24, 0.74))}`);
          const opn = shut ? 0.14 : clamp(E.o, 0.3, 1.25), sl = (o.slant || 0.08) + (E.ba || 0) * 0.006; let ed = "", gd = "", ld = "";
          [-1, 1].forEach((d) => { const far = d * T > 0, k2 = far ? 1 - 0.4 * Math.abs(T) : 1, w = 0.29 * k2, h = 0.12 * opn, u0 = d * 0.43, v0 = 0.03;
            if (o.glasses) { const cc = UF(u0, v0); ld += CIR(cc, 0.3 * K * (far ? 0.86 : 1)); ed += CIR(cc, 0.1 * K * Math.max(0.5, opn)); gd += CIR(cc, 0.18 * K); return; }
            const a = [u0 - d * w, v0 + sl * 1.6], b = [u0 + d * w, v0 - sl];
            ed += `M${P(UF(a[0], a[1] - h * 0.5))} L${P(UF(b[0], b[1] - h * 1.5))} L${P(UF(b[0], b[1] + h * 0.6))} L${P(UF(a[0], a[1] + h))} Z `;
            gd += `M${P(UF(a[0] - d * 0.05, a[1] - h * 1.4))} L${P(UF(b[0] + d * 0.06, b[1] - h * 2.6))} L${P(UF(b[0] + d * 0.06, b[1] + h * 1.6))} L${P(UF(a[0] - d * 0.05, a[1] + h * 2))} Z `; });
          omE.eye.setAttribute("d", ed); omE.glow.setAttribute("d", gd); if (omE.gl) omE.gl.setAttribute("d", ld + `M${P(UF(-0.14, 0.0))} Q${P(UF(0, -0.08))} ${P(UF(0.14, 0.0))}`);
          if (omE.st) omE.st.setAttribute("d", `M${P(UF(-0.4, 0.44))} Q${P(UF(-0.2, 0.2))} ${P(UF(0, 0.3))} Q${P(UF(0.2, 0.2))} ${P(UF(0.4, 0.44))} Q${P(UF(0.2, 0.52))} ${P(UF(0, 0.42))} Q${P(UF(-0.2, 0.52))} ${P(UF(-0.4, 0.44))} Z`);
          if (ht && ht.kind === "fedora") { const bx = T * 0.22;
            if (omE.fin) omE.fin.setAttribute("d", [-1, 1].map((d) => `M${P(UH(d * 0.74, -0.7))} L${P(UH(d * 1.2, -1.66))} L${P(UH(d * 1.04, -0.7))} Z`).join(" "));
            omE.crown.setAttribute("d", `M${P(UH(-0.98, -0.62))} L${P(UH(-0.9, -1.46))} Q${P(UH(-0.5, -1.8))} ${P(UH(0, -1.58))} Q${P(UH(0.5, -1.8))} ${P(UH(0.9, -1.46))} L${P(UH(0.98, -0.62))} Z`);
            omE.crSh.setAttribute("d", `M${P(UH(0.42, -1.66))} Q${P(UH(0.74, -1.66))} ${P(UH(0.9, -1.46))} L${P(UH(0.98, -0.62))} L${P(UH(0.5, -0.62))} Z`);
            if (omE.band) omE.band.setAttribute("d", `M${P(UH(-0.97, -0.94))} L${P(UH(0.97, -0.94))} L${P(UH(0.99, -0.62))} L${P(UH(-0.99, -0.62))} Z`);
            omE.brim.setAttribute("d", `M${P(UH(-1.66 + bx, -0.6))} Q${P(UH(bx, -0.98))} ${P(UH(1.66 + bx, -0.6))} Q${P(UH(bx * 1.6, -0.3))} ${P(UH(-1.66 + bx, -0.6))} Z`);
            omE.brSh.setAttribute("d", `M${P(UH(-1.5 + bx, -0.58))} Q${P(UH(bx * 1.4, -0.42))} ${P(UH(1.5 + bx, -0.58))} Q${P(UH(bx * 1.6, -0.3))} ${P(UH(-1.5 + bx, -0.58))} Z`); }
          if (ht && ht.kind === "cap") { const bx = T * 0.7;
            omE.crown.setAttribute("d", `M${P(UH(-1.06, -0.58))} Q${P(UH(-1.16, -1.38))} ${P(UH(0, -1.42))} Q${P(UH(1.16, -1.38))} ${P(UH(1.06, -0.58))} Z`);
            omE.crSh.setAttribute("d", `M${P(UH(0.5, -1.3))} Q${P(UH(1.1, -1.2))} ${P(UH(1.06, -0.58))} L${P(UH(0.56, -0.58))} Z`);
            omE.brim.setAttribute("d", `M${P(UH(-0.92 + bx, -0.62))} Q${P(UH(bx, -0.86))} ${P(UH(0.92 + bx, -0.62))} Q${P(UH(bx * 1.3, -0.36))} ${P(UH(-0.92 + bx, -0.62))} Z`); omE.brSh.setAttribute("d", ""); } }
'''
rep('        if (acc === "fox") {', update + '        if (acc === "fox") {')
# 5 umbrella shape in the katana slot; shoulder plates
rep('path(bd, "M-6.5,16 L6.5,16 Q12,120 6.5,208 L1,224 Q-9,120 -6.5,16 Z", kt.blade, 3.2); el("path", { d: "M-4.2,20 Q-6.6,120 0.6,216", fill: "none", stroke: kt.edge || "#C9CED4", "stroke-width": 3.4 }, bd);',
    'if (kt.umbrella) { path(bd, "M-5,14 L5,14 Q20,60 15,150 Q9,205 3,228 L0,262 L-3,228 Q-9,205 -15,150 Q-20,60 -5,14 Z", kt.blade, 3.6); el("path", { d: "M0,22 V226 M-9,60 Q-12,140 -5,214 M9,60 Q12,140 5,214", fill: "none", stroke: kt.edge, "stroke-width": 2.6 }, bd); path(bd, "M-3,228 L3,228 L1.5,266 L-1.5,266 Z", kt.guard, 2.2); el("path", { d: "M0,-44 q0,-26 20,-26 q18,0 18,18", fill: "none", stroke: INK, "stroke-width": 15, "stroke-linecap": "round" }, bl); el("path", { d: "M0,-44 q0,-26 20,-26 q18,0 18,18", fill: "none", stroke: kt.grip, "stroke-width": 9, "stroke-linecap": "round" }, bl); } else { path(bd, "M-6.5,16 L6.5,16 Q12,120 6.5,208 L1,224 Q-9,120 -6.5,16 Z", kt.blade, 3.2); el("path", { d: "M-4.2,20 Q-6.6,120 0.6,216", fill: "none", stroke: kt.edge || "#C9CED4", "stroke-width": 3.4 }, bd); }')
rep('if (c.drums) drum(ua, d * 9, 4, 14, 20, d * 14);', 'if (c.drums) drum(ua, d * 9, 4, 14, 20, d * 14); if (c.pads) { path(ua, "M-24,-12 L24,-12 L30,34 L0,44 L-30,34 Z", c.pads, 3.6); el("path", { d: "M-10,8 L10,2 L10,18 L-10,22 Z", fill: c.padLight || "#FFE04A", stroke: INK, "stroke-width": 2 }, ua); }')
io.open(p, "w", encoding="utf-8").write(s); print("patched", p)
