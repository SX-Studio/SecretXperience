"""Demon Slayer additions to the hero rig. Reads hero-v2.js (the rig as of the Jujutsu Kaisen batch) and writes hero.js.
   usage: python3 hero-ds-patch.py hero-v2.js hero.js
   Every replacement must match exactly once, so the patch fails loudly if the base file changes."""
import sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src).read()
def rep(old, new, n=1):
    global s
    assert s.count(old) == n, (s.count(old), old[:90])
    s = s.replace(old, new)

# ------------------------------------------------------------------ header
rep('''     e.blades(t, on)          AoT blades in the grips
''', '''     e.blades(t, on)          AoT blades in the grips
     e.sword(t, on, twoHands) a katana in the near hand (designs with `katana`); the hilt leaves the scabbard at the hip
   Cloth: a design colour can be { pat: "check" | "cubes" | "clouds" | "asanoha" | "web", a, b, c, size } (a repeating pattern).
   haori { fill | left + right, len, band } = open coat with wide sleeves; outfit "kimono" + robe (skirt length) follows the legs.
''')

# ------------------------------------------------------------------ designs
rep('''    // ---------------------------------------------------------------- poses (facing screen-right)
''', r'''    // Demon Slayer (season 1 looks). Cloth patterns ride with the cloth. Details that sit on one side of a character
    // (Tanjiro's scar, Giyu's split haori, Nezuko's ribbon) stay on that side when the body is mirrored.
    const CORPS = { outfit: "corps", jacket: "#2C2830", jacketSh: "#18151C", shirt: "#2C2830", shirtSh: "#18151C", pants: "#2C2830", pantsSh: "#18151C", collar: "#2C2830", button: "#D9C27A", belt: "#F2F0EA", baggy: true, wraps: "#F1EEE6", wrapLine: "#B9B4A6", zori: { sole: "#C9A36B", strap: "#B6352E", tabi: "#F4F1EA" } };
    D.tanjiro = Object.assign({}, CORPS, { h: 0.96, sw: 58, hw: 37, jacket: "#40282D", jacketSh: "#201016", shirt: "#40282D", shirtSh: "#201016", pants: "#40282D", pantsSh: "#201016", collar: "#40282D", belt: "#F1F1F2", wraps: "#E8E8EA", wrapLine: "#9794A1", zori: { sole: "#C9A36B", strap: "#782D37", tabi: "#5A4038" },
      skin: "#F6DDC5", skinSh: "#E2B596", hair: "#2E161D", hairSh: "#17060C", backCol: "#22101A", backGrad: [[0, "#A35761"], [0.34, "#4A222C"], [1, "#22101A"]], hairHi: "#A35761",
      eye: { w: 0.31, h: 0.3, peak: 0.54, slant: 0, iris: ["#C2395E", "#3A0A1E", "#F08AA8"], irisR: 0.56, cover: 0.0, lash: 0.3, lower: 0.65 },
      brow: { thick: 0.075, ang: 4, y: -0.27, len: 0.36, arch: 0.02, col: "#2A161C" }, face: { jaw: 0.76, jawV: 0.6, chin: 0.97, chinW: 0.16 }, ears: true,
      scar: { u: 0.5, v: -0.52, size: 0.17, col: "#6E2F33", line: "#451E1E" }, earrings: "hanafuda",
      hairBack: [[-0.95, 0.14, 0.1], [-1.22, -0.16, -0.12], [-1.06, -0.48, 0.14], [-1.32, -0.84, -0.12], [-1.0, -1.0, 0.14], [-1.1, -1.42, -0.12], [-0.64, -1.28, 0.14], [-0.46, -1.62, -0.12], [-0.08, -1.4, 0.14], [0.24, -1.66, -0.12], [0.5, -1.32, 0.14], [0.92, -1.46, -0.12], [0.96, -1.04, 0.14], [1.28, -0.88, -0.12], [1.08, -0.5, 0.14], [1.22, -0.16, -0.1], [0.95, 0.14]],
      rootV: -0.82, cap: [[-1.04, -0.3], [-1.08, -0.74], [-0.86, -1.12], [-0.42, -1.32], [0.08, -1.36], [0.56, -1.28], [0.92, -1.06], [1.1, -0.74], [1.04, -0.3]],
      strands: [[0, 0, -1.02, 0.16, -0.08], [0, 0, -0.78, -0.5, -0.14], [0, 0, -0.5, -0.72, -0.1], [0, 0, -0.2, -0.6, -0.04], [0, 0, 0.1, -0.74, 0.04], [0, 0, 0.4, -0.62, 0.1], [0, 0, 0.7, -0.7, 0.14], [0, 0, 1.02, 0.18, 0.08]], dip: 0.16,
      hiArcs: [],
      haori: { fill: { pat: "check", a: "#4BB592", b: "#1D0D12", size: 27 }, len: 98, band: "#1D0D12" }, katana: { blade: "#2B2B31", edge: "#9AA2AE", guard: "#1B1B1F", saya: "#1B1B1F", grip: "#7A222C", wrap: "#17131A" }, box: "#A05F4E" });
    D.nezuko = { h: 0.9, sw: 48, hw: 35, fem: true, outfit: "kimono", top: { pat: "asanoha", a: "#F1A8B0", b: "#D98991", size: 20 }, inner: "#F6F1EA", obi: { pat: "check", a: "#EED8C9", b: "#A63653", size: 10 }, obiCord: "#E8892A", obiTop: "#6FA873", robe: 200,
      shirt: "#F1A8B0", shirtSh: "#D98991", pants: "#F1A8B0", pantsSh: "#D98991", wraps: "#25151F", wrapLine: "#4A3A46", zori: { sole: "#C9A36B", strap: "#E88AA0", tabi: "#F4F1EA" },
      haori: { fill: "#4E3A42", len: 150, band: "#25141D" }, skin: "#F9E0CE", skinSh: "#E8BBA4", hair: "#211D24", hairSh: "#121016", backCol: "#1A161C", hairHi: "#544C5E",
      hiW: 5, hiOp: 0.7, longHair: { len: 318, w: 92, stops: [[0, "#1A1016"], [0.58, "#1A1016"], [1, "#CC6C4C"]] }, ribbon: "#EEB9BE", ribbonAt: [0.66, -0.34], acc: "muzzle",
      eye: { w: 0.3, h: 0.27, peak: 0.52, slant: 3, iris: ["#F2A2BE", "#C95A88", "#FFE3EC"], irisR: 0.56, cover: 0.06, lash: 0.8, lower: 0.6, pupil: "#A8447A" },
      brow: { thick: 0.045, ang: 0, y: -0.3, len: 0.32, arch: 0.04, col: "#2A242C" }, face: { jaw: 0.7, jawV: 0.6, chin: 0.94, chinW: 0.12 }, ears: false,
      hairBack: [[-1.06, 0.9], [-1.18, 0.0], [-1.12, -0.62], [-0.84, -1.12], [-0.3, -1.29], [0.3, -1.29], [0.84, -1.12], [1.12, -0.62], [1.18, 0.0], [1.06, 0.9], [0.72, 0.7], [-0.72, 0.7]],
      rootV: -0.8, cap: [[-1.1, -0.2], [-1.1, -0.68], [-0.84, -1.1], [-0.36, -1.3], [0.14, -1.32], [0.58, -1.24], [0.94, -1.02], [1.12, -0.66], [1.1, -0.2]],
      strands: [[0, 0, -1.04, 0.86, -0.03], [0, 0, -0.8, 0.2, -0.16], [0, 0, -0.52, -0.3, -0.16], [0, 0, -0.2, -0.66, -0.1], [0, 0, 0.16, -0.68, 0.1], [0, 0, 0.5, -0.32, 0.16], [0, 0, 0.8, 0.2, 0.16], [0, 0, 1.04, 0.86, 0.03]], dip: 0.14,
      hiArcs: [[-0.62, -0.94, 0.58, -0.94]] };
    D.giyu = Object.assign({}, CORPS, { h: 1.05, sw: 60, hw: 37, jacket: "#262B35", jacketSh: "#0F131B", shirt: "#262B35", shirtSh: "#0F131B", pants: "#262B35", pantsSh: "#0F131B", collar: "#262B35", collarTrim: "#97A3A9", button: "#B8A24A", belt: "#DBDBDB", wraps: "#CECED1", wrapLine: "#8E9098", zori: { sole: "#C9A36B", strap: "#35485A", tabi: "#35485A" },
      skin: "#F5D9C4", skinSh: "#DFB69C", hair: "#1B1924", hairSh: "#0E0913", backCol: "#15131C", hairHi: "#3A3E52",
      eye: { w: 0.28, h: 0.215, peak: 0.58, slant: 4, iris: ["#35549C", "#16254E", "#8AA6DE"], irisR: 0.52, cover: 0.2, lash: 0.35, lower: 0.55 },
      brow: { thick: 0.055, ang: 8, y: -0.21, len: 0.34, arch: 0 }, face: { jaw: 0.72, jawV: 0.6, chin: 0.97, chinW: 0.12 }, ears: true,
      hairBack: [[-0.96, 0.24, 0.1], [-1.5, 0.62, -0.1], [-1.2, 0.02, 0.12], [-1.4, -0.4, -0.12], [-1.1, -0.68, 0.14], [-1.32, -1.08, -0.12], [-0.88, -1.18, 0.14], [-0.72, -1.56, -0.12], [-0.32, -1.34, 0.14], [0.0, -1.64, -0.12], [0.3, -1.32, 0.14], [0.76, -1.48, -0.12], [0.9, -1.1, 0.14], [1.28, -0.92, -0.12], [1.1, -0.5, 0.14], [1.24, -0.1, -0.1], [0.96, 0.24]],
      rootV: -0.74, cap: [[-1.04, -0.3], [-1.1, -0.74], [-0.86, -1.14], [-0.42, -1.34], [0.08, -1.38], [0.56, -1.3], [0.92, -1.08], [1.12, -0.74], [1.04, -0.3]],
      strands: [[0, 0, -1.02, 0.3, -0.08], [0, 0, -0.78, -0.1, -0.16], [0, 0, -0.52, 0.02, -0.12], [0, 0, -0.26, -0.18, -0.06], [0, 0, 0.0, 0.08, 0.02], [0, 0, 0.26, -0.16, 0.08], [0, 0, 0.52, 0.0, 0.12], [0, 0, 0.78, -0.12, 0.16], [0, 0, 1.02, 0.3, 0.08]], dip: 0.3,
      hiArcs: [[-0.6, -1.02, 0.56, -1.04]], hiW: 5, hiOp: 0.7,
      haori: { left: { pat: "cubes", a: "#699A5E", b: "#E6B856", c: "#8A6238", size: 22 }, right: "#8C3652", len: 104 }, katana: { blade: "#3D7BD0", edge: "#C4DCF8", guard: "#B9923E", saya: "#1B1B1F" } });
    D.urokodaki = { h: 1.0, sw: 58, hw: 38, outfit: "kimono", top: { pat: "clouds", a: "#5B90B6", b: "#EAF2F6", c: "#3F6E94", size: 30 }, inner: "#F4F1EA", obi: "#22262E", robe: 0, sleeve: { pat: "clouds", a: "#5B90B6", b: "#EAF2F6", c: "#3F6E94", size: 30 },
      shirt: "#5B90B6", shirtSh: "#3F6E94", pants: "#262B2D", pantsSh: "#14181A", baggy: true, wraps: "#C9C1B3", wrapLine: "#8E8676", zori: { sole: "#C9A36B", strap: "#35485A", tabi: "#1B1B1F" },
      skin: "#E8C2A0", skinSh: "#CFA180", hair: "#E0D8CC", hairSh: "#B0A898", backCol: "#C8C0B2", hairHi: "#FFFFFF", acc: "tengu",
      eye: { w: 0.24, h: 0.14, peak: 0.5, slant: -2, iris: ["#5A5A50", "#33332C", "#9A9A8C"], irisR: 0.46, cover: 0.3, lash: 0.15, lower: 0.5 }, brow: { thick: 0.08, ang: 14, y: -0.18, len: 0.36, arch: -0.02, col: "#C8C8C0" }, face: { jaw: 0.78, jawV: 0.62, chin: 0.98, chinW: 0.2 }, ears: true,
      hairBack: [[-0.96, 0.1, 0.1], [-1.2, -0.3, -0.1], [-1.06, -0.66, 0.12], [-1.2, -1.06, -0.1], [-0.8, -1.2, 0.12], [-0.5, -1.46, -0.1], [-0.1, -1.34, 0.12], [0.3, -1.5, -0.1], [0.6, -1.26, 0.12], [1.0, -1.3, -0.1], [1.04, -0.9, 0.12], [1.2, -0.5, -0.1], [0.96, 0.1]],
      rootV: -0.9, cap: [[-1.0, -0.5], [-1.04, -0.84], [-0.8, -1.14], [-0.34, -1.3], [0.2, -1.3], [0.68, -1.18], [0.98, -0.88], [1.0, -0.5]],
      strands: [[0, 0, -0.98, -0.3, -0.06], [0, 0, -0.62, -0.7, -0.08], [0, 0, -0.2, -0.78, -0.04], [0, 0, 0.2, -0.76, 0.04], [0, 0, 0.62, -0.7, 0.08], [0, 0, 0.98, -0.3, 0.06]], dip: 0.12, hiArcs: [] };
    D.tanjiroFS = Object.assign({}, D.tanjiro, { outfit: "kimono", top: { pat: "clouds", a: "#5E97CF", b: "#E9F1F6", c: "#3F6FAE", size: 30 }, topSh: null, inner: "#F4F1EA", obi: "#1E2E45", robe: 0, sleeve: { pat: "clouds", a: "#5E97CF", b: "#E9F1F6", c: "#3F6FAE", size: 30 },
      shirt: "#5E97CF", shirtSh: "#3F6FAE", jacket: null, pants: "#2C2F31", pantsSh: "#17191B", wraps: "#CDC4B4", wrapLine: "#9A917F", zori: { sole: "#C9A36B", strap: "#642830", tabi: "#1B1B1F" }, haori: null, box: null, acc: "fox",
      scar: { u: 0.5, v: -0.52, size: 0.15, col: "#E29F8C", line: "#C27A68" }, katana: { blade: "#9AA6B4", edge: "#E6ECF2", guard: "#8A8E96", saya: "#1C212B", grip: "#2A2A2E" } });
    D.kyogai = { h: 1.17, sw: 72, hw: 44, bulk: 1.3, outfit: "bare", skin: "#DDD0CB", skinSh: "#A2949A", shirt: "#DDD0CB", shirtSh: "#A2949A", shortSleeve: true, pants: "#55476E", pantsSh: "#3A2F4E", sash: "#7A222C", rope: true, panel: "#15141C", baggy: true, barefoot: true,
      drums: { skin: "#F0D493", rim: "#1B191C", cord: "#BC3128", ring: "#C9A45E" }, hair: "#2A2523", hairSh: "#141110", backCol: "#1E1A18", hairHi: "#4E4640", hiW: 5, hiOp: 0.6,
      fmarks: { col: "#17131A", w: 3.2, lines: [[[0.1, -0.74], [0.2, -0.58], [0.12, -0.52], [0.24, -0.38]], [[0.4, -0.76], [0.5, -0.6], [0.42, -0.54], [0.54, -0.42]]] },
      longHair: { len: 230, w: 78, stops: [[0, "#1E1A18"], [1, "#2A2523"]] },
      eye: { w: 0.27, h: 0.2, peak: 0.5, slant: 7, iris: ["#2C7CC0", "#0C3A66", "#8CC4EE"], irisR: 0.5, cover: 0.16, lash: 0.5, lower: 0.7, sclera: "#A82028", slit: true },
      brow: { thick: 0.08, ang: 16, y: -0.2, len: 0.36, arch: -0.02, col: "#1E1A18" }, face: { jaw: 0.8, jawV: 0.62, chin: 1.0, chinW: 0.2 }, ears: true,
      hairBack: [[-1.1, 1.2], [-1.22, 0.1], [-1.14, -0.62], [-0.84, -1.14], [-0.3, -1.32], [0.3, -1.32], [0.84, -1.14], [1.14, -0.62], [1.22, 0.1], [1.1, 1.2], [0.74, 1.0], [-0.74, 1.0]],
      rootV: -0.92, cap: [[-1.08, -0.3], [-1.1, -0.74], [-0.84, -1.12], [-0.4, -1.32], [0.0, -1.35], [0.4, -1.32], [0.84, -1.12], [1.1, -0.74], [1.08, -0.3]],
      strands: [[0, 0, -1.06, 1.0, -0.03], [0, 0, -0.88, 0.2, -0.16], [0, 0, -0.66, -0.36, -0.2], [0, 0, -0.34, -0.62, -0.14], [0, 0, 0.34, -0.62, 0.14], [0, 0, 0.66, -0.36, 0.2], [0, 0, 0.88, 0.2, 0.16], [0, 0, 1.06, 1.0, 0.03]], dip: 0.2, valleys: { 3: -0.9 },
      hiArcs: [[-0.66, -0.98, -0.14, -1.08], [0.14, -1.08, 0.66, -0.98]] };
    D.rui = { h: 0.8, sw: 44, hw: 31, outfit: "kimono", top: "#F7F7FA", topSh: "rgba(80,70,110,0.18)", inner: "#E9E6EE", obi: "#6D2143", robe: 168, skirt: { pat: "web", a: "#F7F7FA", b: "#4A4446", size: 15 }, sleeve: { pat: "web", a: "#F7F7FA", b: "#4A4446", size: 15 },
      shirt: "#F7F7FA", shirtSh: "#CFC9D6", pants: "#F7F7FA", pantsSh: "#CFC9D6", bareShin: true, barefoot: true, skin: "#F5F3F6", skinSh: "#CFC6D6", hair: "#F4F2F6", hairSh: "#B9A6C2", backCol: "#D6CCDC", hairHi: "#FFFFFF", hiW: 4, hiOp: 0.5,
      eye: { w: 0.3, h: 0.25, peak: 0.52, slant: 5, iris: ["#E6EEF6", "#9DB6CE", "#FFFFFF"], irisR: 0.52, cover: 0.14, lash: 0.5, lower: 0.7, sclera: "#A3202E", pupil: "#3C5672", lashCol: "#4F8F8A" },
      brow: { thick: 0.04, ang: 6, y: -0.25, len: 0.3, arch: 0.02, col: "#B9A6C2" }, face: { jaw: 0.7, jawV: 0.6, chin: 0.94, chinW: 0.12 }, ears: false,
      dots: { col: "#8E1F3A", sym: false, at: [[-0.13, -0.56, 0.062], [0, -0.61, 0.066], [0.13, -0.56, 0.062], [0.27, 0.29, 0.05], [0.4, 0.32, 0.052], [0.53, 0.29, 0.05], [-0.5, 0.3, 0.05], [-0.52, 0.45, 0.05], [-0.5, 0.6, 0.05]] }, // his own sides: a joined group on the brow, a row under his left eye, a column on his right cheek
      hairBack: [[-1.0, 0.56, 0.1], [-1.36, 0.3, -0.12], [-1.16, -0.1, 0.12], [-1.4, -0.52, -0.12], [-1.1, -0.74, 0.14], [-1.2, -1.14, -0.12], [-0.8, -1.2, 0.14], [-0.5, -1.46, -0.1], [-0.1, -1.34, 0.12], [0.3, -1.5, -0.1], [0.62, -1.24, 0.14], [1.12, -1.2, -0.12], [1.1, -0.76, 0.14], [1.4, -0.52, -0.12], [1.16, -0.1, 0.12], [1.36, 0.3, -0.12], [1.0, 0.56]],
      rootV: -0.84, cap: [[-1.06, -0.3], [-1.1, -0.74], [-0.86, -1.12], [-0.42, -1.32], [0.08, -1.36], [0.56, -1.28], [0.92, -1.06], [1.12, -0.74], [1.06, -0.3]],
      strands: [[0, 0, -1.08, 0.5, -0.1], [0, 0, -0.8, 0.06, -0.22], [0, 0, -0.5, -0.34, -0.2], [0, 0, -0.18, 0.02, -0.14], [0, 0, 0.14, -0.3, 0.16], [0, 0, 0.44, 0.3, 0.22], [0, 0, 0.76, 0.02, 0.22], [0, 0, 1.08, 0.5, 0.1]], dip: 0.36, hiArcs: [] };
    // ---------------------------------------------------------------- poses (facing screen-right)
''')

# ------------------------------------------------------------------ poses
rep('''      look: { head: -10, torso: -3 },
    };''', '''      look: { head: -10, torso: -3 },
      // sword poses (katana in the near hand)
      kamae: { torso: 6, head: -4, lL: -30, kL: 34, lR: 22, kR: 10, aR: -58, eR: -58, aL: -40, eL: -84, bR: -64, bL: -64 }, // blade held out in front, both hands
      drawn: { torso: 4, head: -4, aR: -18, eR: -30, bR: -40, aL: 8, eL: -8 }, // blade low at the side
      sweepBack: { torso: -18, head: 6, lL: -34, kL: 44, lR: 26, kR: 12, aR: 96, eR: 58, aL: 70, eL: 80, bR: 60, bL: 60 }, // wound up behind the shoulder
      sweep: { torso: 26, head: -14, lL: -56, kL: 70, lR: 34, kR: 16, aR: -112, eR: -6, aL: -86, eL: -40, bR: -80, bL: -80 }, // the cut, arms thrown forward
      kneel: { torso: 14, head: 16, lL: -88, kL: 92, lR: 12, kR: 98, aL: -44, eL: -44, aR: -58, eR: -32 }, // one knee down, both hands held out low
      bow: { torso: 34, head: 20, aL: 6, eL: -6, aR: -6, eR: 6 },
      pray: { torso: 10, head: 18, aL: -30, eL: -112, aR: 26, eR: 112 }, // hands together at the chest
      slapUp: { torso: -10, head: 2, aR: 150, eR: 40, aL: 8, eL: -8 }, slap: { torso: 18, head: -8, lL: -24, kL: 26, lR: 18, aR: -100, eR: -18, aL: 30, eL: -30 },
      ponUp: { torso: -6, head: -4, aR: -120, eR: -40, aL: 10, eL: -10 }, ponBelly: { torso: 6, head: 6, aR: -30, eR: 108, aL: 12, eL: -12 }, ponShoulder: { torso: 4, head: 2, aR: 40, eR: 98, aL: 12, eL: -12 }, ponBoth: { torso: -4, head: -8, aR: 40, eR: 98, aL: 30, eL: -108 }, // a drum demon striking his own drums
      threads: { torso: -4, head: -6, aL: -70, eL: -30, aR: -96, eR: -22 }, // both hands thrown forward, fingers spread
      crawl: { root: 78, drop: 232, torso: 6, head: -62, lL: -8, kL: 14, lR: 10, kR: 22, aL: -150, eL: -18, aR: -128, eR: -34 }, // face down on the ground, dragging forward
      reach: { torso: 22, head: 8, lL: -40, kL: 60, lR: 14, kR: 80, aR: -74, eR: -14, aL: -40, eL: -40 }, // leaning in, one hand held out
      stomp: { torso: 2, head: 14, lL: -34, kL: 40, lR: 6, kR: 2, aL: 6, eL: -6, aR: -6, eR: 6 }, // one foot planted forward on something low
    };''')

# ------------------------------------------------------------------ helpers
rep('''      path(p, d, fill, 4.2); if (shade) el("path", { d: `M${a * (1 - 2 * sh)},${a * 0.2} L${a - 1.5},0 L${b - 1.5},${L} L${b * (1 - 2 * sh)},${L - b * 0.2} Z`, fill: shade, opacity: 0.9 }, p); };''',
    '''      const P = path(p, d, fill, 4.2); if (shade) el("path", { d: `M${a * (1 - 2 * sh)},${a * 0.2} L${a - 1.5},0 L${b - 1.5},${L} L${b * (1 - 2 * sh)},${L - b * 0.2} Z`, fill: shade, opacity: 0.9 }, p); return P; };''')
rep('''
    function make(parent, name, x, y, s, at = 0) {''', r'''    // cloth: a plain colour, or { pat, a, b, c, size } → a repeating pattern that rides with the cloth it fills
    const SHADE = "rgba(10,8,20,0.26)";
    const cloth = (spec) => { if (!spec || typeof spec === "string") return spec; const id = "hp" + JSON.stringify(spec).replace(/[^a-zA-Z0-9]/g, ""); if (defs.querySelector("#" + id)) return `url(#${id})`;
      const s = spec.size || 26, p = el("pattern", { id, patternUnits: "userSpaceOnUse", width: 2 * s, height: 2 * s }, defs), dim = (w, h2) => { p.setAttribute("width", w.toFixed(2)); p.setAttribute("height", h2.toFixed(2)); el("rect", { width: w + 1, height: h2 + 1, fill: spec.a }, p); };
      const ln = (d, w = 2) => el("path", { d, fill: "none", stroke: spec.b, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, p), pg = (pts, f) => el("path", { d: "M" + pts.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" L") + " Z", fill: f, stroke: f, "stroke-width": 0.6 }, p);
      if (spec.pat === "check") { dim(2 * s, 2 * s); el("rect", { width: s, height: s, fill: spec.b }, p); el("rect", { x: s, y: s, width: s, height: s, fill: spec.b }, p); }
      else if (spec.pat === "cubes") { const r = s * 0.62, w = Math.sqrt(3) * r; dim(w, 3 * r); // tumbling blocks: three rhombi to a hexagon
        [[w / 2, r], [0, 2.5 * r], [w, 2.5 * r], [0, -0.5 * r], [w, -0.5 * r]].forEach(([cx, cy]) => { pg([[cx, cy], [cx - w / 2, cy - r / 2], [cx, cy - r], [cx + w / 2, cy - r / 2]], spec.b); pg([[cx, cy], [cx - w / 2, cy - r / 2], [cx - w / 2, cy + r / 2], [cx, cy + r]], spec.a); pg([[cx, cy], [cx + w / 2, cy - r / 2], [cx + w / 2, cy + r / 2], [cx, cy + r]], spec.c); }); }
      else if (spec.pat === "clouds") { dim(2.4 * s, 1.6 * s); const cl = (x0, y0, k) => el("path", { d: `M${x0},${y0} q${2 * k},${-7 * k} ${8 * k},${-3 * k} q${4 * k},${-8 * k} ${12 * k},${-2 * k} q${8 * k},${-2 * k} ${8 * k},${5 * k} z`, fill: spec.b }, p); cl(s * 0.2, s * 0.62, s / 26); cl(s * 1.36, s * 1.42, s / 26);
        if (spec.c) [0.84, 1.56].forEach((yy, i) => el("path", { d: `M${-0.3 * s * i},${yy * s} q${0.3 * s},${-0.14 * s} ${0.6 * s},0 t${0.6 * s},0 t${0.6 * s},0 t${0.6 * s},0 t${0.6 * s},0`, fill: "none", stroke: spec.c, "stroke-width": 2, "stroke-linecap": "round" }, p)); }
      else if (spec.pat === "asanoha") { const w = s, h2 = s * 1.732; dim(w, h2); ln(`M0,0 L${w / 2},${h2 / 2} L${w},0 M0,${h2} L${w / 2},${h2 / 2} L${w},${h2} M0,${h2 / 2} H${w} M${w / 2},0 V${h2} M0,0 V${h2} M${w},0 V${h2}`, 1.5); }
      else if (spec.pat === "web") { const w = s * 3.2; dim(w, w); const c0 = w / 2; let d = ""; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; d += `M${c0},${c0} L${(c0 + Math.cos(a) * w).toFixed(1)},${(c0 + Math.sin(a) * w).toFixed(1)} `; }
        [0.16, 0.3, 0.44].forEach((rr) => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, b = a + Math.PI / 4, R = rr * w, m = a + Math.PI / 8; d += `M${(c0 + Math.cos(a) * R).toFixed(1)},${(c0 + Math.sin(a) * R).toFixed(1)} Q${(c0 + Math.cos(m) * R * 0.8).toFixed(1)},${(c0 + Math.sin(m) * R * 0.8).toFixed(1)} ${(c0 + Math.cos(b) * R).toFixed(1)},${(c0 + Math.sin(b) * R).toFixed(1)} `; } }); ln(d, 1.6); }
      return `url(#${id})`; };

    function make(parent, name, x, y, s, at = 0) {''')

# ------------------------------------------------------------------ layers
rep('''      const Lcape = G(body), LarmF = G(body), LlegF = G(body), LlegN = G(body), Ltorso = G(body), Lneck = G(body), Lhead = G(body), LneckF = G(body), LarmN = G(body);''',
    '''      const Lback = G(body), Lhair = G(body), Lcape = G(body), LarmF = G(body), LlegF = G(body), LlegN = G(body), Lskirt = G(body), Ltorso = G(body), Lneck = G(body), Lhead = G(body), LneckF = G(body), LarmN = G(body);
      // a tsuzumi drumhead set into the body (Kyogai): lacquer rim, skin, cords
      const drum = (p, cx, cy, rx, ry, rot = 0) => { const g2 = G(p, { transform: `translate(${cx},${cy}) rotate(${rot})` }), dm = c.drums; let cd = ""; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 + 0.3; cd += `M${(Math.cos(a) * (rx + 2)).toFixed(1)},${(Math.sin(a) * (ry + 2)).toFixed(1)} L${(Math.cos(a) * (rx + 9)).toFixed(1)},${(Math.sin(a) * (ry + 9)).toFixed(1)} `; }
        el("path", { d: cd, stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, g2); el("path", { d: cd, stroke: dm.cord, "stroke-width": 3, "stroke-linecap": "round" }, g2);
        el("ellipse", { rx: rx + 4, ry: ry + 4, fill: dm.rim, stroke: INK, "stroke-width": 3 }, g2); el("ellipse", { rx, ry, fill: dm.skin }, g2); el("ellipse", { rx: rx * 0.56, ry: ry * 0.56, fill: "none", stroke: dm.ring || "#BDAE8A", "stroke-width": 2 }, g2); el("path", { d: `M${rx * 0.2},${-ry * 0.8} Q${rx * 0.9},${-ry * 0.4} ${rx * 0.8},${ry * 0.3}`, fill: "none", stroke: "#fff", "stroke-width": 2.4, "stroke-linecap": "round", opacity: 0.7 }, g2); return g2; };''')

# ------------------------------------------------------------------ legs: hakama trousers, leg wraps, sandals
rep('''      const mkLeg = (p, d) => { const th = G(p), sh = G(th); seg(th, 146, 40, 31, c.pants, c.pantsSh);''',
    '''      const mkLeg = (p, d) => { const th = G(p), sh = G(th), bg = c.baggy; seg(th, 146, bg ? 54 : 40, bg ? 50 : 31, c.pants, c.pantsSh);
        if (c.drums) drum(th, d * 4, 62, 15, 21, d * 8);''')
rep('''        sh.setAttribute("transform", "translate(0,146)"); el("circle", { cx: 0, cy: 0, r: 15.5, fill: c.pants }, th);
        seg(sh, 140, 31, 22, c.shorts ? c.skin : c.pants, c.shorts ? c.skinSh : c.pantsSh); if (c.shorts)''',
    '''        sh.setAttribute("transform", "translate(0,146)"); el("circle", { cx: 0, cy: 0, r: bg ? 25 : 15.5, fill: c.pants }, th);
        if (!bg || !c.wraps) seg(sh, 140, 31, 22, bg || c.shorts || c.bareShin ? c.skin : c.pants, bg || c.shorts || c.bareShin ? c.skinSh : c.pantsSh); if (c.shorts)''')
rep('''        if (c.boot) { path(sh, "M-17,4 L17,4 L13,140 Q0,150 -13,140 Z", c.boot, 4.2);''',
    '''        if (c.wraps) { const y0 = bg ? 62 : 34; path(sh, `M-16,${y0} L16,${y0} L12,140 Q0,146 -12,140 Z`, c.wraps, 4); for (let yy = y0 + 16; yy < 134; yy += 17) el("path", { d: `M${-14 + (yy - y0) * 0.03},${yy + 5} L${14 - (yy - y0) * 0.03},${yy - 5}`, stroke: c.wrapLine || "#B9B4A6", "stroke-width": 2.4, "stroke-linecap": "round" }, sh); el("path", { d: `M9,${y0 + 4} L7,137`, stroke: "rgba(10,8,20,0.16)", "stroke-width": 6, "stroke-linecap": "round" }, sh); }
        if (bg) { path(sh, "M-25,-6 Q-32,44 -15,74 L15,74 Q32,44 25,-6 Z", c.pants, 4.2); el("path", { d: "M11,2 Q22,42 9,70 L15,72 Q31,44 24,-2 Z", fill: c.pantsSh, opacity: 0.9 }, sh); el("path", { d: "M-9,8 Q-13,42 -7,68 M3,12 Q5,42 1,68", fill: "none", stroke: c.pantsSh, "stroke-width": 2.5, "stroke-linecap": "round" }, sh); }
        if (c.boot) { path(sh, "M-17,4 L17,4 L13,140 Q0,150 -13,140 Z", c.boot, 4.2);''')
rep('''        const foot = G(sh, { transform: "translate(0,140)" }); path(foot, "M-12,-6 L14,-6 Q30,-2 34,10 L34,16 L-14,16 Q-17,4 -12,-6 Z", c.boot || c.shoe || "#333", 4); el("path", { d: "M-14,16 H34", stroke: c.bootSh || c.sole || "#222", "stroke-width": 5 }, foot);''',
    '''        const foot = G(sh, { transform: "translate(0,140)" });
        if (c.zori) { path(foot, "M-12,-6 L12,-6 Q27,-2 33,8 L33,11 L-14,11 Q-17,2 -12,-6 Z", c.zori.tabi || c.skin, 3.8); path(foot, "M-17,11 H37 Q40,15 36,18 H-16 Q-20,15 -17,11 Z", c.zori.sole, 3.2); el("path", { d: "M2,-5 L21,7 M2,-5 L4,9", fill: "none", stroke: c.zori.strap, "stroke-width": 4.5, "stroke-linecap": "round" }, foot); }
        else if (c.barefoot) { path(foot, "M-12,-6 L12,-6 Q27,-1 34,9 Q37,16 30,17 L-14,17 Q-17,4 -12,-6 Z", c.skin, 3.8); el("path", { d: "M21,10 v6 M26,10.5 v5.5 M30.5,12 v4", stroke: c.skinSh, "stroke-width": 2, "stroke-linecap": "round" }, foot); }
        else { path(foot, "M-12,-6 L14,-6 Q30,-2 34,10 L34,16 L-14,16 Q-17,4 -12,-6 Z", c.boot || c.shoe || "#333", 4); el("path", { d: "M-14,16 H34", stroke: c.bootSh || c.sole || "#222", "stroke-width": 5 }, foot); }''')

# ------------------------------------------------------------------ torso: no base shirt under a long robe; new outfits; haori; box; scabbard
rep('''      path(tG, torsoD, c.shirt, 4.5); el("path", { d: `M${hw * 0.5},-176''', '''      const robed = c.outfit === "kimono" && c.robe;
      if (!robed) path(tG, torsoD, c.shirt, 4.5); if (!robed) el("path", { d: `M${hw * 0.5},-176''')
rep('''      // ---------- neck, scarf / cravat
''', r'''      if (c.outfit === "corps") { // Demon Slayer Corps uniform: dark closed jacket, standing collar, white belt, hakama trousers
        path(tG, `M${-hw - 8},-14 L${hw + 8},-14 L${hw + 10},22 Q0,34 ${-hw - 10},22 Z`, c.pants, 4.2); el("path", { d: "M-15,-8 L-19,24 M15,-8 L19,24 M0,-8 V27", stroke: c.pantsSh, "stroke-width": 3, "stroke-linecap": "round" }, tG);
        path(tG, `M${-hw - 6},-10 L${-hw - 2},-40 Q${-sw + 12},-110 ${-sw + 2},-150 Q${-sw},-178 ${-sw + 18},-182 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 2},-40 L${hw + 6},-10 Z`, c.jacket, 4.5);
        el("path", { d: `M${hw * 0.45},-180 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 2},-40 L${hw + 6},-10 L${hw * 0.5},-10 Z`, fill: c.jacketSh, opacity: 0.85 }, tG);
        el("path", { d: "M0,-176 V-36", stroke: "#0B0A0E", "stroke-width": 3 }, tG); [-152, -120, -88, -58].forEach((yy) => el("circle", { cx: 0, cy: yy, r: 5.5, fill: c.button, stroke: INK, "stroke-width": 2.2 }, tG));
        path(tG, `M${-hw - 6},-36 L${hw + 6},-36 L${hw + 7},-12 L${-hw - 7},-12 Z`, c.belt, 3.8); path(tG, "M-11,-35 h22 v22 h-22 z", c.buckle || "#C9CED4", 3); el("path", { d: "M-5,-24 h10", stroke: INK, "stroke-width": 2.4 }, tG); }
      if (c.outfit === "kimono") { // wrap-front robe (the wearer's left panel on top), under-collar, obi; a long skirt is rebuilt each frame so it follows the legs
        const kf = cloth(c.top), yb = robed ? -16 : 22, kd = `M${-hw - 6},${yb} L${-hw - 2},-40 Q${-sw + 12},-110 ${-sw + 2},-150 Q${-sw},-178 ${-sw + 18},-182 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 2},-40 L${hw + 6},${yb} ${robed ? "" : `Q0,${yb + 10} ${-hw - 6},${yb}`} Z`;
        path(tG, kd, kf, 4.5); el("path", { d: `M${hw * 0.45},-180 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 2},-40 L${hw + 6},${yb} L${hw * 0.5},${yb} Z`, fill: c.topSh || SHADE, opacity: 0.85 }, tG);
        path(tG, "M-20,-186 L20,-186 L2,-128 Z", c.skin, 3); path(tG, "M-27,-184 L-17,-188 L7,-124 L-2,-115 Z", c.inner || "#F4F1EA", 3); path(tG, "M27,-184 L17,-188 L-9,-120 L0,-111 Z", c.inner || "#F4F1EA", 3);
        path(tG, "M-35,-182 L-24,-187 L15,-96 L4,-87 Z", cloth(c.band) || kf, 3.4); path(tG, `M35,-182 L24,-187 L${-hw * 0.72},-62 L${-hw * 0.36},-55 Z`, cloth(c.band) || kf, 3.4);
        if (c.obi) { path(tG, `M${-hw - 6},-66 L${hw + 6},-66 L${hw + 8},-14 L${-hw - 8},-14 Z`, cloth(c.obi), 4); el("path", { d: `M${hw * 0.5},-66 L${hw + 6},-66 L${hw + 8},-14 L${hw * 0.55},-14 Z`, fill: SHADE }, tG);
          if (c.obiTop) path(tG, `M${-hw - 5},-73 L${hw + 5},-73 L${hw + 6},-62 L${-hw - 6},-62 Z`, c.obiTop, 3); if (c.obiCord) { el("path", { d: `M${-hw - 7},-40 L${hw + 7},-40`, stroke: INK, "stroke-width": 8.5 }, tG); el("path", { d: `M${-hw - 6},-40 L${hw + 6},-40`, stroke: c.obiCord, "stroke-width": 4.5 }, tG); } } }
      if (c.outfit === "bare") { // bare torso over trousers with a sash
        path(tG, `M${-hw - 8},-24 L${hw + 8},-24 L${hw + 10},22 Q0,34 ${-hw - 10},22 Z`, c.pants, 4.2); if (c.panel) path(tG, "M-16,-16 L16,-16 L19,60 Q0,68 -19,60 Z", c.panel, 3.6);
        if (c.sash) { path(tG, `M${-hw - 8},-36 L${hw + 8},-36 L${hw + 9},-13 L${-hw - 9},-13 Z`, c.sash, 3.8); if (c.rope) el("path", { d: [-0.84, -0.5, -0.17, 0.17, 0.5, 0.84].map((k2) => `M${(k2 * hw - 6).toFixed(1)},-15 L${(k2 * hw + 6).toFixed(1)},-34`).join(" "), fill: "none", stroke: INK, "stroke-width": 2.4, "stroke-linecap": "round", opacity: 0.75 }, tG); }
        el("path", { d: `M${-sw + 22},-114 Q${-sw * 0.4},-98 -4,-114 M4,-114 Q${sw * 0.4},-98 ${sw - 22},-114 M0,-152 V-62 M-20,-84 Q0,-78 20,-84 M-18,-58 Q0,-52 18,-58`, fill: "none", stroke: c.skinSh, "stroke-width": 3, "stroke-linecap": "round" }, tG); if (c.drums) drum(tG, 0, -72, 23, 23, 0); }
      // the kimono skirt (between the legs and the torso), rebuilt each frame
      const skirtP = robed ? path(Lskirt, "", cloth(c.skirt || c.top), 4.5) : null, skirtS = robed ? el("path", { d: "", fill: c.topSh || SHADE }, Lskirt) : null, skirtL = robed ? el("path", { d: "", fill: "none", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, Lskirt) : null;
      // haori (open coat): the back panel hangs behind the legs, the two front panels and the sleeves are rebuilt each frame.
      // Index 1 (+x) is the character's own left while the body is not mirrored.
      const hao = c.haori ? { L: cloth(c.haori.left || c.haori.fill), R: cloth(c.haori.right || c.haori.fill) } : null;
      const haoBack = hao ? path(Lback, "", hao.R, 4.5) : null, haoBackSh = hao ? el("path", { d: "", fill: "rgba(10,8,20,0.36)" }, Lback) : null;
      const haoP = hao ? [path(tG, "", hao.R, 4.5), path(tG, "", hao.L, 4.5)] : null, haoB = hao && c.haori.band ? [path(tG, "", c.haori.band, 2.6), path(tG, "", c.haori.band, 2.6)] : null, haoS = hao ? el("path", { d: "", fill: SHADE }, tG) : null;
      if (c.box) { const bx = G(Lback); path(bx, `M${-sw - 42},-206 L${-sw + 36},-206 L${-sw + 36},-28 L${-sw - 42},-28 Z`, c.box, 4.5); el("path", { d: `M${-sw - 42},-206 L${-sw - 24},-206 L${-sw - 24},-28 L${-sw - 42},-28 Z`, fill: "rgba(10,8,20,0.22)" }, bx); el("path", { d: `M${-sw - 42},-178 H${-sw + 36} M${-sw - 42},-56 H${-sw + 36}`, stroke: INK, "stroke-width": 3 }, bx);
        [-1, 1].forEach((d) => { const sd = `M${d * (sw - 24)},-184 Q${d * (sw - 6)},-142 ${d * (sw - 18)},-100`; el("path", { d: sd, fill: "none", stroke: INK, "stroke-width": 12, "stroke-linecap": "round" }, tG); el("path", { d: sd, fill: "none", stroke: "#6E4A2E", "stroke-width": 7, "stroke-linecap": "round" }, tG); }); }
      const saya = c.katana ? G(Lback, { transform: `translate(${hw + 4},-30) rotate(70)` }) : null; let sayaHilt = null;
      if (saya) { const kt = c.katana; path(saya, "M-7,0 L7,0 L5,170 Q0,180 -5,170 Z", kt.saya || "#1B1B1F", 3.6); el("path", { d: "M3,8 L2,162", stroke: "rgba(255,255,255,0.22)", "stroke-width": 3 }, saya);
        sayaHilt = G(tG, { transform: `translate(${hw - 2},-28) rotate(70)` }); path(sayaHilt, "M-5.5,-52 h11 v50 h-11 z", kt.grip || "#2A2A2E", 3); el("path", { d: "M-5,-44 L5,-36 M-5,-32 L5,-24 M-5,-20 L5,-12", stroke: kt.wrap || "#E8E4DA", "stroke-width": 2 }, sayaHilt); path(sayaHilt, "M-14,-5 h28 v7 h-28 z", kt.guard || "#1B1B1F", 3); }
      const lhP = c.longHair ? path(Lhair, "", grad(uid + "lh", c.longHair.stops), 4.5) : null;
      // ---------- neck, scarf / cravat
''')
rep('''      if (c.funnelHood) { path(LneckF,''', '''      if (c.outfit === "bare") { el("path", { d: "M-12.5,-190 L12.5,-190 L20,-168 L-20,-168 Z", fill: c.skin }, Lneck); el("path", { d: "M-14,-190 Q-22,-180 -40,-177 M14,-190 Q22,-180 40,-177 M-34,-166 Q-16,-160 -4,-166 M4,-166 Q16,-160 34,-166", fill: "none", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, Lneck); }
      if (c.outfit === "corps") { path(Lneck, "M-24,-199 L-5,-196 L0,-188 L5,-196 L24,-199 L28,-172 Q0,-164 -28,-172 Z", c.collar, 4.2); el("path", { d: "M0,-188 V-170", stroke: "#0B0A0E", "stroke-width": 2.6 }, Lneck); el("path", { d: "M-22,-195 L-6,-192 M22,-195 L6,-192", stroke: c.collarTrim || "#F4F1EA", "stroke-width": 2.6, "stroke-linecap": "round" }, Lneck); }
      if (c.funnelHood) { path(LneckF,''')

# ------------------------------------------------------------------ arms: wide sleeves, katana
rep('''      const mkArm = (p, d) => { const ua = G(p), fa = G(ua), hd = G(fa); seg(ua, 104, 31, 25, c.jacket || c.shirt, c.jacketSh || c.shirtSh);
        fa.setAttribute("transform", "translate(0,104)"); el("circle", { r: 13, fill: c.jacket || c.shirt }, fa); seg(fa, 96, 25, 20,''',
    '''      const mkArm = (p, d) => { const ua = G(p), fa = G(ua), hd = G(fa), wide = hao ? (d > 0 ? hao.L : hao.R) : c.sleeve ? cloth(c.sleeve) : null, bkk = c.bulk || 1;
        const uaP = seg(ua, 104, wide ? 40 : 31 * bkk, wide ? 40 : 25 * bkk, wide || c.jacket || c.shirt, wide ? SHADE : (c.jacketSh || c.shirtSh)); if (c.drums) drum(ua, d * 9, 4, 14, 20, d * 14);
        fa.setAttribute("transform", "translate(0,104)"); const elb = el("circle", { r: wide ? 19 : 13 * bkk, fill: wide || c.jacket || c.shirt }, fa); seg(fa, 96, 25 * bkk, 20 * bkk,''')
rep('''        if (c.outfit === "scout") el("path", { d: "M-10,92 L10,92", stroke: c.jacketSh, "stroke-width": 7 }, fa);''',
    '''        if (c.outfit === "scout") el("path", { d: "M-10,92 L10,92", stroke: c.jacketSh, "stroke-width": 7 }, fa);
        const slv = wide ? path(fa, "", wide, 4.2) : null, slvSh = wide ? el("path", { d: "", fill: SHADE }, fa) : null;''')
rep('''        hs.grip = G(hd); const bl = G(hs.grip); // handle + blade (rotates by bL/bR)
        path(bl, "M-5,-6 h10 v20 h-10 z", "#4A4F57", 3); const bd = G(bl); path(bd, "M-6,12 L6,12 L5,196 L-1,206 L-5,196 Z", "#DCE2E8", 3.2); el("path", { d: "M2,16 L1.6,194", stroke: "#FFFFFF", "stroke-width": 2.5 }, bd); el("path", { d: "M-6,60 h12 M-6,110 h12 M-6,160 h12", stroke: "#AEB6BF", "stroke-width": 1.6 }, bd);''',
    '''        hs.grip = G(hd); const bl = G(hs.grip), bd = G(bl); // handle + blade (rotates by bL/bR)
        if (c.katana) { if (d > 0) { const kt = c.katana; path(bl, "M-5.5,-42 h11 v56 h-11 z", kt.grip || "#2A2A2E", 3); el("path", { d: "M-5,-34 L5,-26 M-5,-22 L5,-14 M-5,-10 L5,-2", stroke: kt.wrap || "#E8E4DA", "stroke-width": 2 }, bl);
            path(bd, "M-6.5,16 L6.5,16 Q12,120 6.5,208 L1,224 Q-9,120 -6.5,16 Z", kt.blade, 3.2); el("path", { d: "M-4.2,20 Q-6.6,120 0.6,216", fill: "none", stroke: kt.edge || "#C9CED4", "stroke-width": 3.4 }, bd); path(bl, "M-15,10 h30 v7 h-30 z", kt.guard || "#1B1B1F", 3); } }
        else { path(bl, "M-5,-6 h10 v20 h-10 z", "#4A4F57", 3); path(bd, "M-6,12 L6,12 L5,196 L-1,206 L-5,196 Z", "#DCE2E8", 3.2); el("path", { d: "M2,16 L1.6,194", stroke: "#FFFFFF", "stroke-width": 2.5 }, bd); el("path", { d: "M-6,60 h12 M-6,110 h12 M-6,160 h12", stroke: "#AEB6BF", "stroke-width": 1.6 }, bd); }''')
rep('''        return { ua, fa, hs, bl, bd, d, hd }; };''', '''        return { ua, fa, hs, bl, bd, d, hd, slv, slvSh, uaP, elb }; };''')

# ------------------------------------------------------------------ head parts
rep('''      const parts = { back: path(hBack, "", c.backCol || c.hairSh, 4.5),''',
    '''      const earG = c.earrings ? [-1, 1].map(() => { const g2 = G(hFace); el("path", { d: "M0,0 V8", stroke: INK, "stroke-width": 2 }, g2); path(g2, "M-8,8 h16 v33 h-16 z", "#F6F2E8", 2.6); el("circle", { cx: 0, cy: 18, r: 5, fill: "#D2352E" }, g2); el("path", { d: "M-5,28 h10 M-5,32.5 h10 M-5,37 h10", stroke: "#3A2A2A", "stroke-width": 1.6 }, g2); return g2; }) : null;
      const parts = { back: path(hBack, "", c.backGrad ? grad(uid + "bk", c.backGrad) : (c.backCol || c.hairSh), 4.5),''')
rep('''"stroke-width": 9, "stroke-linecap": "round", "stroke-dasharray": "26 10", opacity: 0.95 }, hFront));''', '''"stroke-width": c.hiW || 9, "stroke-linecap": "round", "stroke-dasharray": "26 10", opacity: c.hiOp || 0.95 }, hFront));''')
rep('''      parts.shadeJaw = el("path", { d: "", fill: c.skinSh, opacity: 0.8, "clip-path": `url(#${clipId})` }, hFace);''',
    '''      parts.shadeJaw = el("path", { d: "", fill: c.skinSh, opacity: 0.8, "clip-path": `url(#${clipId})` }, hFace);
      const scarP = c.scar ? el("path", { d: "", fill: c.scar.col, stroke: c.scar.line || "#451E1E", "stroke-width": 1.6, "clip-path": `url(#${clipId})` }, hFace) : null, dotsP = c.dots ? el("path", { d: "", fill: c.dots.col, "clip-path": `url(#${clipId})` }, hFace) : null,
        fmP = c.fmarks ? el("path", { d: "", fill: "none", stroke: c.fmarks.col, "stroke-width": c.fmarks.w || 3, "stroke-linecap": "round", "stroke-linejoin": "round", "clip-path": `url(#${clipId})` }, hFace) : null;''')
rep('''        const white = el("path", { d: "", fill: "#FFFFFF" }, g), ig = G(g, { "clip-path": `url(#${id})` });''',
    '''        const white = el("path", { d: "", fill: c.eye.sclera || "#FFFFFF" }, g), ig = G(g, { "clip-path": `url(#${id})` });''')
rep('''pupil = el("ellipse", { fill: "#101014" }, ig)''', '''pupil = el("ellipse", { fill: c.eye.pupil || "#101014" }, ig)''')
rep('''shB = el("path", { d: "", fill: "none", stroke: INK, "stroke-width": 3 }, shades);''',
    '''shB = el("path", { d: "", fill: "none", stroke: INK, "stroke-width": 3 }, shades);
      // Nezuko's bamboo muzzle; Urokodaki's tengu mask
      const muz = G(hFace, { style: "display:none" }), muzS = el("path", { d: "", fill: "none", stroke: "#C8443E", "stroke-width": 5, "stroke-linecap": "round" }, muz), muzT = path(muz, "", "#8DA86A", 3.4), muzN = el("path", { d: "", fill: "none", stroke: "#4E7A3C", "stroke-width": 2.4, "stroke-linecap": "round" }, muz);
      const ten = G(hFace, { style: "display:none" }), tenF = path(ten, "", "#A8303F", 4.6), tenSh = el("path", { d: "", fill: "#6E1826", opacity: 0.6, "clip-path": `url(#${clipId})` }, ten), tenE = el("path", { d: "", fill: "#F2D24A", stroke: INK, "stroke-width": 2.6, "stroke-linejoin": "round" }, ten), tenB = el("path", { d: "", fill: "#17171B" }, ten), tenM = el("path", { d: "", fill: "none", stroke: INK, "stroke-width": 3.4, "stroke-linecap": "round" }, ten), tenN = path(ten, "", "#B63A48", 4.2);''')
rep('''      parts.frontSh = el("path", { d: "", fill: "none", stroke: INK, "stroke-width": 2.4, "stroke-linecap": "round", opacity: 0.55 }, hFront);''',
    '''      parts.frontSh = el("path", { d: "", fill: "none", stroke: INK, "stroke-width": 2.4, "stroke-linecap": "round", opacity: 0.55 }, hFront);
      // the warding (fox) mask worn at the side of the head; a hair ribbon
      const mkFox = (fox) => { const RD = "#B5282C"; path(fox, "M-30,-22 L-22,-46 L-8,-28 Q0,-31 8,-28 L22,-46 L30,-22 Q34,6 14,26 Q0,36 -14,26 Q-34,6 -30,-22 Z", "#F6F3EC", 3.8); el("path", { d: "M-24,-39 L-21,-30 L-15,-32 Z M24,-39 L21,-30 L15,-32 Z", fill: RD }, fox);
        el("path", { d: "M-20,-3 Q-12,-13 -4,-2 Q-12,2 -20,-3 Z M4,-2 Q12,-13 20,-3 Q12,2 4,-2 Z", fill: "#17171B", stroke: RD, "stroke-width": 2.8, "stroke-linejoin": "round" }, fox); el("path", { d: "M-3,11 L3,11 L0,16 Z", fill: INK }, fox);
        el("path", { d: "M-8,21 Q0,25 8,21", fill: "none", stroke: INK, "stroke-width": 2.2, "stroke-linecap": "round" }, fox); el("circle", { cx: -12, cy: 20, r: 2.8, fill: RD }, fox); el("circle", { cx: 12, cy: 20, r: 2.8, fill: RD }, fox);
        el("path", { d: "M-18,-15 Q-8,-21 2,-18", fill: "none", stroke: RD, "stroke-width": 2.8, "stroke-dasharray": "4 4.5", "stroke-linecap": "round" }, fox);
        el("circle", { cx: 14, cy: -19, r: 5, fill: RD }, fox); el("path", { d: "M14,-27 v-3 M20.5,-24 l2.4,-2 M22.5,-18 l3,0.4 M7.5,-24 l-2.2,-2.2", stroke: RD, "stroke-width": 1.9, "stroke-linecap": "round" }, fox); return fox; };
      const fox = mkFox(G(hFront, { style: "display:none" })), foxB = mkFox(G(hBack, { style: "display:none" })); hBack.insertBefore(foxB, hBack.firstChild);
      const rib = c.ribbon ? path(hFront, "", c.ribbon, 3) : null;''')

# ------------------------------------------------------------------ drawHead
rep('''      const drawHead = (tn, ex, talkO, blink, crying, acc, marks) => {''', '''      const drawHead = (tn, ex, talkO, blink, crying, acc, marks, mir, sway) => {''')
rep('''          parts.earL.setAttribute("d", ear(-1)); parts.earR.setAttribute("d", ear(1)); parts.earL.style.display = T < -0.35 ? "none" : "inline"; parts.earR.style.display = T > 0.35 ? "none" : "inline"; }''',
    '''          parts.earL.setAttribute("d", ear(-1)); parts.earR.setAttribute("d", ear(1)); parts.earL.style.display = T < -0.35 ? "none" : "inline"; parts.earR.style.display = T > 0.35 ? "none" : "inline"; }
        if (earG) earG.forEach((g2, i) => { const d = i ? 1 : -1, far = d * T > 0.45, [ex2, ey2] = UF(d * 0.99, 0.3); g2.style.display = far ? "none" : "inline"; g2.setAttribute("transform", `translate(${(ex2 + d * 0.1 * K).toFixed(1)},${ey2.toFixed(1)}) rotate(${((sway || 0) * (0.7 + 0.3 * i)).toFixed(1)})`); });
        if (scarP) { const sd = mir ? -1 : 1, [sx0, sy0] = UF(sd * c.scar.u, c.scar.v), k = K * c.scar.size, n = (v) => v.toFixed(1); // on his own left forehead
          scarP.setAttribute("d", `M${n(sx0 - k)},${n(sy0 - k * 0.3)} q${n(k * 0.5)},${n(-k * 0.9)} ${n(k * 1.3)},${n(-k * 0.5)} q${n(k * 0.9)},${n(k * 0.5)} ${n(k * 0.5)},${n(k * 1.2)} q${n(-k * 0.6)},${n(k * 0.7)} ${n(-k * 1.3)},${n(k * 0.3)} q${n(-k * 0.9)},${n(-k * 0.3)} ${n(-k * 0.5)},${n(-k * 1.0)} z`); }
        if (dotsP) { let dd = ""; c.dots.at.forEach(([u, v, r]) => { (c.dots.sym === false ? [mir ? -1 : 1] : [-1, 1]).forEach((d) => { const [dx, dy] = UF(d * u, v), rr = r * K; dd += `M${(dx - rr).toFixed(1)},${dy.toFixed(1)} a${rr},${rr} 0 1,0 ${2 * rr},0 a${rr},${rr} 0 1,0 ${-2 * rr},0 `; }); }); dotsP.setAttribute("d", dd); }
        if (fmP) fmP.setAttribute("d", c.fmarks.lines.map((l2) => [-1, 1].map((d) => "M" + l2.map(([u, v]) => UF(d * u, v).map((n2) => n2.toFixed(1)).join(",")).join(" L")).join(" ")).join(" "));
        if (rib) { const sd = mir ? -1 : 1, [rx0, ry0] = UH(sd * c.ribbonAt[0], c.ribbonAt[1]); rib.setAttribute("d", `M${rx0.toFixed(1)},${ry0.toFixed(1)} l-14,-9 l2,19 Z M${rx0.toFixed(1)},${ry0.toFixed(1)} l14,-9 l-2,19 Z M${(rx0 - 4).toFixed(1)},${(ry0 - 4).toFixed(1)} h8 v8 h-8 z`); }''')
rep('''q.pupil.setAttribute("rx", rx * K * 0.42);''', '''q.pupil.setAttribute("rx", rx * K * (e.slit ? 0.15 : 0.42));''')
rep('''        marksG.style.display = marks ? "inline" : "none";''',
    '''        muz.style.display = acc === "muzzle" ? "inline" : "none"; ten.style.display = acc === "tengu" ? "inline" : "none"; fox.style.display = acc === "fox" && mir ? "inline" : "none"; foxB.style.display = acc === "fox" && !mir ? "inline" : "none";
        if (acc === "muzzle") { const [mx0, my0] = U(wf(0, 0.68), 0.68), wv = 0.36 * K * (1 - 0.2 * Math.abs(T)), hh = 0.105 * K; mouth.setAttribute("d", ""); teeth.setAttribute("d", ""); tongue.setAttribute("d", "");
          muzS.setAttribute("d", `M${UF(-0.93, 0.44)} L${(mx0 - wv).toFixed(1)},${my0.toFixed(1)} M${(mx0 + wv).toFixed(1)},${my0.toFixed(1)} L${UF(0.93, 0.44)}`);
          muzT.setAttribute("d", `M${mx0 - wv},${my0 - hh} L${mx0 + wv},${my0 - hh} Q${mx0 + wv + hh},${my0} ${mx0 + wv},${my0 + hh} L${mx0 - wv},${my0 + hh} Q${mx0 - wv - hh},${my0} ${mx0 - wv},${my0 - hh} Z`);
          muzN.setAttribute("d", `M${mx0 - wv * 0.36},${my0 - hh} v${2 * hh} M${mx0 + wv * 0.36},${my0 - hh} v${2 * hh} M${mx0 - wv * 0.92},${my0 - hh * 0.35} h${wv * 0.34}`); }
        if (acc === "tengu") { eyes.forEach((q) => q.g.style.display = "none"); brows.forEach((b2) => b2.style.display = "none"); nose.setAttribute("d", ""); mouth.setAttribute("d", ""); teeth.setAttribute("d", ""); tongue.setAttribute("d", "");
          tenF.setAttribute("d", faceD); tenSh.setAttribute("d", `M${UF(0.34, -1.2)} Q${UF(0.66, 0)} ${UF(0.24, 1.1)} L${UF(1.2, 1.1)} L${UF(1.2, -1.2)} Z`);
          let ed = "", bdw = ""; [-1, 1].forEach((d) => { const far = d * T > 0, k2 = far ? 1 - 0.4 * Math.abs(T) : 1, u = wf(d * 0.4, 0.02);
            ed += `M${U(u - d * 0.2 * k2, 0.1)} Q${U(u, -0.06)} ${U(u + d * 0.22 * k2, -0.02)} Q${U(u, 0.16)} ${U(u - d * 0.2 * k2, 0.1)} Z `;
            bdw += `M${U(u - d * 0.26 * k2, -0.08)} Q${U(u, -0.34)} ${U(u + d * 0.34 * k2, -0.3)} L${U(u + d * 0.3 * k2, -0.16)} Q${U(u, -0.2)} ${U(u - d * 0.22 * k2, 0.0)} Z `; });
          tenE.setAttribute("d", ed); tenB.setAttribute("d", bdw); tenM.setAttribute("d", `M${U(mx - 0.26, 0.76)} Q${U(mx, 0.6)} ${U(mx + 0.26, 0.76)}`);
          const nl = 0.22 + 1.05 * Math.abs(T), [n0x, n0y] = U(wf(0, 0.3), 0.3), nxk = n0x + nl * K, r0 = 0.15 * K, up = nl * 5;
          tenN.setAttribute("d", `M${n0x},${n0y - r0} L${nxk - r0 * 0.6},${n0y - r0 * 0.9 - up} Q${nxk + r0 * 0.9},${n0y - up} ${nxk - r0 * 0.6},${n0y + r0 * 0.7 - up} L${n0x},${n0y + r0} Q${n0x - r0 * 1.1},${n0y} ${n0x},${n0y - r0} Z`); }
        if (acc === "fox") { const [fx0, fy0] = UH(-0.74, -0.74), [bx0, by0] = UH(0.5, -1.16); fox.setAttribute("transform", `translate(${fx0.toFixed(1)},${fy0.toFixed(1)}) rotate(-24) scale(${(0.9 - 0.2 * Math.abs(T)).toFixed(2)},0.9)`);
          foxB.setAttribute("transform", `translate(${bx0.toFixed(1)},${by0.toFixed(1)}) rotate(16) scale(0.8,0.9)`); }
        marksG.style.display = marks ? "inline" : "none";''')

# ------------------------------------------------------------------ API + update
rep('''        blades(t, on) { blade.push([t, on]); blade.sort((a, b) => a[0] - b[0]); if (on) h.hands(t, "grip", "grip"); return h; },''',
    '''        blades(t, on) { blade.push([t, on]); blade.sort((a, b) => a[0] - b[0]); if (on) h.hands(t, "grip", "grip"); return h; },
        sword(t, on, two) { blade.push([t, on]); blade.sort((a, b) => a[0] - b[0]); h.hands(t, on && two ? "grip" : "relax", on ? "grip" : "relax"); return h; },''')
rep('''      let lastSide = null;''', '''      let lastSide = null, lastMir = null;''')
rep('''        legs.forEach((lg, i) => { const a = i ? q.lR : q.lL, k = i ? q.kR : q.kL; tr(lg.th, (i ? 1 : -1) * c.hw * 0.52 * sq, 4, a); tr(lg.sh, 0, 146, k); });''',
    '''        legs.forEach((lg, i) => { const a = i ? q.lR : q.lL, k = i ? q.kR : q.kL; tr(lg.th, (i ? 1 : -1) * c.hw * 0.52 * sq, 4, a); tr(lg.sh, 0, 146, k); });
        const n1 = (v) => v.toFixed(1), flow = clamp(Math.abs(vel) / 700 + q.cape, 0, 1.3);
        if (skirtP) { // the hem follows both legs
          const pt = (i) => { const a = (i ? q.lR : q.lL) * Math.PI / 180, k = a + (i ? q.kR : q.kL) * Math.PI / 180, hx0 = (i ? 1 : -1) * c.hw * 0.52 * sq, L1 = Math.min(c.robe, 146), L2 = Math.max(0, c.robe - 146); return [hx0 - Math.sin(a) * L1 - Math.sin(k) * L2, 4 + Math.cos(a) * L1 + Math.cos(k) * L2]; };
          const A = pt(0), B = pt(1), lo = A[0] < B[0] ? A : B, hi = A[0] < B[0] ? B : A, m = 30, wl = (-c.hw - 7) * sq, wr = (c.hw + 7) * sq, yb = Math.max(lo[1], hi[1]);
          skirtP.setAttribute("d", `M${n1(wl)},-18 L${n1(wr)},-18 Q${n1(wr + 12)},${n1(hi[1] * 0.5)} ${n1(hi[0] + m)},${n1(hi[1])} Q${n1((lo[0] + hi[0]) / 2)},${n1(yb + 14)} ${n1(lo[0] - m)},${n1(lo[1])} Q${n1(wl - 12)},${n1(lo[1] * 0.5)} ${n1(wl)},-18 Z`);
          skirtS.setAttribute("d", `M${n1(wr * 0.5)},-18 L${n1(wr)},-18 Q${n1(wr + 12)},${n1(hi[1] * 0.5)} ${n1(hi[0] + m)},${n1(hi[1])} L${n1(hi[0] + m - 24)},${n1(hi[1] + 5)} Q${n1(wr * 0.62)},${n1(hi[1] * 0.5)} ${n1(wr * 0.5)},-18 Z`);
          skirtL.setAttribute("d", `M${n1(wr * 0.1)},-16 Q${n1(hi[0] * 0.3 + 8)},${n1(yb * 0.5)} ${n1(lo[0] * 0.4 + hi[0] * 0.6 - 6)},${n1(yb + 8)}`); }
        if (hao) { // open coat: hems trail and flutter with speed
          const wv = Math.sin(t * 12 + x) * 7 * flow + Math.sin(t * 2.1 + x) * 2.5, back = -flow * 46, len = c.haori.len, sw2 = c.sw, hw2 = c.hw, mirNow = dir < 0;
          if (hao.L !== hao.R && mirNow !== lastMir) { lastMir = mirNow; const fP = mirNow ? hao.R : hao.L, fM = mirNow ? hao.L : hao.R; [[1, fP], [0, fM]].forEach(([i, f]) => { haoP[i].setAttribute("fill", f); arms[i].slv.setAttribute("fill", f); arms[i].uaP.setAttribute("fill", f); arms[i].elb.setAttribute("fill", f); }); haoBack.setAttribute("fill", fM); }
          [-1, 1].forEach((d, i) => { const hemO = d * (hw2 + 34) + back + wv * (d < 0 ? 1.2 : 0.7), hemI = d * 30 + back * 0.8 + wv * 0.6;
            haoP[i].setAttribute("d", `M${d * 17},-185 L${d * (sw2 - 14)},-187 Q${d * (sw2 + 5)},-181 ${d * (sw2 + 4)},-150 Q${d * (sw2 - 6)},-70 ${d * (hw2 + 16)},-6 L${n1(hemO)},${len} Q${n1((hemO + hemI) / 2)},${len + 9} ${n1(hemI)},${len + 3} L${d * 19},-70 Z`);
            if (haoB) haoB[i].setAttribute("d", `M${d * 17},-185 L${d * 28},-186 L${d * 29},-70 L${n1(hemI + d * 10)},${len + 4} L${n1(hemI)},${len + 3} L${d * 19},-70 Z`); });
          haoS.setAttribute("d", `M${sw2 - 20},-184 Q${sw2 + 5},-181 ${sw2 + 4},-150 Q${sw2 - 6},-70 ${hw2 + 16},-6 L${n1(hw2 + 34 + back + wv * 0.7)},${len} L${n1(hw2 + 16 + back + wv * 0.7)},${len + 5} Q${hw2},-40 ${sw2 - 20},-184 Z`);
          const bo = hw2 + 38, bd2 = `M${-sw2 + 8},-172 L${sw2 - 8},-172 L${n1(bo + back * 1.2 + wv * 0.6)},${len + 8} Q${n1(back * 1.2)},${len + 20} ${n1(-bo + back * 1.4 + wv)},${len + 8} Z`; haoBack.setAttribute("d", bd2); haoBackSh.setAttribute("d", bd2); }
        arms.forEach((ar, i) => { if (!ar.slv) return; // wide sleeves hang toward the ground whatever the arm is doing
          const A = (q.root + q.torso + (i ? q.aR : q.aL) + (i ? q.eR : q.eL)) * Math.PI / 180, g = Math.sin(A), wob = Math.sin(t * 11 + i * 2 + x) * 5 * flow, w0 = 20, w1 = 28, Ls = 74, Dp = 52, eP = Math.max(0, g) * Dp, eM = Math.max(0, -g) * Dp;
          ar.slv.setAttribute("d", `M${-w0},-8 L${w0},-8 Q${n1(w0 + eP * 0.8 + 6)},${n1(Ls * 0.5)} ${n1(w1 + eP + wob)},${n1(Ls + eP * 0.12)} L${n1(-w1 - eM + wob)},${n1(Ls + eM * 0.12)} Q${n1(-w0 - eM * 0.8 - 6)},${n1(Ls * 0.5)} ${-w0},-8 Z`);
          ar.slvSh.setAttribute("d", `M${w0 - 9},-8 L${w0},-8 Q${n1(w0 + eP * 0.8 + 6)},${n1(Ls * 0.5)} ${n1(w1 + eP + wob)},${n1(Ls + eP * 0.12)} L${n1(w1 + eP + wob - 13)},${n1(Ls + eP * 0.1)} Q${n1(w0 + eP * 0.6 - 4)},${n1(Ls * 0.5)} ${w0 - 9},-8 Z`); });
        Lback.setAttribute("transform", `rotate(${q.torso.toFixed(2)})`);''')
rep('''        arms.forEach((ar, i) => { const nm = hk[i + 1]; for (const k in ar.hs) ar.hs[k].style.display = k === nm ? "inline" : "none"; ar.bl.style.display = bk ? "inline" : "none"; ar.bl.setAttribute("transform", `rotate(${(i ? q.bR : q.bL).toFixed(1)})`); });''',
    '''        arms.forEach((ar, i) => { const nm = hk[i + 1]; for (const k in ar.hs) ar.hs[k].style.display = k === nm ? "inline" : "none"; ar.bl.style.display = bk ? "inline" : "none"; ar.bl.setAttribute("transform", `rotate(${(i ? q.bR : q.bL).toFixed(1)})`); });
        if (sayaHilt) sayaHilt.style.display = bk ? "none" : "inline";''')
rep('''        const blink = (t * 1000 + x * 13) % 3700 < 110 && ex !== "shout"; drawHead(tn * (dir < 0 ? -1 : 1), ex, talkO, blink, cries.some(([a, b]) => t >= a && t < b), accK.filter((q2) => t >= q2[0]).pop()[1], markK.some(([a, b]) => t >= a && t < b));''',
    '''        const blink = (t * 1000 + x * 13) % 3700 < 110 && ex !== "shout"; drawHead(tn * (dir < 0 ? -1 : 1), ex, talkO, blink, cries.some(([a, b]) => t >= a && t < b), accK.filter((q2) => t >= q2[0]).pop()[1], markK.some(([a, b]) => t >= a && t < b), dir < 0, Math.sin(t * 4 + x) * 4 + clamp(Math.abs(vel) / 30, 0, 26));
        if (lhP) { const lag = -flow * 70 + Math.sin(t * 2 + x) * 4, wv = Math.sin(t * 10 + x) * 8 * flow, L = c.longHair.len, w = c.longHair.w || 54, x0 = hx, y0 = hy - 66; // long hair hangs behind the body and trails
          lhP.setAttribute("d", `M${n1(x0 - w * 0.8)},${n1(y0)} Q${n1(x0 - w - 4 + lag * 0.3)},${n1(y0 + L * 0.5)} ${n1(x0 - w * 1.25 + lag + wv)},${n1(y0 + L - 10)} l${n1(w * 0.32)},-24 l${n1(w * 0.3)},40 l${n1(w * 0.36)},-30 l${n1(w * 0.3)},26 l${n1(w * 0.36)},-28 l${n1(w * 0.3)},38 l${n1(w * 0.32)},-22 l${n1(w * 0.24)},10 Q${n1(x0 + w + 4 + lag * 0.3)},${n1(y0 + L * 0.5)} ${n1(x0 + w * 0.8)},${n1(y0)} Z`); }''')

rep('''    return { make, POSES, designs: D };''', '''    return { make, POSES, designs: D, cloth };''')

open(dst, "w").write(s)
print("ok", len(s))
