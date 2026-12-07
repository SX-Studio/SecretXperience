/* HERO rig: anime-proportioned characters (about 6 heads tall) for the moments a lesson references an anime.
   Same API as CAST so scenes can mix them:
     const H = HERO(I); const e = H.make(parent, "eren", x, feetY, scale, appearAt);
     e.key(t, pose|obj, dur)  e.move(t, x, dur, {run:"run"|"ninja"|"walk"})  e.face(t, expr)  e.say(lineId)
     e.turn(t, value, dur)    -1 … 1 (0 front, ±0.55 three-quarter, ±0.9 near profile; sign = facing direction)
     e.hands(t, left, right)  open | fist | grip | point | relax
     e.blades(t, on)          AoT blades in the grips
     e.sword(t, on, twoHands) a katana in the near hand (designs with `katana`); the hilt leaves the scabbard at the hip
   Cloth: a design colour can be { pat: "check" | "cubes" | "clouds" | "asanoha" | "web", a, b, c, size } (a repeating pattern).
   haori { fill | left + right, len, band } = open coat with wide sleeves; outfit "kimono" + robe (skirt length) follows the legs.
     e.cry(t0,t1)  e.update(t)  e.root
   Expressions: neutral determined shout smirk smile grin sad wow tired cold strain talk
   Joints (degrees; 0 = limb straight down; poses are written for a character facing screen-right):
     root (whole body, about the hip) lift side torso head aL eL aR eR lL kL lR kR bL bR (blade angle in the hand) cape */
(function () {
  window.HERO = function (I) {
    const el = I.el, INK = I.INKC, defs = I.defs;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    let UID = 0;
    // ---------------------------------------------------------------- designs
    const JJK = { collar: "#202030", outfit: "jjk", jacket: "#202030", jacketSh: "#14141F", shirt: "#202030", shirtSh: "#14141F", pants: "#202030", pantsSh: "#14141F", strap: "#121722", button: "#D8B24A", shoe: "#2A2A30", sole: "#F0ECE4" };
    const SCOUT = { outfit: "scout", jacket: "#C79B63", jacketSh: "#A27744", shirt: "#F3F0E8", shirtSh: "#D9D4C8", pants: "#F1EEE6", pantsSh: "#D2CDC0", boot: "#5B3A26", bootSh: "#3E2618", strap: "#4E3322", cloak: "#4E6E45", cloakSh: "#3B5634", odm: true };
    const D = {
      eren: Object.assign({}, SCOUT, { h: 1.0, sw: 60, hw: 38, skin: "#F4D2B0", skinSh: "#E0AE8A", hair: "#4C3527", hairSh: "#33231A", hairHi: "#7A5A44",
        eye: { w: 0.29, h: 0.24, peak: 0.66, slant: 4, iris: ["#2E9C87", "#155A4F", "#7FD8C2"], irisR: 0.56, cover: 0.08, lash: 0.3, lower: 0.6 },
        brow: { thick: 0.085, ang: 14, y: -0.2, len: 0.36, arch: -0.02 }, face: { jaw: 0.76, jawV: 0.6, chin: 0.98, chinW: 0.16 }, ears: true,
        hairBack: [[-0.92, 0.55], [-1.1, 0.05], [-1.14, -0.5], [-0.96, -0.96], [-0.55, -1.24], [0, -1.32], [0.55, -1.24], [0.96, -0.96], [1.14, -0.5], [1.1, 0.05], [0.94, 0.55], [0.84, 0.28], [0.74, 0.62], [0.6, 0.25], [-0.6, 0.25], [-0.74, 0.62], [-0.84, 0.28]],
        rootV: -0.66, cap: [[-1.06, -0.2], [-1.08, -0.66], [-0.86, -1.08], [-0.42, -1.32], [0.08, -1.36], [0.52, -1.28], [0.9, -1.04], [1.1, -0.64], [1.07, -0.2]],
        strands: [[0, 0, -1.0, 0.5, -0.04], [0, 0, -0.8, -0.02, -0.18], [0, 0, -0.58, 0.02, -0.12], [0, 0, -0.36, -0.14, -0.06], [0, 0, -0.1, 0.22, 0.02], [0, 0, 0.12, -0.12, 0.08], [0, 0, 0.36, -0.02, 0.12], [0, 0, 0.6, -0.1, 0.16], [0, 0, 0.82, 0.02, 0.18], [0, 0, 1.0, 0.52, 0.06]], dip: 0.32,
        hairFront: [[-0.97, 0.3, -0.1], [-1.05, -0.3], [-0.98, -0.78], [-0.7, -1.14], [-0.22, -1.3], [0.28, -1.28], [0.7, -1.12], [1.0, -0.78], [1.06, -0.3], [0.97, 0.34, 0.1], [0.86, -0.04, 0.08], [0.74, -0.52, -0.1], [0.6, -0.1, 0.1], [0.46, -0.56, -0.1], [0.3, -0.06, 0.12], [0.16, -0.52, -0.08], [0.04, 0.16, 0.1], [-0.08, -0.5, -0.1], [-0.26, -0.1, 0.1], [-0.4, -0.56, -0.1], [-0.58, -0.14, 0.1], [-0.72, -0.52, -0.1], [-0.86, -0.04, 0.08]],
        hiArcs: [[-0.62, -0.92, 0.55, -0.98]], sideLocks: true }),
      mikasa: Object.assign({}, SCOUT, { h: 0.97, sw: 52, hw: 36, fem: true, skin: "#F7DFC9", skinSh: "#E6BFA2", hair: "#202027", hairSh: "#131317", hairHi: "#4A5268",
        eye: { w: 0.27, h: 0.2, peak: 0.56, slant: 6, iris: ["#3E404C", "#1C1D24", "#8B90A2"], irisR: 0.55, cover: 0.12, lash: 0.6, lower: 0.5 },
        brow: { thick: 0.05, ang: 2, y: -0.24, len: 0.34, arch: 0.04 }, face: { jaw: 0.7, jawV: 0.6, chin: 0.96, chinW: 0.12 }, ears: false, scarf: "#B5302A", scarfSh: "#8A2420",
        hairBack: [[-1.04, 0.7], [-1.14, 0.0], [-1.1, -0.6], [-0.82, -1.1], [-0.3, -1.27], [0.3, -1.27], [0.82, -1.1], [1.1, -0.6], [1.14, 0.0], [1.04, 0.7], [0.7, 0.62], [-0.7, 0.62]],
        rootV: -0.72, cap: [[-1.08, -0.2], [-1.08, -0.68], [-0.84, -1.1], [-0.36, -1.3], [0.12, -1.32], [0.56, -1.24], [0.92, -1.02], [1.1, -0.66], [1.08, -0.2]],
        strands: [[-1.1, -0.78, -1.0, 0.72, -0.02], [-0.92, -0.62, -0.84, -0.12, -0.06], [-0.7, -0.4, -0.6, -0.16, -0.05], [-0.48, -0.2, -0.36, -0.2, -0.03], [-0.28, -0.02, -0.12, 0.18, 0.02], [-0.06, 0.24, 0.12, -0.2, 0.03], [0.18, 0.46, 0.34, -0.17, 0.04], [0.4, 0.68, 0.58, -0.14, 0.05], [0.62, 0.9, 0.84, -0.1, 0.06], [0.78, 1.1, 1.0, 0.72, 0.02]], dip: 0.2,
        hairFront: [[-1.0, 0.7, -0.06], [-1.07, 0.0], [-1.02, -0.66], [-0.74, -1.1], [-0.25, -1.26], [0.25, -1.26], [0.74, -1.1], [1.02, -0.66], [1.07, 0.0], [1.0, 0.7, 0.06], [0.86, 0.32, 0.04], [0.82, -0.16, 0.06], [0.64, -0.5, -0.06], [0.52, -0.2, 0.06], [0.38, -0.5, -0.06], [0.24, -0.18, 0.06], [0.1, -0.48, -0.06], [-0.04, 0.16, 0.08], [-0.14, -0.48, -0.06], [-0.3, -0.18, 0.06], [-0.44, -0.5, -0.06], [-0.58, -0.2, 0.06], [-0.7, -0.5, -0.06], [-0.84, -0.16, 0.06], [-0.86, 0.32, 0.04]],
        hiArcs: [[-0.66, -0.88, 0.62, -0.88]] }),
      armin: Object.assign({}, SCOUT, { h: 0.93, sw: 52, hw: 35, skin: "#F8DFC8", skinSh: "#E8BEA0", hair: "#EFD07A", hairSh: "#C6A24C", hairHi: "#FFF3BE",
        eye: { w: 0.29, h: 0.28, peak: 0.5, slant: 0, iris: ["#3F8FD8", "#1F4F8E", "#9CD2FF"], irisR: 0.56, cover: 0.04, lash: 0.25, lower: 0.7 },
        brow: { thick: 0.05, ang: -6, y: -0.3, len: 0.32, arch: 0.05, col: "#B48A3A" }, face: { jaw: 0.74, jawV: 0.58, chin: 0.94, chinW: 0.16 }, ears: false,
        hairBack: [[-1.06, 0.72], [-1.18, 0.0], [-1.12, -0.62], [-0.84, -1.12], [-0.3, -1.3], [0.3, -1.3], [0.84, -1.12], [1.12, -0.62], [1.18, 0.0], [1.06, 0.72], [0.72, 0.64], [-0.72, 0.64]],
        rootV: -0.78, cap: [[-1.14, -0.2], [-1.12, -0.7], [-0.86, -1.12], [-0.36, -1.32], [0.2, -1.34], [0.66, -1.22], [1.0, -0.98], [1.16, -0.62], [1.14, -0.2]],
        strands: [[-1.16, -0.82, -1.04, 0.74, -0.03], [-0.96, -0.64, -0.86, -0.26, -0.05], [-0.74, -0.44, -0.62, -0.32, -0.04], [-0.52, -0.22, -0.38, -0.3, -0.03], [-0.3, 0.0, -0.14, -0.34, -0.02], [-0.06, 0.24, 0.1, -0.3, 0.02], [0.18, 0.48, 0.34, -0.32, 0.03], [0.42, 0.72, 0.6, -0.3, 0.04], [0.66, 0.96, 0.86, -0.26, 0.05], [0.84, 1.16, 1.04, 0.74, 0.03]],
        hairFront: [[-1.02, 0.72, -0.05], [-1.12, 0.0], [-1.06, -0.66], [-0.76, -1.12], [-0.25, -1.3], [0.25, -1.3], [0.76, -1.12], [1.06, -0.66], [1.12, 0.0], [1.02, 0.72, 0.05], [0.86, 0.36, 0.04], [0.84, -0.22, 0.05], [0.66, -0.42, -0.05], [0.5, -0.26, 0.05], [0.32, -0.44, -0.05], [0.16, -0.28, 0.05], [0.02, -0.5, -0.05], [-0.14, -0.28, 0.05], [-0.32, -0.44, -0.05], [-0.5, -0.26, 0.05], [-0.66, -0.42, -0.05], [-0.84, -0.22, 0.05], [-0.86, 0.36, 0.04]],
        hiArcs: [[-0.64, -0.92, 0.6, -0.92]] }),
      levi: Object.assign({}, SCOUT, { h: 0.9, sw: 56, hw: 36, skin: "#F6DECA", skinSh: "#E2BBA0", hair: "#1D1D22", hairSh: "#101013", hairHi: "#4A4F5E", shaved: "#3A3C44",
        eye: { w: 0.26, h: 0.14, peak: 0.5, slant: -2, iris: ["#5E6876", "#2C323C", "#A9B4C2"], irisR: 0.44, cover: 0.34, lash: 0.2, lower: 0.75, bags: true, flat: true },
        brow: { thick: 0.055, ang: 8, y: -0.13, len: 0.34, arch: -0.01 }, face: { jaw: 0.74, jawV: 0.6, chin: 0.96, chinW: 0.13 }, ears: true, cravat: true,
        hairBack: [[-0.98, -0.2], [-1.06, -0.6], [-0.86, -1.05], [-0.4, -1.26], [0.4, -1.26], [0.86, -1.05], [1.06, -0.6], [0.98, -0.2]],
        undercut: [[-0.9, 0.08], [-0.97, -0.2], [-0.94, -0.38], [-0.72, -0.3], [-0.74, 0.02]],
        rootV: -0.9, cap: [[-1.02, -0.36], [-1.02, -0.74], [-0.82, -1.08], [-0.4, -1.28], [0.0, -1.3], [0.4, -1.28], [0.82, -1.08], [1.02, -0.74], [1.02, -0.36]],
        strands: [[0, 0, -0.98, -0.12, -0.06], [0, 0, -0.8, 0.06, -0.14], [0, 0, -0.56, 0.0, -0.2], [0, 0, -0.3, -0.24, -0.16], [0, 0, 0.3, -0.24, 0.16], [0, 0, 0.56, 0.0, 0.2], [0, 0, 0.8, 0.06, 0.14], [0, 0, 0.98, -0.12, 0.06]], dip: 0.3, valleys: { 3: -0.86 },
        hairFront: [[-0.98, -0.2, -0.04], [-1.06, -0.6], [-0.88, -1.04], [-0.42, -1.25], [0.0, -1.27], [0.42, -1.25], [0.88, -1.04], [1.06, -0.6], [0.98, -0.2, 0.04], [0.92, 0.0, 0.08], [0.78, -0.4, -0.08], [0.6, -0.08, 0.08], [0.46, -0.52, -0.08], [0.26, -0.18, 0.08], [0.1, -0.72, -0.04], [0.0, -0.84], [-0.1, -0.72, -0.04], [-0.26, -0.18, 0.08], [-0.46, -0.52, -0.08], [-0.6, -0.08, 0.08], [-0.78, -0.4, -0.08], [-0.92, 0.0, 0.08]],
        hiArcs: [[-0.66, -0.94, -0.12, -1.04], [0.12, -1.04, 0.66, -0.94]] }),
      // Jujutsu Kaisen (season 1 looks; Jujutsu High uniforms)
      yuji: Object.assign({}, JJK, { h: 1.0, sw: 60, hw: 38, skin: "#F8D0A8", skinSh: "#E2AE86", hair: "#D09890", hairSh: "#1A1A1A", backCol: "#B98078", hairHi: "#F2C4BC", collar: null, funnelHood: "#D03838", closure: "offset", buttons: [-150], slits: true, socks: "#101010", shoe: "#C03030", sole: "#F0ECE4", shoeStripe: "#F0ECE4",
        eye: { w: 0.27, h: 0.22, peak: 0.58, slant: 2, iris: ["#8A643E", "#4E321C", "#D6A874"], irisR: 0.5, cover: 0.08, lash: 0.3, lower: 0.6 },
        brow: { thick: 0.07, ang: 6, y: -0.24, len: 0.34, arch: 0.02, col: "#3A2A26" }, face: { jaw: 0.76, jawV: 0.6, chin: 0.98, chinW: 0.16 }, ears: true,
        undercut: [[-0.94, 0.14], [-0.99, -0.24], [-0.95, -0.5], [-0.7, -0.44], [-0.72, 0.04]],
        hairBack: [[-0.96, -0.3, 0.1], [-1.12, -0.74, -0.12], [-1.1, -1.12, 0.16], [-0.74, -1.18, -0.14], [-0.6, -1.5, 0.16], [-0.24, -1.36, -0.14], [0.06, -1.62, 0.16], [0.3, -1.36, -0.14], [0.66, -1.5, 0.16], [0.76, -1.16, -0.14], [1.14, -1.1, 0.14], [1.12, -0.74, 0.1], [0.96, -0.3]],
        rootV: -0.72, cap: [[-1.02, -0.44], [-1.06, -0.82], [-0.82, -1.18], [-0.4, -1.36], [0.1, -1.4], [0.56, -1.3], [0.92, -1.06], [1.08, -0.8], [1.02, -0.44]],
        strands: [[0, 0, -0.98, -0.32, -0.06], [0, 0, -0.74, -0.18, -0.16], [0, 0, -0.46, -0.08, -0.1], [0, 0, -0.16, 0.06, -0.02], [0, 0, 0.14, -0.04, 0.06], [0, 0, 0.44, -0.12, 0.12], [0, 0, 0.74, -0.2, 0.16], [0, 0, 0.98, -0.34, 0.06]], dip: 0.3,
        hiArcs: [[-0.56, -1.0, 0.5, -1.06]] }),
      megumi: Object.assign({}, JJK, { h: 0.99, sw: 56, hw: 36, skin: "#F2D6C2", skinSh: "#DDB49A", hair: "#182030", hairSh: "#0E121C", backCol: "#141A26", hairHi: "#45506A", collarTall: -218, closure: "offset", buttons: [], socks: "#101010", shoe: "#705830", sole: "#4A3A20",
        eye: { w: 0.26, h: 0.17, peak: 0.6, slant: 6, iris: ["#3A4A6A", "#1C2438", "#7C8EB8"], irisR: 0.5, cover: 0.26, lash: 0.35, lower: 0.55 },
        brow: { thick: 0.06, ang: 12, y: -0.2, len: 0.34, arch: -0.01 }, face: { jaw: 0.72, jawV: 0.6, chin: 0.97, chinW: 0.12 }, ears: true,
        hairBack: [[-0.96, 0.2, 0.12], [-1.36, -0.16, -0.14], [-1.12, -0.52, 0.14], [-1.48, -0.92, -0.14], [-1.0, -1.06, 0.16], [-1.06, -1.6, -0.14], [-0.56, -1.36, 0.16], [-0.3, -1.86, -0.12], [0.04, -1.44, 0.16], [0.4, -1.9, -0.12], [0.6, -1.36, 0.16], [1.12, -1.58, -0.14], [1.02, -1.04, 0.16], [1.5, -0.86, -0.14], [1.12, -0.5, 0.14], [1.38, -0.12, -0.12], [0.96, 0.2]],
        rootV: -0.74, cap: [[-1.04, -0.3], [-1.1, -0.74], [-0.86, -1.14], [-0.42, -1.34], [0.08, -1.38], [0.56, -1.3], [0.92, -1.08], [1.12, -0.74], [1.04, -0.3]],
        strands: [[0, 0, -1.02, 0.18, -0.08], [0, 0, -0.78, -0.08, -0.18], [0, 0, -0.5, 0.02, -0.12], [0, 0, -0.22, -0.16, -0.06], [0, 0, 0.04, 0.1, 0.02], [0, 0, 0.3, -0.14, 0.08], [0, 0, 0.56, 0.0, 0.14], [0, 0, 0.8, -0.1, 0.18], [0, 0, 1.02, 0.2, 0.08]], dip: 0.34,
        hiArcs: [[-0.6, -1.02, 0.56, -1.04]] }),
      nobara: Object.assign({}, JJK, { h: 0.94, sw: 50, hw: 36, fem: true, skin: "#F6DCC6", skinSh: "#E4B898", hair: "#B07040", hairSh: "#7A4422", backCol: "#A06040", hairHi: "#E2A070", skirt: "#202030", belt: "#3A2A20", pants: "#403028", pantsSh: "#2E2018", shoe: "#704018", sole: "#4A2A10", pouch: "#3A2A20", hammer: true, shirtCollar: true, buttons: [-150, -120, -90],
        eye: { w: 0.27, h: 0.21, peak: 0.6, slant: 6, iris: ["#9A5A2E", "#5A3216", "#D69A62"], irisR: 0.52, cover: 0.1, lash: 0.7, lower: 0.55 },
        brow: { thick: 0.05, ang: 6, y: -0.26, len: 0.34, arch: 0.04, col: "#8A4A22" }, face: { jaw: 0.7, jawV: 0.6, chin: 0.95, chinW: 0.12 }, ears: false,
        hairBack: [[-1.06, 0.62], [-1.16, 0.0], [-1.1, -0.62], [-0.82, -1.1], [-0.3, -1.27], [0.3, -1.27], [0.82, -1.1], [1.1, -0.62], [1.16, 0.0], [1.06, 0.62], [0.74, 0.56], [-0.74, 0.56]],
        rootV: -0.74, cap: [[-1.1, -0.2], [-1.1, -0.68], [-0.84, -1.1], [-0.36, -1.3], [0.14, -1.32], [0.58, -1.24], [0.94, -1.02], [1.12, -0.66], [1.1, -0.2]],
        strands: [[0, 0, -1.04, 0.62, -0.03], [0, 0, -0.8, -0.04, -0.2], [0, 0, -0.52, -0.16, -0.18], [0, 0, -0.22, -0.26, -0.16], [0, 0, 0.08, -0.36, -0.14], [0, 0, 0.36, -0.42, -0.12], [0, 0, 0.66, -0.36, -0.08], [0, 0, 1.04, 0.62, 0.03]], dip: 0.16, dip: 0.2,
        hiArcs: [[-0.62, -0.92, 0.58, -0.92]] }),
      wasuke: { h: 0.9, sw: 54, hw: 36, outfit: "gown", top: "#A8C0C0", topSh: "#88A0A2", shirt: "#A8C0C0", shirtSh: "#88A0A2", pants: "#A8C0C0", pantsSh: "#88A0A2", jacket: "#A8C0C0", jacketSh: "#88A0A2", shoe: "#C9C2B4", sole: "#A89E8C", skin: "#E8C2A0", skinSh: "#CFA180", hair: "#D8D8D0", hairSh: "#A8A8A0", hairHi: "#F2F2EE", old: true,
        eye: { w: 0.22, h: 0.1, peak: 0.5, slant: -4, iris: ["#7A7A66", "#4A4A3C", "#B0B09C"], irisR: 0.42, cover: 0.4, lash: 0.1, lower: 0.6, bags: true, flat: true },
        brow: { thick: 0.08, ang: 16, y: -0.16, len: 0.36, arch: -0.02, col: "#C8C8C0" }, face: { jaw: 0.74, jawV: 0.6, chin: 0.94, chinW: 0.16 }, ears: true,
        hairBack: [[-0.94, -0.3, 0.1], [-1.06, -0.7, -0.1], [-0.82, -1.1, 0.12], [-0.4, -1.26, -0.1], [0.06, -1.32, 0.12], [0.46, -1.24, -0.1], [0.86, -1.08, 0.12], [1.06, -0.7, 0.1], [0.94, -0.3]],
        rootV: -0.86, cap: [[-0.98, -0.5], [-1.0, -0.84], [-0.76, -1.14], [-0.3, -1.28], [0.2, -1.28], [0.66, -1.16], [0.96, -0.86], [0.98, -0.5]],
        strands: [[0, 0, -0.96, -0.46, -0.06], [0, 0, -0.6, -0.62, -0.08], [0, 0, -0.2, -0.66, -0.04], [0, 0, 0.2, -0.64, 0.04], [0, 0, 0.6, -0.62, 0.08], [0, 0, 0.96, -0.46, 0.06]], dip: 0.14, hiArcs: [] },
      boy: { h: 0.58, sw: 44, hw: 30, outfit: "tee", shortSleeve: true, shorts: true, top: "#B8CCD8", topSh: "#94AABA", shirt: "#B8CCD8", shirtSh: "#94AABA", jacket: "#B8CCD8", jacketSh: "#94AABA", pants: "#8A8A6A", pantsSh: "#6E6E52", shoe: "#8898AC", sole: "#5E6A7A", skin: "#F6D6BC", skinSh: "#E2B698", hair: "#2E2420", hairSh: "#1A1412", hairHi: "#5A4A40",
        eye: { w: 0.3, h: 0.3, peak: 0.5, slant: 0, iris: ["#5A3A22", "#2E1E12", "#9A7050"], irisR: 0.6, cover: 0.0, lash: 0.2, lower: 0.6 },
        brow: { thick: 0.05, ang: -4, y: -0.3, len: 0.3, arch: 0.04 }, face: { jaw: 0.74, jawV: 0.56, chin: 0.9, chinW: 0.2 }, ears: true,
        hairBack: [[-1.02, 0.1], [-1.1, -0.5], [-0.8, -1.06], [-0.3, -1.24], [0.3, -1.24], [0.8, -1.06], [1.1, -0.5], [1.02, 0.1]],
        rootV: -0.76, cap: [[-1.04, -0.2], [-1.06, -0.66], [-0.8, -1.08], [-0.3, -1.26], [0.3, -1.26], [0.8, -1.08], [1.06, -0.66], [1.04, -0.2]],
        strands: [[0, 0, -1.0, 0.1, -0.04], [0, 0, -0.66, -0.3, -0.06], [0, 0, -0.3, -0.36, -0.04], [0, 0, 0.06, -0.38, 0.02], [0, 0, 0.42, -0.34, 0.05], [0, 0, 0.76, -0.3, 0.07], [0, 0, 1.0, 0.1, 0.04]], dip: 0.16, hiArcs: [[-0.5, -0.96, 0.46, -0.98]] },
      gojo: Object.assign({}, JJK, { h: 1.1, sw: 62, hw: 38, skin: "#F7E2D2", skinSh: "#E2C0A8", hair: "#F0F0F0", hairSh: "#8880A8", backCol: "#D6D2E4", hairHi: "#FFFFFF", jacket: "#201828", jacketSh: "#120E18", pants: "#181820", pantsSh: "#0E0E14", collarTall: -206, collar: "#201828", buttons: [], zip: true, shoe: "#141418", sole: "#0A0A0C", acc: "blindfold",
        eye: { w: 0.27, h: 0.2, peak: 0.55, slant: 2, iris: ["#5CC8F2", "#1E7EC2", "#C8F2FF"], irisR: 0.55, cover: 0.12, lash: 0.6, lower: 0.6, lashCol: "#F4F4F6" },
        brow: { thick: 0.05, ang: 2, y: -0.26, len: 0.34, arch: 0.03, col: "#D9DDE4" }, face: { jaw: 0.74, jawV: 0.6, chin: 0.97, chinW: 0.14 }, ears: true,
        hairBack: [[-0.98, -0.1, 0.12], [-1.24, -0.52, -0.12], [-1.08, -0.84, 0.16], [-1.34, -1.24, -0.14], [-0.86, -1.26, 0.16], [-0.84, -1.78, -0.12], [-0.4, -1.5, 0.16], [-0.12, -2.02, -0.1], [0.14, -1.52, 0.16], [0.5, -1.96, -0.12], [0.6, -1.34, 0.16], [1.12, -1.6, -0.14], [0.98, -1.14, 0.16], [1.34, -0.9, -0.12], [1.12, -0.5, 0.12], [0.98, -0.1]],
        rootV: -0.5, cap: [[-1.02, -0.16], [-1.08, -0.6], [-0.86, -1.08], [-0.42, -1.32], [0.1, -1.36], [0.56, -1.28], [0.92, -1.04], [1.1, -0.6], [1.02, -0.16]],
        strands: [[0, 0, -1.0, -0.12, -0.04], [0, 0, -0.62, -0.36, -0.12], [0, 0, -0.22, -0.3, -0.04], [0, 0, 0.2, -0.34, 0.04], [0, 0, 0.6, -0.32, 0.12], [0, 0, 1.0, -0.12, 0.04]], dip: 0.14,
        hiArcs: [[-0.5, -1.1, 0.46, -1.14]] }),
    };
    D.yujiEp1 = Object.assign({}, D.yuji, { outfit: "hoodie", top: "#E0D078", topSh: "#BFAE58", shirt: "#E0D078", shirtSh: "#BFAE58", jacket: "#E0D078", jacketSh: "#BFAE58", hood: "#E0D078", hoodSh: "#9C8E40", funnelHood: null, slits: false, socks: null, pants: "#3A5A8A", pantsSh: "#2C4670", shoe: "#C83030" });
    D.yujiEp2 = Object.assign({}, D.yujiEp1, { top: "#3F8A80", topSh: "#2E6C64", shirt: "#3F8A80", shirtSh: "#2E6C64", jacket: "#3F8A80", jacketSh: "#2E6C64", hood: "#3F8A80", hoodSh: "#245852", rolled: true, pants: "#353C58", pantsSh: "#262B42", shoe: "#C02020", slits: true });
    D.yaga = Object.assign({}, JJK, { h: 1.12, sw: 74, hw: 46, skin: "#B97A50", skinSh: "#9A5E3A", hair: "#4A3020", hairSh: "#2A1C12", backCol: "#3A2618", hairHi: "#6A4A34", jacket: "#1E1C22", jacketSh: "#121116", pants: "#1E1C22", pantsSh: "#121116", collar: "#1E1C22", zip: true, buttons: [], shoe: "#141416", sole: "#0A0A0C", beard: "#3A2618", acc: "rect",
      eye: { w: 0.24, h: 0.14, peak: 0.5, slant: -2, iris: ["#4A3424", "#2A1C12", "#7A5A40"], irisR: 0.46, cover: 0.3, lash: 0.15, lower: 0.5 }, brow: { thick: 0.09, ang: 14, y: -0.16, len: 0.38, arch: -0.02 },
      face: { jaw: 0.84, jawV: 0.64, chin: 0.98, chinW: 0.26 }, ears: true, undercut: [[-0.94, 0.12], [-0.99, -0.3], [-0.92, -0.56], [-0.7, -0.5], [-0.72, 0.04]],
      hairBack: [[-0.9, -0.5, 0.1], [-0.98, -0.9, -0.1], [-0.6, -1.34, 0.14], [-0.3, -1.2, -0.12], [0.0, -1.42, 0.14], [0.3, -1.2, -0.12], [0.62, -1.34, 0.14], [0.98, -0.9, 0.1], [0.9, -0.5]],
      rootV: -0.94, cap: [[-0.9, -0.66], [-0.94, -0.94], [-0.66, -1.2], [-0.24, -1.3], [0.24, -1.3], [0.66, -1.2], [0.94, -0.94], [0.9, -0.66]],
      strands: [[0, 0, -0.88, -0.6, -0.04], [0, 0, -0.5, -0.74, -0.06], [0, 0, -0.12, -0.78, -0.02], [0, 0, 0.26, -0.76, 0.04], [0, 0, 0.62, -0.74, 0.06], [0, 0, 0.88, -0.6, 0.04]], dip: 0.12, hiArcs: [] });
    D.yujiSukuna = Object.assign({}, D.yuji, { eye: Object.assign({}, D.yuji.eye, { iris: ["#B02030", "#5A0E18", "#E86070"] }) });
    // Demon Slayer (season 1 looks). Cloth patterns ride with the cloth. Details that sit on one side of a character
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
    // Demon Slayer set 2: the Insect Hashira, the Flame Hashira, Upper Rank Three.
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
      hairBack: [[-0.7, 0.9, 0.1], [-1.2, 1.62, -0.12], [-1.18, 0.86, 0.12], [-1.62, 1.02, -0.12], [-1.26, 0.3, 0.12], [-1.6, -0.1, -0.12], [-1.14, -0.5, 0.14], [-1.5, -0.98, -0.12], [-1.0, -1.06, 0.14], [-1.0, -1.6, -0.12], [-0.5, -1.36, 0.14], [-0.2, -1.84, -0.12], [0.1, -1.4, 0.14], [0.5, -1.78, -0.12], [0.62, -1.3, 0.14], [1.2, -1.5, -0.12], [1.04, -0.98, 0.14], [1.56, -0.86, -0.12], [1.14, -0.44, 0.14], [1.6, -0.1, -0.12], [1.26, 0.3, 0.12], [1.62, 1.02, -0.12], [1.18, 0.86, 0.12], [1.2, 1.62, -0.12], [0.7, 0.9]],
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
    // Overwatch omnics. `omni` replaces the face with a plate, glowing eyes and a hat; the closed umbrella rides the katana slot.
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
    // ---------------------------------------------------------------- poses (facing screen-right)
    const P0 = { root: 0, lift: 0, side: 0, torso: 0, head: 0, aL: 8, eL: -4, aR: -8, eR: 4, lL: 3, kL: 0, lR: -3, kR: 0, bL: -95, bR: -95, cape: 0, air: 0, drop: 0 };
    const POSES = {
      stand: {}, relax: { aL: 6, eL: -10, aR: -6, eR: 10 },
      ready: { torso: 12, head: -8, lL: -46, kL: 62, lR: 28, kR: 16, aL: -34, eL: -56, aR: -70, eR: -30, bL: -90, bR: -90 },
      fly: { air: 1, root: 70, torso: 2, head: -58, lL: 12, kL: 26, lR: 26, kR: 40, aL: -44, eL: -30, aR: -74, eR: -10, bL: -80, bR: -80, cape: 1 },
      swing: { air: 1, root: 30, torso: 10, head: -22, lL: -40, kL: 70, lR: 20, kR: 80, aL: 70, eL: -30, aR: 110, eR: -20, bL: -120, bR: -120, cape: 0.7 },
      windup: { torso: -14, head: 4, lL: -30, kL: 40, lR: 24, kR: 14, aL: 120, eL: 30, aR: 140, eR: 30, bL: -90, bR: -90 },
      slash: { torso: 22, head: -14, lL: -52, kL: 66, lR: 30, kR: 18, aL: -110, eL: -10, aR: -130, eR: -8, bL: -90, bR: -90 },
      land: { torso: 30, head: -24, lL: -80, kL: 120, lR: 40, kR: 64, aL: 60, eL: -30, aR: -40, eR: -40 },
      cross: { aL: -46, eL: -104, aR: 40, eR: 108, bL: -150, bR: 150, head: 8 }, // Mikasa: blades crossed before the chest
      reverse: { torso: 16, head: -10, lL: -46, kL: 62, lR: 28, kR: 16, aL: -20, eL: -70, aR: -60, eR: -40, bL: 170, bR: 170 }, // Levi's reverse grip
      shout: { torso: 8, head: -14, aL: 26, eL: -24, aR: -26, eR: 24, lL: 8, lR: -8 },
      armsCross: { aL: -26, eL: -112, aR: 26, eR: 112, head: 4 },
      point: { aR: -96, eR: -2, head: -6 }, fist: { aR: -168, eR: 12, head: -6 }, wave: { aR: -150, eR: 26 },
      think: { aR: -40, eR: -120, head: 8 }, slump: { torso: 8, head: 20, aL: 4, eL: 0, aR: -4, eR: 0, drop: 6 },
      dogs: { aL: 36, eL: -114, aR: -38, eR: 113, head: 8, torso: 4 }, // Megumi's Demon Dogs hand sign, held low in front
      ninja: { torso: 34, head: -30, aL: 128, eL: 6, aR: 118, eR: 4 }, // Naruto's run: lean in, arms swept straight back
      punch: { torso: 14, head: -8, lL: -34, kL: 34, lR: 26, kR: 6, aR: -90, eR: 0, aL: 40, eL: -100 },
      look: { head: -10, torso: -3 },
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
    };
    const JOINTS = Object.keys(P0);
    // ---------------------------------------------------------------- drawing helpers
    const path = (p, d, fill, sw = 4.5, extra = {}) => el("path", Object.assign({ d, fill, stroke: fill === "none" ? (extra.stroke || INK) : INK, "stroke-width": sw, "stroke-linejoin": "round", "stroke-linecap": "round" }, extra), p);
    // tapered limb from (0,0) to (0,L): widths w0 → w1, with a cel-shade strip on the right edge
    const seg = (p, L, w0, w1, fill, shade, sh = 0.34) => { const a = w0 / 2, b = w1 / 2;
      const d = `M${-a},0 C${-a},${-a * 1.2} ${a},${-a * 1.2} ${a},0 L${b},${L} C${b},${L + b * 1.3} ${-b},${L + b * 1.3} ${-b},${L} Z`;
      const P = path(p, d, fill, 4.2); if (shade) el("path", { d: `M${a * (1 - 2 * sh)},${a * 0.2} L${a - 1.5},0 L${b - 1.5},${L} L${b * (1 - 2 * sh)},${L - b * 0.2} Z`, fill: shade, opacity: 0.9 }, p); return P; };
    const G = (p, a = {}) => el("g", a, p);
    // a closed curvy outline in head units: points [u, v, bow]; bow bends the edge that starts at that point
    const curvy = (pts, U) => { let d = ""; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], A = U(a[0], a[1]), B = U(b[0], b[1]);
      if (!i) d += `M${A[0].toFixed(1)},${A[1].toFixed(1)}`; const bw = a[2] ?? 0.06, dx = B[0] - A[0], dy = B[1] - A[1];
      d += ` Q${((A[0] + B[0]) / 2 + dy * bw).toFixed(1)},${((A[1] + B[1]) / 2 - dx * bw).toFixed(1)} ${B[0].toFixed(1)},${B[1].toFixed(1)}`; } return d + " Z"; };
    const grad = (id, stops, x2 = 0, y2 = 1) => { if (defs.querySelector("#" + id)) return `url(#${id})`; const g = el("linearGradient", { id, x1: 0, y1: 0, x2, y2 }, defs); stops.forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, g)); return `url(#${id})`; };
    // cloth: a plain colour, or { pat, a, b, c, size } → a repeating pattern that rides with the cloth it fills
    const SHADE = "rgba(10,8,20,0.26)";
    const cloth = (spec) => { if (!spec || typeof spec === "string") return spec; if (spec.stops) return grad("hg" + JSON.stringify(spec).replace(/[^a-zA-Z0-9]/g, ""), spec.stops); const id = "hp" + JSON.stringify(spec).replace(/[^a-zA-Z0-9]/g, ""); if (defs.querySelector("#" + id)) return `url(#${id})`;
      const s = spec.size || 26, p = el("pattern", { id, patternUnits: "userSpaceOnUse", width: 2 * s, height: 2 * s }, defs), dim = (w, h2) => { p.setAttribute("width", w.toFixed(2)); p.setAttribute("height", h2.toFixed(2)); el("rect", { width: w + 1, height: h2 + 1, fill: spec.a }, p); };
      const ln = (d, w = 2) => el("path", { d, fill: "none", stroke: spec.b, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, p), pg = (pts, f) => el("path", { d: "M" + pts.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" L") + " Z", fill: f, stroke: f, "stroke-width": 0.6 }, p);
      if (spec.pat === "check") { dim(2 * s, 2 * s); el("rect", { width: s, height: s, fill: spec.b }, p); el("rect", { x: s, y: s, width: s, height: s, fill: spec.b }, p); }
      else if (spec.pat === "cubes") { const r = s * 0.62, w = Math.sqrt(3) * r; dim(w, 3 * r); // tumbling blocks: three rhombi to a hexagon
        [[w / 2, r], [0, 2.5 * r], [w, 2.5 * r], [0, -0.5 * r], [w, -0.5 * r]].forEach(([cx, cy]) => { pg([[cx, cy], [cx - w / 2, cy - r / 2], [cx, cy - r], [cx + w / 2, cy - r / 2]], spec.b); pg([[cx, cy], [cx - w / 2, cy - r / 2], [cx - w / 2, cy + r / 2], [cx, cy + r]], spec.a); pg([[cx, cy], [cx + w / 2, cy - r / 2], [cx + w / 2, cy + r / 2], [cx, cy + r]], spec.c); }); }
      else if (spec.pat === "clouds") { dim(2.4 * s, 1.6 * s); const cl = (x0, y0, k) => el("path", { d: `M${x0},${y0} q${2 * k},${-7 * k} ${8 * k},${-3 * k} q${4 * k},${-8 * k} ${12 * k},${-2 * k} q${8 * k},${-2 * k} ${8 * k},${5 * k} z`, fill: spec.b }, p); cl(s * 0.2, s * 0.62, s / 26); cl(s * 1.36, s * 1.42, s / 26);
        if (spec.c) [0.84, 1.56].forEach((yy, i) => el("path", { d: `M${-0.3 * s * i},${yy * s} q${0.3 * s},${-0.14 * s} ${0.6 * s},0 t${0.6 * s},0 t${0.6 * s},0 t${0.6 * s},0 t${0.6 * s},0`, fill: "none", stroke: spec.c, "stroke-width": 2, "stroke-linecap": "round" }, p)); }
      else if (spec.pat === "flame") { const w = 4 * s, y = spec.at || 100; dim(w, 1400); // tongues of flame rising from a hem that sits at y = spec.at in the cloth's own space
        const tong = (dy, k) => `M0,${y + 80} L0,${y - 8 * k + dy} Q${0.25 * s},${y - 20 * k + dy} ${0.5 * s},${y - 56 * k + dy} Q${0.75 * s},${y - 18 * k + dy} ${s},${y - 6 * k + dy} Q${1.3 * s},${y - 22 * k + dy} ${1.5 * s},${y - 40 * k + dy} Q${1.8 * s},${y - 14 * k + dy} ${2 * s},${y - 8 * k + dy} Q${2.3 * s},${y - 26 * k + dy} ${2.5 * s},${y - 62 * k + dy} Q${2.8 * s},${y - 18 * k + dy} ${3 * s},${y - 4 * k + dy} Q${3.3 * s},${y - 20 * k + dy} ${3.5 * s},${y - 36 * k + dy} Q${3.8 * s},${y - 12 * k + dy} ${4 * s},${y - 8 * k + dy} L${4 * s},${y + 80} Z`;
        el("path", { d: tong(0, 1), fill: spec.c || spec.b }, p); el("path", { d: tong(16, 0.7), fill: spec.b }, p); }
      else if (spec.pat === "asanoha") { const w = s, h2 = s * 1.732; dim(w, h2); ln(`M0,0 L${w / 2},${h2 / 2} L${w},0 M0,${h2} L${w / 2},${h2 / 2} L${w},${h2} M0,${h2 / 2} H${w} M${w / 2},0 V${h2} M0,0 V${h2} M${w},0 V${h2}`, 1.5); }
      else if (spec.pat === "web") { const w = s * 3.2; dim(w, w); const c0 = w / 2; let d = ""; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; d += `M${c0},${c0} L${(c0 + Math.cos(a) * w).toFixed(1)},${(c0 + Math.sin(a) * w).toFixed(1)} `; }
        [0.16, 0.3, 0.44].forEach((rr) => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, b = a + Math.PI / 4, R = rr * w, m = a + Math.PI / 8; d += `M${(c0 + Math.cos(a) * R).toFixed(1)},${(c0 + Math.sin(a) * R).toFixed(1)} Q${(c0 + Math.cos(m) * R * 0.8).toFixed(1)},${(c0 + Math.sin(m) * R * 0.8).toFixed(1)} ${(c0 + Math.cos(b) * R).toFixed(1)},${(c0 + Math.sin(b) * R).toFixed(1)} `; } }); ln(d, 1.6); }
      return `url(#${id})`; };

    function make(parent, name, x, y, s, at = 0) {
      const c = D[name]; if (!c) throw new Error("hero: no design " + name); const uid = "h" + (UID++) + name;
      const S = s * c.h, root = G(parent, { opacity: 0 }), body = G(root);
      const keys = [], moves = [{ t: -1, x, y, dur: 0, run: null }], faces = [[-1, "neutral"]], turns = [{ t: -1, v: 0.35, dur: 0 }], hand = [[-1, "relax", "relax"]], blade = [[-1, false]], talks = [], cries = [], accK = [[-1, c.acc || "none"]], markK = [];
      const K = 51, HY = -254, NECK = -180; // head unit, face centre, neck pivot (hip at 0,0; feet at +300)
      // ---------- layers
      const Lback = G(body), Lhair = G(body), Lcape = G(body), LarmF = G(body), LlegF = G(body), LlegN = G(body), Lskirt = G(body), Ltorso = G(body), Lneck = G(body), Lhead = G(body), LneckF = G(body), LarmN = G(body);
      // a tsuzumi drumhead set into the body (Kyogai): lacquer rim, skin, cords
      const drum = (p, cx, cy, rx, ry, rot = 0) => { const g2 = G(p, { transform: `translate(${cx},${cy}) rotate(${rot})` }), dm = c.drums; let cd = ""; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 + 0.3; cd += `M${(Math.cos(a) * (rx + 2)).toFixed(1)},${(Math.sin(a) * (ry + 2)).toFixed(1)} L${(Math.cos(a) * (rx + 9)).toFixed(1)},${(Math.sin(a) * (ry + 9)).toFixed(1)} `; }
        el("path", { d: cd, stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, g2); el("path", { d: cd, stroke: dm.cord, "stroke-width": 3, "stroke-linecap": "round" }, g2);
        el("ellipse", { rx: rx + 4, ry: ry + 4, fill: dm.rim, stroke: INK, "stroke-width": 3 }, g2); el("ellipse", { rx, ry, fill: dm.skin }, g2); el("ellipse", { rx: rx * 0.56, ry: ry * 0.56, fill: "none", stroke: dm.ring || "#BDAE8A", "stroke-width": 2 }, g2); el("path", { d: `M${rx * 0.2},${-ry * 0.8} Q${rx * 0.9},${-ry * 0.4} ${rx * 0.8},${ry * 0.3}`, fill: "none", stroke: "#fff", "stroke-width": 2.4, "stroke-linecap": "round", opacity: 0.7 }, g2); return g2; };
      // ---------- cloak (behind) — rebuilt each frame from pose.cape and motion
      if (c.hood) { path(Lcape, `M${-c.sw + 4},-170 Q${-c.sw + 2},-206 -30,-214 Q0,-220 30,-214 Q${c.sw - 2},-206 ${c.sw - 4},-170 Q0,-150 ${-c.sw + 4},-170 Z`, c.hood, 4.5); el("path", { d: `M-34,-204 Q0,-212 34,-204`, fill: "none", stroke: c.hoodSh || INK, "stroke-width": 4 }, Lcape); }
      const capeP = c.cloak ? path(Lcape, "", c.cloak, 4.5) : null, capeS = c.cloak ? el("path", { d: "", fill: c.cloakSh }, Lcape) : null;
      // ---------- legs: hip joints at (±hw/2, 0); thigh 146, shin 140, foot ~22
      const mkLeg = (p, d) => { const th = G(p), sh = G(th), bg = c.baggy; seg(th, 146, bg ? 54 : 40, bg ? 50 : 31, c.pants, c.pantsSh);
        if (c.drums) drum(th, d * 4, 62, 15, 21, d * 8);
        if (c.odm) { // thigh harness and the blade box hanging on the outside of the thigh
          [44, 98].forEach((yy) => el("path", { d: `M-17,${yy} Q0,${yy + 6} 17,${yy}`, fill: "none", stroke: c.strap, "stroke-width": 7 }, th)); el("path", { d: `M${d * 15},8 L${d * 13},104`, stroke: c.strap, "stroke-width": 6 }, th);
          const bx = G(th, { transform: `translate(${d * 30},10) rotate(${-d * 14})` }); path(bx, "M-11,-6 h22 v112 l-4,7 h-14 l-4,-7 z", "#8F969E", 3.6); el("path", { d: "M4,-2 v106", stroke: "#C9CED4", "stroke-width": 3.5 }, bx);
          el("path", { d: "M-11,26 h22 M-11,56 h22 M-11,86 h22", stroke: "#5E646C", "stroke-width": 2.6 }, bx); path(bx, "M-8,-17 h16 v13 h-16 z", "#4A4F57", 3); }
        sh.setAttribute("transform", "translate(0,146)"); el("circle", { cx: 0, cy: 0, r: bg ? 25 : 15.5, fill: c.pants }, th);
        if (!bg || !c.wraps) seg(sh, 140, 31, 22, bg || c.shorts || c.bareShin ? c.skin : c.pants, bg || c.shorts || c.bareShin ? c.skinSh : c.pantsSh); if (c.shorts) path(th, "M-21,96 L21,96 L19,150 L-19,150 Z", c.pants, 4); if (c.socks) path(sh, "M-13,104 L13,104 L12,140 L-12,140 Z", c.socks, 3.5); if (c.cuffs) path(sh, "M-15,96 L15,96 L14,106 L-14,106 Z", c.pantsSh, 3);
        if (c.wraps) { const y0 = bg ? 62 : 34; path(sh, `M-16,${y0} L16,${y0} L12,140 Q0,146 -12,140 Z`, c.wraps, 4); for (let yy = y0 + 16; yy < 134; yy += 17) el("path", { d: `M${-14 + (yy - y0) * 0.03},${yy + 5} L${14 - (yy - y0) * 0.03},${yy - 5}`, stroke: c.wrapLine || "#B9B4A6", "stroke-width": 2.4, "stroke-linecap": "round" }, sh); el("path", { d: `M9,${y0 + 4} L7,137`, stroke: "rgba(10,8,20,0.16)", "stroke-width": 6, "stroke-linecap": "round" }, sh); }
        if (bg) { path(sh, "M-25,-6 Q-32,44 -15,74 L15,74 Q32,44 25,-6 Z", c.pants, 4.2); el("path", { d: "M11,2 Q22,42 9,70 L15,72 Q31,44 24,-2 Z", fill: c.pantsSh, opacity: 0.9 }, sh); el("path", { d: "M-9,8 Q-13,42 -7,68 M3,12 Q5,42 1,68", fill: "none", stroke: c.pantsSh, "stroke-width": 2.5, "stroke-linecap": "round" }, sh); }
        if (c.boot) { path(sh, "M-17,4 L17,4 L13,140 Q0,150 -13,140 Z", c.boot, 4.2); el("path", { d: "M8,8 L5,138", stroke: c.bootSh, "stroke-width": 7, "stroke-linecap": "round" }, sh); path(sh, "M-18,2 Q0,-6 18,2 L17,14 Q0,8 -17,14 Z", c.bootSh, 3.5); }
        if (c.anklets) [-11, 0, 11].forEach((bx2) => el("circle", { cx: bx2, cy: 128, r: 8.5, fill: c.anklets, stroke: INK, "stroke-width": 3 }, sh));
        const foot = G(sh, { transform: "translate(0,140)" });
        if (c.zori) { path(foot, "M-12,-6 L12,-6 Q27,-2 33,8 L33,11 L-14,11 Q-17,2 -12,-6 Z", c.zori.tabi || c.skin, 3.8); path(foot, "M-17,11 H37 Q40,15 36,18 H-16 Q-20,15 -17,11 Z", c.zori.sole, 3.2); el("path", { d: "M2,-5 L21,7 M2,-5 L4,9", fill: "none", stroke: c.zori.strap, "stroke-width": 4.5, "stroke-linecap": "round" }, foot); }
        else if (c.barefoot) { path(foot, "M-12,-6 L12,-6 Q27,-1 34,9 Q37,16 30,17 L-14,17 Q-17,4 -12,-6 Z", c.skin, 3.8); el("path", { d: "M21,10 v6 M26,10.5 v5.5 M30.5,12 v4", stroke: c.skinSh, "stroke-width": 2, "stroke-linecap": "round" }, foot); }
        else { path(foot, "M-12,-6 L14,-6 Q30,-2 34,10 L34,16 L-14,16 Q-17,4 -12,-6 Z", c.boot || c.shoe || "#333", 4); el("path", { d: "M-14,16 H34", stroke: c.bootSh || c.sole || "#222", "stroke-width": 5 }, foot); }
        if (c.shoeStripe) el("path", { d: "M-6,4 Q8,0 22,8", fill: "none", stroke: c.shoeStripe, "stroke-width": 4 }, foot);
        return { th, sh, d }; };
      const legs = [mkLeg(LlegF, -1), mkLeg(LlegN, 1)];
      // ---------- torso
      const tG = G(Ltorso), sw = c.sw, hw = c.hw;
      const torsoD = `M${-hw - 4},18 L${-hw},-40 Q${-sw + 14},-110 ${-sw + 2},-150 Q${-sw},-176 ${-sw + 18},-180 L${sw - 18},-180 Q${sw},-176 ${sw - 2},-150 Q${sw - 14},-110 ${hw},-40 L${hw + 4},18 Q0,30 ${-hw - 4},18 Z`;
      const robed = c.outfit === "kimono" && c.robe;
      if (!robed) path(tG, torsoD, c.shirt, 4.5); if (!robed) el("path", { d: `M${hw * 0.5},-176 L${sw - 18},-180 Q${sw},-176 ${sw - 2},-150 Q${sw - 14},-110 ${hw},-40 L${hw + 4},18 L${hw * 0.55},20 Z`, fill: c.shirtSh, opacity: 0.7 }, tG);
      if (c.outfit === "scout") {
        path(tG, `M${-hw - 4},-6 L${hw + 4},-6 L${hw + 4},18 Q0,30 ${-hw - 4},18 Z`, c.pants, 4); // trouser top
        // harness: shoulder straps, chest strap, belt, hip straps
        el("path", { d: `M-24,-180 L-20,-24 M24,-180 L20,-24`, stroke: c.strap, "stroke-width": 8, fill: "none" }, tG);
        el("path", { d: `M${-sw + 14},-118 Q0,-108 ${sw - 14},-118`, stroke: c.strap, "stroke-width": 7, fill: "none" }, tG);
        path(tG, `M${-hw - 2},-30 L${hw + 2},-30 L${hw + 3},-8 L${-hw - 3},-8 Z`, c.strap, 3.5); path(tG, "M-9,-28 h18 v18 h-18 z", "#B9A06A", 3);
        el("path", { d: `M${-hw},-12 L-14,22 M${hw},-12 L14,22`, stroke: c.strap, "stroke-width": 7 }, tG);
        // cropped jacket, open at the front, collar, Wings of Freedom on the chest
        const jk = (d) => `M${d * 14},-178 L${d * (sw - 18)},-182 Q${d * (sw + 4)},-178 ${d * (sw + 2)},-150 L${d * (sw - 6)},-92 L${d * 22},-88 L${d * 12},-150 Z`;
        path(tG, jk(-1), c.jacket, 4.5); path(tG, jk(1), c.jacket, 4.5);
        el("path", { d: `M${sw - 8},-150 L${sw - 12},-94 L${sw - 26},-92 Q${sw - 16},-120 ${sw - 14},-160 Z`, fill: c.jacketSh }, tG);
        el("path", { d: `M-16,-176 L-10,-140 M16,-176 L10,-140`, stroke: c.jacketSh, "stroke-width": 3 }, tG);
        path(tG, "M-30,-184 L-12,-150 L-4,-178 Z", c.jacket, 3.5); path(tG, "M30,-184 L12,-150 L4,-178 Z", c.jacket, 3.5);
        const wf = G(tG, { transform: `translate(${-sw + 30},-136)` }); path(wf, "M-12,-13 h24 v14 q-12,14 -24,0 z", "#F4F1EA", 3);
        el("path", { d: "M-9,-9 q7,1 9,13 M9,-9 q-7,1 -9,13", fill: "none", stroke: "#2F5FA8", "stroke-width": 3.4 }, wf); el("path", { d: "M-6,-10 q4,6 6,14 M6,-10 q-4,6 -6,14", fill: "none", stroke: "#F4F1EA", "stroke-width": 1.4 }, wf);
        if (c.odm) { // gas canisters and the central unit peek out at the hips
          [-1, 1].forEach((d) => { path(tG, `M${d * (hw + 2)},-26 l${d * 18},-4 l${d * 4},20 l${-d * 18},6 z`, "#5E646C", 3.5); el("circle", { cx: d * (hw + 14), cy: -16, r: 5, fill: "#C9CED4", stroke: INK, "stroke-width": 2.5 }, tG); }); }
      }
      if (c.outfit === "hoodie") { const hd2 = `M${-hw - 6},26 L${-hw - 2},-40 Q${-sw + 12},-110 ${-sw + 2},-150 Q${-sw},-178 ${-sw + 18},-182 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 2},-40 L${hw + 6},26 Q0,36 ${-hw - 6},26 Z`;
        path(tG, hd2, c.top, 4.5); el("path", { d: `M${hw * 0.45},-180 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 2},-40 L${hw + 6},26 L${hw * 0.5},30 Z`, fill: c.topSh, opacity: 0.85 }, tG);
        path(tG, "M-30,-60 L30,-60 L36,-14 L-36,-14 Z", c.top, 3.5); el("path", { d: "M-8,-176 L-10,-120 M8,-176 L10,-124", stroke: "#1E1E22", "stroke-width": 3 }, tG); el("circle", { cx: -10, cy: -118, r: 3.5, fill: "#1E1E22" }, tG); el("circle", { cx: 10, cy: -122, r: 3.5, fill: "#1E1E22" }, tG);
        path(tG, `M${-hw - 6},14 L${hw + 6},14 L${hw + 6},28 Q0,36 ${-hw - 6},28 Z`, c.topSh, 3.5); }
      if (c.outfit === "tee") { path(tG, `M${-hw - 4},26 L${-hw - 2},-40 Q${-sw + 12},-110 ${-sw + 2},-150 Q${-sw},-178 ${-sw + 18},-182 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 2},-40 L${hw + 4},26 Z`, c.top, 4.5);
        path(tG, "M-16,-182 L0,-168 L-6,-160 L-22,-176 Z M16,-182 L0,-168 L6,-160 L22,-176 Z", c.topSh, 3); [-140, -110].forEach((yy) => el("circle", { cx: 0, cy: yy, r: 3.5, fill: "#F4F4F0", stroke: INK, "stroke-width": 1.6 }, tG)); }
      if (c.outfit === "gown") { path(tG, `M${-hw - 10},30 L${-hw - 4},-40 Q${-sw + 12},-110 ${-sw + 2},-150 Q${-sw},-178 ${-sw + 18},-182 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 4},-40 L${hw + 10},30 Z`, c.top, 4.5); [-150, -120, -90].forEach((yy) => el("circle", { cx: 0, cy: yy, r: 4, fill: "#F4F4F0", stroke: INK, "stroke-width": 2 }, tG)); path(Lneck, "M-16,-206 L16,-206 L18,-180 L-18,-180 Z", c.top, 3.5); }
      if (c.outfit === "noir") { // white shirt, tie, buttoned vest, belt (a coat goes on top as a slim haori)
        path(tG, "M-8,-178 L8,-178 L10,-122 L0,-104 L-10,-122 Z", c.tie, 3);
        path(tG, `M${-hw - 5},20 L${-hw - 1},-40 Q${-sw + 12},-110 ${-sw + 6},-150 L-24,-180 L0,-96 L24,-180 L${sw - 6},-150 Q${sw - 12},-110 ${hw + 1},-40 L${hw + 5},20 Q0,32 ${-hw - 5},20 Z`, c.vest, 4.2);
        el("path", { d: `M${hw * 0.5},-150 L${sw - 6},-150 Q${sw - 12},-110 ${hw + 1},-40 L${hw + 5},20 L${hw * 0.55},24 Z`, fill: c.vestSh, opacity: 0.8 }, tG);
        el("path", { d: "M0,-96 V18", stroke: "#0E0F14", "stroke-width": 2.6 }, tG); [-74, -48, -22].forEach((yy) => el("circle", { cx: 0, cy: yy, r: 4.6, fill: c.button || "#C9A24E", stroke: INK, "stroke-width": 2 }, tG));
        path(tG, `M${-hw - 5},2 L${hw + 5},2 L${hw + 5},16 L${-hw - 5},16 Z`, c.belt || "#5A3A24", 3); path(tG, "M-9,0 h18 v18 h-18 z", "#C9A24E", 2.6); }
      if (c.outfit === "jjk") { // Jujutsu High uniform: dark, high collar, closed front with a line of buttons
        const jk = `M${-hw - 6},26 L${-hw - 2},-40 Q${-sw + 12},-110 ${-sw + 2},-150 Q${-sw},-178 ${-sw + 18},-182 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 2},-40 L${hw + 6},26 Q0,36 ${-hw - 6},26 Z`;
        path(tG, jk, c.jacket, 4.5); el("path", { d: `M${hw * 0.45},-180 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 2},-40 L${hw + 6},26 L${hw * 0.5},30 Z`, fill: c.jacketSh, opacity: 0.85 }, tG);
        const cx0 = c.closure === "offset" ? sw * 0.3 : 0; el("path", { d: c.closure === "offset" ? `M${cx0 - 4},-178 Q${cx0 + 2},-90 ${cx0 - 6},26` : "M0,-176 V24", fill: "none", stroke: "#0E1018", "stroke-width": 3 }, tG); if (c.zip) el("path", { d: "M0,-176 V24", stroke: "#8A8698", "stroke-width": 2, "stroke-dasharray": "3 3" }, tG); (c.buttons || [-150, -110, -70, -30]).forEach((yy) => { el("circle", { cx: cx0, cy: yy, r: 6.5, fill: c.button || "#D8B24A", stroke: INK, "stroke-width": 2.5 }, tG); if (c.spiral) el("path", { d: `M${cx0 - 3},${yy} a3,3 0 1,1 3,3`, fill: "none", stroke: "#8A6A20", "stroke-width": 1.6 }, tG); });
        if (c.skirt) { path(tG, `M${-hw - 8},6 L${hw + 8},6 L${hw + 30},96 Q0,108 ${-hw - 30},96 Z`, c.skirt, 4.2); [-24, -8, 8, 24].forEach((xx) => el("path", { d: `M${xx * 0.8},12 L${xx * 1.3},98`, stroke: c.jacketSh, "stroke-width": 3 }, tG)); path(tG, `M${-hw - 8},-4 L${hw + 8},-4 L${hw + 8},10 L${-hw - 8},10 Z`, c.belt || "#3A2A22", 3); }
        if (c.pouch) path(tG, `M${hw - 4},-6 h22 v26 h-22 z`, c.pouch, 3); }
      if (c.outfit === "corps") { // Demon Slayer Corps uniform: dark closed jacket, standing collar, white belt, hakama trousers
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
        el("path", { d: `M${-sw + 22},-114 Q${-sw * 0.4},-98 -4,-114 M4,-114 Q${sw * 0.4},-98 ${sw - 22},-114 M0,-152 V-62 M-20,-84 Q0,-78 20,-84 M-18,-58 Q0,-52 18,-58`, fill: "none", stroke: c.skinSh, "stroke-width": 3, "stroke-linecap": "round" }, tG); if (c.drums) drum(tG, 0, -72, 23, 23, 0);
        if (c.bands) el("path", { d: `M${-sw + 20},-136 Q0,-118 ${sw - 20},-136 M${-hw - 2},-96 Q0,-84 ${hw + 2},-96 M${-hw - 4},-66 Q0,-56 ${hw + 4},-66 M-9,-176 L-9,-150 M9,-176 L9,-150`, fill: "none", stroke: c.bands, "stroke-width": 6.5, "stroke-linecap": "round" }, tG);
        if (c.openVest) [-1, 1].forEach((d) => { path(tG, `M${d * (sw - 4)},-178 L${d * 26},-184 L${d * 34},-112 L${d * (hw + 8)},-74 Q${d * (sw + 2)},-120 ${d * (sw - 4)},-178 Z`, c.openVest, 4); }); }
      // the kimono skirt (between the legs and the torso), rebuilt each frame
      const skirtP = robed ? path(Lskirt, "", cloth(c.skirt || c.top), 4.5) : null, skirtS = robed ? el("path", { d: "", fill: c.topSh || SHADE }, Lskirt) : null, skirtL = robed ? el("path", { d: "", fill: "none", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, Lskirt) : null;
      // haori (open coat): the back panel hangs behind the legs, the two front panels and the sleeves are rebuilt each frame.
      // Index 1 (+x) is the character's own left while the body is not mirrored.
      const hao = c.haori ? { L: cloth(c.haori.left || c.haori.fill), R: cloth(c.haori.right || c.haori.fill) } : null;
      const haoBack = hao ? path(Lback, "", hao.R, 4.5) : null, haoBackSh = hao ? el("path", { d: "", fill: "rgba(10,8,20,0.36)" }, Lback) : null;
      const haoP = hao ? [path(tG, "", hao.R, 4.5), path(tG, "", hao.L, 4.5)] : null, haoB = hao && c.haori.band ? [path(tG, "", c.haori.band, 2.6), path(tG, "", c.haori.band, 2.6)] : null, haoS = hao ? el("path", { d: "", fill: SHADE }, tG) : null;
      if (c.box) { const bx = G(Lback); path(bx, `M${-sw - 42},-206 L${-sw + 36},-206 L${-sw + 36},-28 L${-sw - 42},-28 Z`, c.box, 4.5); el("path", { d: `M${-sw - 42},-206 L${-sw - 24},-206 L${-sw - 24},-28 L${-sw - 42},-28 Z`, fill: "rgba(10,8,20,0.22)" }, bx); el("path", { d: `M${-sw - 42},-178 H${-sw + 36} M${-sw - 42},-56 H${-sw + 36}`, stroke: INK, "stroke-width": 3 }, bx);
        [-1, 1].forEach((d) => { const sd = `M${d * (sw - 24)},-184 Q${d * (sw - 6)},-142 ${d * (sw - 18)},-100`; el("path", { d: sd, fill: "none", stroke: INK, "stroke-width": 12, "stroke-linecap": "round" }, tG); el("path", { d: sd, fill: "none", stroke: "#6E4A2E", "stroke-width": 7, "stroke-linecap": "round" }, tG); }); }
      const saya = c.katana && !c.katana.noSaya ? G(Lback, { transform: `translate(${hw + 4},-30) rotate(70)` }) : null; let sayaHilt = null;
      if (saya) { const kt = c.katana; path(saya, "M-7,0 L7,0 L5,170 Q0,180 -5,170 Z", kt.saya || "#1B1B1F", 3.6); el("path", { d: "M3,8 L2,162", stroke: "rgba(255,255,255,0.22)", "stroke-width": 3 }, saya);
        sayaHilt = G(tG, { transform: `translate(${hw - 2},-28) rotate(70)` }); path(sayaHilt, "M-5.5,-52 h11 v50 h-11 z", kt.grip || "#2A2A2E", 3); el("path", { d: "M-5,-44 L5,-36 M-5,-32 L5,-24 M-5,-20 L5,-12", stroke: kt.wrap || "#E8E4DA", "stroke-width": 2 }, sayaHilt); path(sayaHilt, "M-14,-5 h28 v7 h-28 z", kt.guard || "#1B1B1F", 3); }
      const lhP = c.longHair ? path(Lhair, "", grad(uid + "lh", c.longHair.stops), 4.5) : null;
      // ---------- neck, scarf / cravat
      path(Lneck, "M-12,-236 L12,-236 L14,-172 L-14,-172 Z", c.skin, 4); el("path", { d: "M-12,-236 L12,-236 L13,-196 Q0,-188 -13,-196 Z", fill: c.skinSh }, Lneck);
      if (c.outfit === "jjk" && c.collar && !c.collarTall) { path(Lneck, "M-25,-212 L25,-212 L28,-174 Q0,-166 -28,-174 Z", c.collar, 4.2); el("path", { d: "M-22,-206 L22,-206", stroke: c.jacketSh, "stroke-width": 2.5 }, Lneck); if (c.shirtCollar) path(Lneck, "M-24,-212 L-6,-212 L-14,-200 Z M24,-212 L6,-212 L14,-200 Z", "#F4F1EA", 3); }
      if (c.outfit === "noir") path(Lneck, "M-28,-208 L-3,-190 L-18,-166 Z M28,-208 L3,-190 L18,-166 Z", "#F6F3EC", 3.2);
      if (c.outfit === "bare") { el("path", { d: "M-12.5,-190 L12.5,-190 L20,-168 L-20,-168 Z", fill: c.skin }, Lneck); el("path", { d: "M-14,-190 Q-22,-180 -40,-177 M14,-190 Q22,-180 40,-177 M-34,-166 Q-16,-160 -4,-166 M4,-166 Q16,-160 34,-166", fill: "none", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, Lneck); }
      if (c.outfit === "corps") { path(Lneck, "M-24,-199 L-5,-196 L0,-188 L5,-196 L24,-199 L28,-172 Q0,-164 -28,-172 Z", c.collar, 4.2); el("path", { d: "M0,-188 V-170", stroke: "#0B0A0E", "stroke-width": 2.6 }, Lneck); el("path", { d: "M-22,-195 L-6,-192 M22,-195 L6,-192", stroke: c.collarTrim || "#F4F1EA", "stroke-width": 2.6, "stroke-linecap": "round" }, Lneck); }
      if (c.funnelHood) { path(LneckF, "M-33,-206 Q-40,-190 -32,-172 Q0,-160 32,-172 Q40,-190 33,-206 Q0,-196 -33,-206 Z", c.funnelHood, 4.5); el("path", { d: "M-30,-198 Q0,-188 30,-198", fill: "none", stroke: "#8E2028", "stroke-width": 3 }, LneckF); [-192, -180].forEach((yy) => el("circle", { cx: 20, cy: yy, r: 5, fill: "#D8B24A", stroke: INK, "stroke-width": 2.2 }, LneckF)); }
      if (c.collarTall) { path(LneckF, `M-30,${c.collarTall} Q-34,-196 -28,-172 Q0,-162 30,-172 Q36,-200 34,${c.collarTall - 10} Q0,${c.collarTall + 4} -30,${c.collarTall} Z`, c.collar, 4.5); el("path", { d: `M10,${c.collarTall - 2} L12,-170`, stroke: c.jacketSh, "stroke-width": 3 }, LneckF); if (!c.zip) el("circle", { cx: 24, cy: -200, r: 5.5, fill: "#D8B24A", stroke: INK, "stroke-width": 2.2 }, LneckF); }
      if (c.cravat) { path(Lneck, "M-17,-188 Q0,-196 17,-188 L13,-170 Q22,-150 8,-136 Q0,-142 -8,-136 Q-22,-150 -13,-170 Z", "#F7F5F0", 3.5); el("path", { d: "M-4,-170 L-2,-140 M5,-168 L4,-142", stroke: "#CFCBC2", "stroke-width": 2.5 }, Lneck); }
      if (c.scarf) { path(Lneck, "M-40,-196 Q-46,-178 -34,-166 Q0,-150 34,-166 Q46,-178 40,-196 Q20,-206 0,-204 Q-20,-206 -40,-196 Z", c.scarf, 4.5);
        el("path", { d: "M-30,-172 Q0,-160 30,-172 M-34,-186 Q-10,-176 10,-186", fill: "none", stroke: c.scarfSh, "stroke-width": 4 }, Lneck); }
      // ---------- arms (shoulders at ±(sw-10), -168): upper 108, fore 100
      const mkArm = (p, d) => { const ua = G(p), fa = G(ua), hd = G(fa), wide = hao && !c.haori.slim ? (d > 0 ? hao.L : hao.R) : c.sleeve ? cloth(c.sleeve) : null, bkk = c.bulk || 1;
        const armF = wide && c.haori && c.haori.arm ? cloth(c.haori.arm) : wide, slvF = wide && c.haori && c.haori.slv ? cloth(c.haori.slv) : wide;
        const uaP = seg(ua, 104, wide ? 40 : 31 * bkk, wide ? 40 : 25 * bkk, armF || c.jacket || c.shirt, wide ? SHADE : (c.jacketSh || c.shirtSh)); if (c.drums) drum(ua, d * 9, 4, 14, 20, d * 14); if (c.pads) { path(ua, "M-24,-12 L24,-12 L30,34 L0,44 L-30,34 Z", c.pads, 3.6); el("path", { d: "M-10,8 L10,2 L10,18 L-10,22 Z", fill: c.padLight || "#FFE04A", stroke: INK, "stroke-width": 2 }, ua); }
        fa.setAttribute("transform", "translate(0,104)"); const elb = el("circle", { r: wide ? 19 : 13 * bkk, fill: armF || c.jacket || c.shirt }, fa); seg(fa, 96, 25 * bkk, 20 * bkk, c.shortSleeve ? c.skin : (c.jacket || c.shirt), c.shortSleeve ? c.skinSh : (c.jacketSh || c.shirtSh)); if (c.rolled) path(fa, "M-14,20 L14,20 L13,34 L-13,34 Z", c.jacketSh, 3.5);
        if (c.bands) { el("path", { d: "M-14,34 L14,30 M-13,58 L13,54 M-12,82 L12,78", stroke: c.bands, "stroke-width": 7, "stroke-linecap": "butt", fill: "none" }, ua); el("path", { d: "M-11,22 L11,18 M-10,44 L10,40 M-9,66 L9,62", stroke: c.bands, "stroke-width": 6.5, fill: "none" }, fa); }
        if (c.outfit === "scout") el("path", { d: "M-10,92 L10,92", stroke: c.jacketSh, "stroke-width": 7 }, fa);
        const slv = wide ? path(fa, "", slvF, 4.2) : null, slvSh = wide ? el("path", { d: "", fill: SHADE }, fa) : null;
        hd.setAttribute("transform", "translate(0,96)"); const hs = {};
        hs.relax = G(hd); path(hs.relax, "M-9,0 L9,0 Q12,14 8,26 Q0,32 -6,26 Q-12,14 -9,0 Z", c.skin, 3.5); el("path", { d: "M-2,14 v10 M3,13 v10", stroke: c.skinSh, "stroke-width": 2 }, hs.relax);
        hs.open = G(hd); path(hs.open, "M-10,0 L10,0 L12,22 Q13,34 4,36 L-6,36 Q-13,30 -11,20 Z M10,8 Q20,12 18,22", c.skin, 3.5); el("path", { d: "M-6,22 v12 M-1,22 v14 M4,22 v12", stroke: c.skinSh, "stroke-width": 2 }, hs.open);
        hs.fist = G(hd); path(hs.fist, "M-12,2 Q-14,22 -6,26 L8,26 Q15,22 13,2 Z", c.skin, 3.8); el("path", { d: "M-8,12 h18 M-8,19 h17", stroke: c.skinSh, "stroke-width": 2.2 }, hs.fist);
        hs.point = G(hd); path(hs.point, "M-12,2 Q-14,20 -6,24 L8,24 Q15,20 13,2 Z", c.skin, 3.8); path(hs.point, "M-2,22 L-3,46 Q0,50 3,46 L4,22", c.skin, 3);
        hs.grip = G(hd); const bl = G(hs.grip), bd = G(bl); // handle + blade (rotates by bL/bR)
        if (c.katana) { if (d > 0) { const kt = c.katana; path(bl, "M-5.5,-42 h11 v56 h-11 z", kt.grip || "#2A2A2E", 3); el("path", { d: "M-5,-34 L5,-26 M-5,-22 L5,-14 M-5,-10 L5,-2", stroke: kt.wrap || "#E8E4DA", "stroke-width": 2 }, bl);
            if (kt.umbrella) { path(bd, "M-5,14 L5,14 Q20,60 15,150 Q9,205 3,228 L0,262 L-3,228 Q-9,205 -15,150 Q-20,60 -5,14 Z", kt.blade, 3.6); el("path", { d: "M0,22 V226 M-9,60 Q-12,140 -5,214 M9,60 Q12,140 5,214", fill: "none", stroke: kt.edge, "stroke-width": 2.6 }, bd); path(bd, "M-3,228 L3,228 L1.5,266 L-1.5,266 Z", kt.guard, 2.2); el("path", { d: "M0,-44 q0,-26 20,-26 q18,0 18,18", fill: "none", stroke: INK, "stroke-width": 15, "stroke-linecap": "round" }, bl); el("path", { d: "M0,-44 q0,-26 20,-26 q18,0 18,18", fill: "none", stroke: kt.grip, "stroke-width": 9, "stroke-linecap": "round" }, bl); } else if (kt.thin) { path(bd, "M-2.6,16 L2.6,16 L2.2,186 L5,196 L0,226 L-5,196 L-2.2,186 Z", kt.blade, 2.6); } else { path(bd, "M-6.5,16 L6.5,16 Q12,120 6.5,208 L1,224 Q-9,120 -6.5,16 Z", kt.blade, 3.2); el("path", { d: "M-4.2,20 Q-6.6,120 0.6,216", fill: "none", stroke: kt.edge || "#C9CED4", "stroke-width": 3.4 }, bd); } path(bl, "M-15,10 h30 v7 h-30 z", kt.guard || "#1B1B1F", 3); } }
        else { path(bl, "M-5,-6 h10 v20 h-10 z", "#4A4F57", 3); path(bd, "M-6,12 L6,12 L5,196 L-1,206 L-5,196 Z", "#DCE2E8", 3.2); el("path", { d: "M2,16 L1.6,194", stroke: "#FFFFFF", "stroke-width": 2.5 }, bd); el("path", { d: "M-6,60 h12 M-6,110 h12 M-6,160 h12", stroke: "#AEB6BF", "stroke-width": 1.6 }, bd); }
        path(hs.grip, "M-12,2 Q-14,22 -6,26 L8,26 Q15,22 13,2 Z", c.skin, 3.8); el("path", { d: "M-8,12 h18 M-8,19 h17", stroke: c.skinSh, "stroke-width": 2.2 }, hs.grip);
        hs.hammer = G(hd); path(hs.hammer, "M-3,-30 L3,-30 L4,40 L-4,40 Z", "#8A5A34", 3); path(hs.hammer, "M-16,-46 L16,-46 L18,-28 L-18,-28 Z", "#9AA2AC", 3.5); path(hs.hammer, "M-12,2 Q-14,22 -6,26 L8,26 Q15,22 13,2 Z", c.skin, 3.8);
        hs.flowers = G(hd); el("path", { d: "M-2,10 L-14,-46 M2,10 L4,-54 M6,10 L20,-44", stroke: "#4E8A3E", "stroke-width": 4, fill: "none" }, hs.flowers); path(hs.flowers, "M-16,-4 L16,-4 L10,22 L-10,22 Z", "#F4EEE0", 3);
        [[-14, -50, "#F4F4F0"], [4, -60, "#F2C230"], [20, -48, "#E88AA0"], [-4, -42, "#F4F4F0"]].forEach(([fx, fy, fc]) => { el("circle", { cx: fx, cy: fy, r: 10, fill: fc, stroke: INK, "stroke-width": 2.5 }, hs.flowers); el("circle", { cx: fx, cy: fy, r: 3, fill: "#D8A030" }, hs.flowers); });
        path(hs.flowers, "M-12,2 Q-14,22 -6,26 L8,26 Q15,22 13,2 Z", c.skin, 3.8);
        hs.dog = G(hd); path(hs.dog, "M-13,0 Q-16,24 -4,30 L10,30 Q17,22 14,0 Z", c.skin, 3.8); path(hs.dog, "M-10,0 L-12,-22 L-4,-4 M4,-4 L10,-22 L12,0", c.skin, 3.2); el("path", { d: "M-6,16 h14", stroke: c.skinSh, "stroke-width": 2 }, hs.dog);
        return { ua, fa, hs, bl, bd, d, hd, slv, slvSh, uaP, elb }; };
      const arms = [mkArm(LarmF, -1), mkArm(LarmN, 1)];
      // ---------- head
      const hG = G(Lhead), hBack = G(hG), hFace = G(hG), hFront = G(hG);
      const earG = c.earrings ? [-1, 1].map(() => { const g2 = G(hFace); el("path", { d: "M0,0 V8", stroke: INK, "stroke-width": 2 }, g2); path(g2, "M-8,8 h16 v33 h-16 z", "#F6F2E8", 2.6); el("circle", { cx: 0, cy: 18, r: 5, fill: "#D2352E" }, g2); el("path", { d: "M-5,28 h10 M-5,32.5 h10 M-5,37 h10", stroke: "#3A2A2A", "stroke-width": 1.6 }, g2); return g2; }) : null;
      const parts = { back: path(hBack, "", c.backGrad ? grad(uid + "bk", c.backGrad) : (c.backCol || c.hairSh), 4.5),
        earL: c.ears ? path(hFace, "", c.skin, 3.8) : null, earR: c.ears ? path(hFace, "", c.skin, 3.8) : null, face: path(hFace, "", c.skin, 4.8) };
      parts.cut = c.undercut ? [el("path", { d: "", fill: c.shaved, opacity: 0.85 }, hFace), el("path", { d: "", fill: c.shaved, opacity: 0.85 }, hFace)] : null;
      const clipId = uid + "face"; const cp = el("clipPath", { id: clipId }, defs); const faceClip = el("path", { d: "" }, cp);
      parts.shadeHair = el("path", { d: "", fill: c.skinSh, "clip-path": `url(#${clipId})` }, hFace);
      parts.shadeJaw = el("path", { d: "", fill: c.skinSh, opacity: 0.8, "clip-path": `url(#${clipId})` }, hFace);
      const scarP = c.scar ? el("path", { d: "", fill: c.scar.col, stroke: c.scar.line || "#451E1E", "stroke-width": 1.6, "clip-path": `url(#${clipId})` }, hFace) : null, dotsP = c.dots ? el("path", { d: "", fill: c.dots.col, "clip-path": `url(#${clipId})` }, hFace) : null,
        fmP = c.fmarks ? el("path", { d: "", fill: "none", stroke: c.fmarks.col, "stroke-width": c.fmarks.w || 3, "stroke-linecap": "round", "stroke-linejoin": "round", "clip-path": `url(#${clipId})` }, hFace) : null;
      const eyeG = G(hFace), eyes = [-1, 1].map((d) => { const g = G(eyeG), id = uid + "eye" + d, ecp = el("clipPath", { id }, defs), clipP = el("path", { d: "" }, ecp);
        const white = el("path", { d: "", fill: c.eye.sclera || "#FFFFFF" }, g), ig = G(g, { "clip-path": `url(#${id})` });
        const iris = el("ellipse", { fill: grad(uid + "ir", [[0, c.eye.iris[1]], [0.55, c.eye.iris[0]], [1, c.eye.iris[2]]]) }, ig), pupil = el("ellipse", { fill: c.eye.pupil || "#101014" }, ig), ring = el("ellipse", { fill: "none", stroke: c.eye.iris[1], "stroke-width": 2 }, ig);
        const hi1 = el("ellipse", { fill: "#FFFFFF" }, ig), hi2 = el("circle", { fill: "#FFFFFF", opacity: 0.85 }, ig), lidSh = el("path", { d: "", fill: "#000", opacity: 0.16 }, ig);
        const lid = el("path", { d: "", fill: INK }, g), low = el("path", { d: "", fill: "none", stroke: INK, "stroke-width": 2.2, "stroke-linecap": "round" }, g), bag = c.eye.bags ? el("path", { d: "", fill: "none", stroke: "#8A7A72", "stroke-width": 2, "stroke-linecap": "round" }, g) : null;
        const closed = el("path", { d: "", fill: "none", stroke: INK, "stroke-width": 4.5, "stroke-linecap": "round" }, g);
        return { d, g, clipP, white, iris, pupil, ring, hi1, hi2, lidSh, lid, low, bag, closed, ig }; });
      const brows = [-1, 1].map(() => el("path", { d: "", fill: c.brow.col || c.hairSh }, hFace));
      const nose = el("path", { d: "", fill: "none", stroke: "#B9806A", "stroke-width": 2.4, "stroke-linecap": "round" }, hFace);
      const mouth = el("path", { d: "", fill: "#6A2426", stroke: INK, "stroke-width": 3.2, "stroke-linejoin": "round", "stroke-linecap": "round" }, hFace);
      const teeth = el("path", { d: "", fill: "#FFFFFF" }, hFace), tongue = el("path", { d: "", fill: "#C9575A" }, hFace);
      const slits = c.slits ? el("path", { d: "", fill: "none", stroke: "#2A2020", "stroke-width": 2.4, "stroke-linecap": "round" }, hFace) : null, wr = c.old ? el("path", { d: "", fill: "none", stroke: "#9A6E58", "stroke-width": 2.6, "stroke-linecap": "round" }, hFace) : null, spot = c.old ? el("ellipse", { rx: 5, ry: 4, fill: "#C8A888", opacity: 0.8 }, hFace) : null;
      const blush = [-1, 1].map(() => el("path", { d: "", fill: "none", stroke: "#E58A80", "stroke-width": 2, opacity: 0 }, hFace));
      const tears = el("path", { d: "", fill: "#BFE3F7", stroke: "#5A9CC6", "stroke-width": 2, opacity: 0 }, hFace);
      const marksG = G(hFace, { style: "display:none" }), markP = el("path", { d: "", fill: "none", stroke: "#1A1414", "stroke-width": 3.6, "stroke-linecap": "round" }, marksG), markE = el("path", { d: "", fill: "#B02A2A", stroke: INK, "stroke-width": 2 }, marksG);
      const rectS = path(hFace, "", "#2A1818", 3.2); rectS.style.display = "none"; const beard = c.beard ? el("path", { d: "", fill: c.beard, stroke: INK, "stroke-width": 2.4 }, hFace) : null;
      const blind = path(hFace, "", "#141418", 4); blind.style.display = "none"; const shades = G(hFace, { style: "display:none" }); const shL = el("ellipse", { fill: "#141418", stroke: INK, "stroke-width": 3 }, shades), shR = el("ellipse", { fill: "#141418", stroke: INK, "stroke-width": 3 }, shades), shB = el("path", { d: "", fill: "none", stroke: INK, "stroke-width": 3 }, shades);
      // Nezuko's bamboo muzzle; Urokodaki's tengu mask
      const muz = G(hFace, { style: "display:none" }), muzS = el("path", { d: "", fill: "none", stroke: "#C8443E", "stroke-width": 5, "stroke-linecap": "round" }, muz), muzT = path(muz, "", "#8DA86A", 3.4), muzN = el("path", { d: "", fill: "none", stroke: "#4E7A3C", "stroke-width": 2.4, "stroke-linecap": "round" }, muz);
      const ten = G(hFace, { style: "display:none" }), tenF = path(ten, "", "#A8303F", 4.6), tenSh = el("path", { d: "", fill: "#6E1826", opacity: 0.6, "clip-path": `url(#${clipId})` }, ten), tenE = el("path", { d: "", fill: "#F2D24A", stroke: INK, "stroke-width": 2.6, "stroke-linejoin": "round" }, ten), tenB = el("path", { d: "", fill: "#17171B" }, ten), tenM = el("path", { d: "", fill: "none", stroke: INK, "stroke-width": 3.4, "stroke-linecap": "round" }, ten), tenN = path(ten, "", "#B63A48", 4.2);
      parts.strands = (c.strands || []).map(() => path(hFront, "", c.hair, 3.6)); parts.capF = el("path", { d: "", fill: c.hair }, hFront); parts.capL = path(hFront, "", "none", 4.6);
      parts.front = c.strands ? null : path(hFront, "", c.hair, 4.5); parts.hi = (c.hiArcs || []).map(() => el("path", { d: "", fill: "none", stroke: c.hairHi ? c.hairHi : "#fff", "stroke-width": c.hiW || 9, "stroke-linecap": "round", "stroke-dasharray": "26 10", opacity: c.hiOp || 0.95 }, hFront));
      parts.frontSh = el("path", { d: "", fill: "none", stroke: INK, "stroke-width": 2.4, "stroke-linecap": "round", opacity: 0.55 }, hFront);
      // the warding (fox) mask worn at the side of the head; a hair ribbon
      const mkFox = (fox) => { const RD = "#B5282C"; path(fox, "M-30,-22 L-22,-46 L-8,-28 Q0,-31 8,-28 L22,-46 L30,-22 Q34,6 14,26 Q0,36 -14,26 Q-34,6 -30,-22 Z", "#F6F3EC", 3.8); el("path", { d: "M-24,-39 L-21,-30 L-15,-32 Z M24,-39 L21,-30 L15,-32 Z", fill: RD }, fox);
        el("path", { d: "M-20,-3 Q-12,-13 -4,-2 Q-12,2 -20,-3 Z M4,-2 Q12,-13 20,-3 Q12,2 4,-2 Z", fill: "#17171B", stroke: RD, "stroke-width": 2.8, "stroke-linejoin": "round" }, fox); el("path", { d: "M-3,11 L3,11 L0,16 Z", fill: INK }, fox);
        el("path", { d: "M-8,21 Q0,25 8,21", fill: "none", stroke: INK, "stroke-width": 2.2, "stroke-linecap": "round" }, fox); el("circle", { cx: -12, cy: 20, r: 2.8, fill: RD }, fox); el("circle", { cx: 12, cy: 20, r: 2.8, fill: RD }, fox);
        el("path", { d: "M-18,-15 Q-8,-21 2,-18", fill: "none", stroke: RD, "stroke-width": 2.8, "stroke-dasharray": "4 4.5", "stroke-linecap": "round" }, fox);
        el("circle", { cx: 14, cy: -19, r: 5, fill: RD }, fox); el("path", { d: "M14,-27 v-3 M20.5,-24 l2.4,-2 M22.5,-18 l3,0.4 M7.5,-24 l-2.2,-2.2", stroke: RD, "stroke-width": 1.9, "stroke-linecap": "round" }, fox); return fox; };
      const fox = mkFox(G(hFront, { style: "display:none" })), foxB = mkFox(G(hBack, { style: "display:none" })); hBack.insertBefore(foxB, hBack.firstChild);
      const rib = c.ribbon ? path(hFront, "", c.ribbon, 3) : null;
      // ---------- the head drawn for a given turn and expression
      const om = c.omni ? G(hFront) : null, omE = {};
      if (om) { const o = c.omni, ht = o.hat; omE.plate = path(om, "", o.plate, 4.4); omE.hi = el("path", { d: "", fill: "#FFFFFF", opacity: 0.1 }, om); omE.jaw = path(om, "", o.jaw, 3.4);
        omE.seam = el("path", { d: "", fill: "none", stroke: "#000", "stroke-width": 2.4, opacity: 0.55, "stroke-linecap": "round" }, om);
        omE.gl = o.glasses ? el("path", { d: "", fill: "rgba(205,232,255,0.5)", stroke: INK, "stroke-width": 4 }, om) : null;
        omE.glow = el("path", { d: "", fill: o.eye, opacity: 0.32 }, om); omE.eye = el("path", { d: "", fill: o.eye, stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, om);
        omE.st = o.stache ? path(om, "", o.stache, 2.6) : null;
        if (ht) { omE.fin = ht.fin ? path(om, "", ht.fin, 3.4) : null; omE.crown = path(om, "", ht.fill, 4.4); omE.crSh = el("path", { d: "", fill: ht.sh, opacity: 0.85 }, om); omE.band = ht.band ? path(om, "", ht.band, 3) : null; omE.brim = path(om, "", ht.fill, 4.4); omE.brSh = el("path", { d: "", fill: ht.sh, opacity: 0.7 }, om); } }
      const EX = { // o: lid openness, cv: extra lid cover, ir: iris scale, bd: brow drop, ba: brow angle add, m: mouth
        neutral: { o: 1, cv: 0, ir: 1, bd: 0, ba: 0, m: "line" }, determined: { o: 0.86, cv: 0.16, ir: 0.9, bd: 0.05, ba: 14, m: "frown" },
        shout: { o: 1.12, cv: -0.1, ir: 0.62, bd: 0.07, ba: 22, m: "shout" }, smirk: { o: 0.8, cv: 0.2, ir: 1, bd: 0.02, ba: 6, m: "smirk" },
        smile: { o: 0.95, cv: 0, ir: 1, bd: -0.02, ba: -4, m: "smile" }, grin: { o: 0, cv: 0, ir: 1, bd: -0.04, ba: -6, m: "grin" },
        sad: { o: 0.8, cv: 0.1, ir: 1, bd: -0.02, ba: -18, m: "sad" }, wow: { o: 1.25, cv: -0.25, ir: 0.55, bd: -0.08, ba: -8, m: "wow" },
        tired: { o: 0.55, cv: 0.4, ir: 1, bd: 0.02, ba: 0, m: "line" }, closed: { o: 1, cv: 0, ir: 1, bd: 0.02, ba: 4, m: "line", shut: true }, gruff: { o: 0.7, cv: 0.3, ir: 0.9, bd: 0.05, ba: 16, m: "frown" }, cold: { o: 0.7, cv: 0.35, ir: 0.95, bd: 0.03, ba: 6, m: "line" },
        strain: { o: 0.7, cv: 0.2, ir: 0.8, bd: 0.06, ba: 16, m: "teeth" }, talk: { o: 1, cv: 0, ir: 1, bd: 0, ba: 0, m: "line" } };
      const drawHead = (tn, ex, talkO, blink, crying, acc, marks, mir, sway) => {
        const T = clamp(tn, -1, 1), wf = (u, v, k2 = 0.22) => u + T * k2 * (1 - u * u) * (v > -0.35 ? 1 : 0.6);
        const U = (u, v) => [u * K, HY + v * K], UF = (u, v) => U(wf(u, v), v), UH = (u, v) => U(u + T * 0.1 * (1 - 0.4 * u * u), v);
        const f = c.face, faceD = curvy([[-0.92, -0.2, 0.0], [-0.98, -0.72, 0.1], [-0.6, -1.1, 0.08], [0, -1.16, 0.08], [0.6, -1.1, 0.1], [0.98, -0.72, 0.0], [0.92, -0.2, 0.02], [0.88, 0.2, 0.04], [f.jaw, f.jawV, 0.07], [f.chinW, f.chin, 0.03], [-f.chinW, f.chin, 0.07], [-f.jaw, f.jawV, 0.03], [-0.88, 0.2, 0.02]], UF);
        parts.face.setAttribute("d", faceD); faceClip.setAttribute("d", faceD);
        parts.back.setAttribute("d", curvy(c.hairBack, UH)); if (parts.front) parts.front.setAttribute("d", curvy(c.hairFront, UH));
        const fr = (a) => `${a[0].toFixed(1)},${a[1].toFixed(1)}`, strandD = ([u0, u1, ut, vt, bd], dv = 0) => { const A = UH(u0, c.rootV), B = UH(u1, c.rootV), Tp = UH(ut, vt + dv);
          const fu = c.full ?? 0.13, k1 = bd - fu, k2 = -bd - fu, q1 = [(A[0] + Tp[0]) / 2 + (Tp[1] - A[1]) * k1, (A[1] + Tp[1]) / 2 - (Tp[0] - A[0]) * k1], q2 = [(B[0] + Tp[0]) / 2 + (B[1] - Tp[1]) * k2, (B[1] + Tp[1]) / 2 - (B[0] - Tp[0]) * k2];
          return `M${fr(A)} Q${fr(q1)} ${fr(Tp)} Q${fr(q2)} ${fr(B)} Z`; };
        const fringeD = (dv = 0) => { const tips = c.strands.map((q) => [q[2], q[3], q[4]]).sort((a, b) => a[0] - b[0]), dip = c.dip ?? 0.26, fu = c.full ?? 0.1, W = Math.abs(c.cap[0][0]);
          const pt = (u, v) => UH(u, v + dv); let d = `M${fr(pt(-W, c.rootV - 0.04))}`, prev = [-W, c.rootV - 0.04];
          const edge = (a, b, bend) => { const A = pt(a[0], a[1]), Bq = pt(b[0], b[1]), L = Math.hypot(Bq[0] - A[0], Bq[1] - A[1]); d += ` Q${fr([(A[0] + Bq[0]) / 2 + bend * L, (A[1] + Bq[1]) / 2])} ${fr(Bq)}`; };
          tips.forEach((tp, i) => { edge(prev, tp, tp[2] - fu); const nx = tips[i + 1]; if (nx) { const vy = [(tp[0] + nx[0]) / 2, c.valleys && c.valleys[i] !== undefined ? c.valleys[i] : Math.min(tp[1], nx[1]) - dip * (0.7 + 0.6 * (((i * 7) % 5) / 4))]; edge(tp, vy, tp[2] + fu); prev = vy; } else { edge(tp, [W, c.rootV - 0.04], tp[2] + fu); } });
          const cap = c.cap.map(([u, v]) => pt(u, v)).reverse(); for (let i = 1; i < cap.length; i++) { const a = cap[i - 1], b = cap[i]; d += ` Q${fr([(a[0] + b[0]) / 2 + (b[1] - a[1]) * 0.08, (a[1] + b[1]) / 2 - (b[0] - a[0]) * 0.08])} ${fr(b)}`; }
          return d + " Z"; };
        if (c.strands) { parts.strands.forEach((pp, i) => pp.setAttribute("d", i ? "" : fringeD()));
          const cap = c.cap.map(([u, v]) => UH(u, v)); let cd = `M${fr(cap[0])}`; for (let i = 1; i < cap.length; i++) { const a = cap[i - 1], b = cap[i]; cd += ` Q${fr([(a[0] + b[0]) / 2 + (b[1] - a[1]) * 0.08, (a[1] + b[1]) / 2 - (b[0] - a[0]) * 0.08])} ${fr(b)}`; }
          parts.capL.setAttribute("d", ""); parts.capF.setAttribute("d", ""); }
        if (parts.cut) { const sides = [c.undercut, c.undercut.map(([u, v]) => [-u, v])]; parts.cut.forEach((pp, i) => pp.setAttribute("d", curvy(sides[i].map(([u, v]) => [u, v, 0.02]), UF))); }
        // shade under the fringe: the fringe outline pushed down onto the forehead
        parts.shadeHair.setAttribute("d", c.strands ? fringeD(0.14) : curvy(c.hairFront.map(([u, v, b]) => [u, v + 0.13, b]), UH));
        parts.shadeJaw.setAttribute("d", `M${UF(-0.8, 0.5)} Q${UF(0, 1.2)} ${UF(0.8, 0.5)} L${UF(0.9, 1.4)} L${UF(-0.9, 1.4)} Z`);
        parts.frontSh.setAttribute("d", false ? c.strands.map((q) => q[2]).sort((a, b) => a - b).slice(1, -1).map((u, i) => i % 2 ? "" : `M${UH(u + 0.06, c.rootV + 0.02)} Q${UH(u + 0.02, c.rootV + 0.16)} ${UH(u - 0.0, c.rootV + 0.3)}`).join(" ") : "");
        parts.hi.forEach((pp, i) => { const [u0, v0, u1, v1] = c.hiArcs[i]; pp.setAttribute("d", `M${UH(u0, v0)} Q${UH((u0 + u1) / 2, Math.min(v0, v1) - 0.14)} ${UH(u1, v1)}`); });
        if (parts.earL) { const ear = (d) => { const u = d * 0.9; return `M${UF(u, -0.12)} q${d * 0.22 * K},${-0.06 * K} ${d * 0.2 * K},${0.22 * K} q${-d * 0.02 * K},${0.2 * K} ${-d * 0.2 * K},${0.16 * K} z`; };
          parts.earL.setAttribute("d", ear(-1)); parts.earR.setAttribute("d", ear(1)); parts.earL.style.display = T < -0.35 ? "none" : "inline"; parts.earR.style.display = T > 0.35 ? "none" : "inline"; }
        if (earG) earG.forEach((g2, i) => { const d = i ? 1 : -1, far = d * T > 0.45, [ex2, ey2] = UF(d * 0.99, 0.3); g2.style.display = far ? "none" : "inline"; g2.setAttribute("transform", `translate(${(ex2 + d * 0.1 * K).toFixed(1)},${ey2.toFixed(1)}) rotate(${((sway || 0) * (0.7 + 0.3 * i)).toFixed(1)})`); });
        if (scarP) { const sd = mir ? -1 : 1, [sx0, sy0] = UF(sd * c.scar.u, c.scar.v), k = K * c.scar.size, n = (v) => v.toFixed(1); // on his own left forehead
          scarP.setAttribute("d", `M${n(sx0 - k)},${n(sy0 - k * 0.3)} q${n(k * 0.5)},${n(-k * 0.9)} ${n(k * 1.3)},${n(-k * 0.5)} q${n(k * 0.9)},${n(k * 0.5)} ${n(k * 0.5)},${n(k * 1.2)} q${n(-k * 0.6)},${n(k * 0.7)} ${n(-k * 1.3)},${n(k * 0.3)} q${n(-k * 0.9)},${n(-k * 0.3)} ${n(-k * 0.5)},${n(-k * 1.0)} z`); }
        if (dotsP) { let dd = ""; c.dots.at.forEach(([u, v, r]) => { (c.dots.sym === false ? [mir ? -1 : 1] : [-1, 1]).forEach((d) => { const [dx, dy] = UF(d * u, v), rr = r * K; dd += `M${(dx - rr).toFixed(1)},${dy.toFixed(1)} a${rr},${rr} 0 1,0 ${2 * rr},0 a${rr},${rr} 0 1,0 ${-2 * rr},0 `; }); }); dotsP.setAttribute("d", dd); }
        if (fmP) fmP.setAttribute("d", c.fmarks.lines.map((l2) => [-1, 1].map((d) => "M" + l2.map(([u, v]) => UF(d * u, v).map((n2) => n2.toFixed(1)).join(",")).join(" L")).join(" ")).join(" "));
        if (rib) { const sd = mir ? -1 : 1, [rx0, ry0] = UH(sd * c.ribbonAt[0], c.ribbonAt[1]); rib.setAttribute("d", `M${rx0.toFixed(1)},${ry0.toFixed(1)} l-14,-9 l2,19 Z M${rx0.toFixed(1)},${ry0.toFixed(1)} l14,-9 l-2,19 Z M${(rx0 - 4).toFixed(1)},${(ry0 - 4).toFixed(1)} h8 v8 h-8 z`); }
        // eyes
        const E = EX[ex] || EX.neutral, e = c.eye, shut = blink || E.o === 0 || E.shut;
        eyes.forEach((q) => { const d = q.d, far = d * T > 0, wsc = far ? 1 - 0.42 * Math.abs(T) : 1 + 0.06 * Math.abs(T), w = e.w * wsc, h0 = e.h;
          const cu = wf(d * 0.4, 0.08), cv0 = 0.08, inX = cu - d * w, outX = cu + d * w, sl = e.slant * Math.PI / 180, inY = cv0 + Math.sin(sl) * w * 0.6, outY = cv0 - Math.sin(sl) * w * 0.6;
          const op = clamp(E.o, 0, 1.3), top = cv0 - h0 * op * (1 - clamp(e.cover + E.cv, -0.3, 0.8) * 0.5) * 1.0, bot = cv0 + h0 * 0.62 * Math.min(op, 1.1);
          const pk = inX + (outX - inX) * e.peak, ux0 = inX + (pk - inX) * 0.35, ux1 = pk + (outX - pk) * 0.55, flatK = e.flat ? 0.85 : 0.55;
          const topD = `M${U(inX, inY)} C${U(ux0, top + (inY - top) * flatK * 0.4)} ${U(ux1, top)} ${U(outX, outY)}`;
          const open = topD + ` C${U(outX - d * w * 0.35, bot)} ${U(inX + d * w * 0.4, bot + 0.02)} ${U(inX, inY)} Z`;
          q.g.style.display = "inline"; [q.white, q.ig, q.lid, q.low].forEach((n) => n.style.display = shut ? "none" : "inline"); q.closed.style.display = shut ? "inline" : "none";
          if (shut) { const smile = E.o === 0; q.closed.setAttribute("d", smile ? `M${U(inX, cv0 + 0.04)} Q${U(cu, cv0 - 0.14)} ${U(outX, cv0 + 0.02)}` : `M${U(inX, cv0 + 0.02)} Q${U(cu, cv0 + 0.1)} ${U(outX, outY + 0.02)}`); return; }
          q.white.setAttribute("d", open); q.clipP.setAttribute("d", open);
          const ix = cu + T * 0.05 + d * 0.01, iy = cv0 + 0.02, rx = w * e.irisR * E.ir, ry = Math.max(rx * 1.32, h0 * 0.95 * E.ir);
          const [IX, IY] = U(ix, iy); q.iris.setAttribute("cx", IX); q.iris.setAttribute("cy", IY); q.iris.setAttribute("rx", rx * K); q.iris.setAttribute("ry", ry * K);
          q.ring.setAttribute("cx", IX); q.ring.setAttribute("cy", IY); q.ring.setAttribute("rx", rx * K); q.ring.setAttribute("ry", ry * K);
          q.pupil.setAttribute("cx", IX); q.pupil.setAttribute("cy", IY + ry * K * 0.08); q.pupil.setAttribute("rx", rx * K * (e.slit ? 0.15 : 0.42)); q.pupil.setAttribute("ry", ry * K * 0.44);
          q.hi1.setAttribute("cx", IX - rx * K * 0.38); q.hi1.setAttribute("cy", IY - ry * K * 0.3); q.hi1.setAttribute("rx", Math.max(1.6, rx * K * 0.3)); q.hi1.setAttribute("ry", Math.max(2, ry * K * 0.26));
          q.hi2.setAttribute("cx", IX + rx * K * 0.36); q.hi2.setAttribute("cy", IY + ry * K * 0.36); q.hi2.setAttribute("r", Math.max(1, rx * K * 0.14));
          q.lidSh.setAttribute("d", topD + ` L${U(outX, outY + 0.1)} L${U(inX, inY + 0.1)} Z`);
          // the upper lid: a thick tapered stroke with a lash flick at the outer corner
          const th = 0.05 + e.lash * 0.03, flick = 0.06 + e.lash * 0.1;
          q.lid.setAttribute("d", topD + ` L${U(outX + d * flick, outY - flick * 0.5)} L${U(outX - d * 0.02, outY + 0.03)} C${U(ux1, top + th)} ${U(ux0, top + th + (inY - top) * 0.3)} ${U(inX + d * 0.02, inY + 0.02)} Z`);
          const lx0 = outX - d * w * 0.15, lx1 = outX - d * w * (0.15 + e.lower * 0.9); q.low.setAttribute("d", `M${U(lx0, outY + h0 * 0.5)} Q${U((lx0 + lx1) / 2, bot + 0.01)} ${U(lx1, bot - 0.005)}`);
          if (q.bag) q.bag.setAttribute("d", `M${U(outX - d * w * 0.2, bot + 0.07)} Q${U(cu, bot + 0.11)} ${U(inX + d * w * 0.2, bot + 0.06)}`); });
        // brows
        const b = c.brow; brows.forEach((p, i) => { const d = i ? 1 : -1, far = d * T > 0, k2 = far ? 1 - 0.4 * Math.abs(T) : 1, a = (b.ang + E.ba) * Math.PI / 180;
          const cu = wf(d * 0.4, 0), y0 = b.y + E.bd, inx = cu - d * b.len * 0.45 * k2, outx = cu + d * b.len * 0.55 * k2, iny = y0 + Math.sin(a) * b.len * 0.4, outy = y0 - Math.sin(a) * b.len * 0.4;
          p.setAttribute("d", `M${U(inx, iny - b.thick * 0.5)} Q${U(cu, Math.min(iny, outy) - b.arch - b.thick * 0.6)} ${U(outx, outy - b.thick * 0.2)} L${U(outx + d * 0.02, outy + b.thick * 0.15)} Q${U(cu, Math.min(iny, outy) - b.arch + b.thick * 0.35)} ${U(inx, iny + b.thick * 0.5)} Z`); });
        // nose and mouth
        const nx = wf(0, 0.4); nose.setAttribute("d", T > 0.25 ? `M${U(nx + 0.1, 0.36)} L${U(nx + 0.12, 0.44)} L${U(nx + 0.05, 0.46)}` : T < -0.25 ? `M${U(nx - 0.1, 0.36)} L${U(nx - 0.12, 0.44)} L${U(nx - 0.05, 0.46)}` : `M${U(nx + 0.02, 0.41)} L${U(nx - 0.02, 0.46)}`);
        const mx = wf(0, 0.66), my = 0.66, mw = 0.16, M = (u, v) => U(mx + u, my + v); let md = "", fill = "none", td = "", tg = "";
        const m = talkO > 0 ? "talk" : E.m;
        if (m === "line") md = `M${M(-mw * 0.7, 0)} Q${M(0, 0.015)} ${M(mw * 0.7, 0)}`;
        else if (m === "frown") md = `M${M(-mw * 0.75, 0.025)} Q${M(0, -0.03)} ${M(mw * 0.75, 0.03)}`;
        else if (m === "smirk") md = `M${M(-mw * 0.7, 0.01)} Q${M(0.02, 0.03)} ${M(mw * 0.85, -0.06)}`;
        else if (m === "smile") md = `M${M(-mw * 0.8, -0.03)} Q${M(0, 0.08)} ${M(mw * 0.8, -0.03)}`;
        else if (m === "sad") md = `M${M(-mw * 0.6, 0.04)} Q${M(0, -0.02)} ${M(mw * 0.6, 0.04)}`;
        else if (m === "grin") { fill = "#6A2426"; md = `M${M(-mw * 1.1, -0.04)} Q${M(0, -0.0)} ${M(mw * 1.1, -0.04)} Q${M(0, 0.26)} ${M(-mw * 1.1, -0.04)} Z`; td = `M${M(-mw, -0.03)} Q${M(0, 0.0)} ${M(mw, -0.03)} L${M(mw * 0.8, 0.04)} Q${M(0, 0.06)} ${M(-mw * 0.8, 0.04)} Z`; tg = `M${M(-mw * 0.5, 0.16)} Q${M(0, 0.1)} ${M(mw * 0.5, 0.16)} Q${M(0, 0.2)} ${M(-mw * 0.5, 0.16)} Z`; }
        else if (m === "wow") { fill = "#6A2426"; md = `M${M(-0.06, 0.02)} Q${M(0, -0.06)} ${M(0.06, 0.02)} Q${M(0, 0.14)} ${M(-0.06, 0.02)} Z`; }
        else if (m === "teeth") { fill = "#FFFFFF"; md = `M${M(-mw, -0.02)} L${M(mw, -0.03)} L${M(mw * 0.9, 0.06)} L${M(-mw * 0.9, 0.06)} Z`; td = `M${M(-mw * 0.9, 0.02)} L${M(mw * 0.9, 0.02)}`; }
        else if (m === "shout") { fill = "#5A1C1E"; md = `M${M(-mw * 1.5, -0.08)} Q${M(0, -0.14)} ${M(mw * 1.5, -0.08)} L${M(mw * 0.9, 0.34)} Q${M(0, 0.42)} ${M(-mw * 0.9, 0.34)} Z`;
          td = `M${M(-mw * 1.35, -0.07)} Q${M(0, -0.12)} ${M(mw * 1.35, -0.07)} L${M(mw * 1.2, -0.0)} Q${M(0, -0.04)} ${M(-mw * 1.2, 0.0)} Z`; tg = `M${M(-mw * 0.7, 0.32)} Q${M(0, 0.18)} ${M(mw * 0.7, 0.32)} Q${M(0, 0.4)} ${M(-mw * 0.7, 0.32)} Z`; }
        else if (m === "talk") { fill = "#6A2426"; const o = talkO; md = `M${M(-mw * 0.75, 0)} Q${M(0, -0.02)} ${M(mw * 0.75, 0)} Q${M(0, 0.04 + 0.2 * o)} ${M(-mw * 0.75, 0)} Z`; tg = o > 0.5 ? `M${M(-mw * 0.4, 0.1 * o)} Q${M(0, 0.06 * o)} ${M(mw * 0.4, 0.1 * o)} Q${M(0, 0.16 * o)} ${M(-mw * 0.4, 0.1 * o)} Z` : ""; }
        mouth.setAttribute("d", md); mouth.setAttribute("fill", fill); teeth.setAttribute("d", td); teeth.setAttribute("fill", m === "teeth" ? "none" : "#FFFFFF"); teeth.setAttribute("stroke", m === "teeth" ? INK : "none"); teeth.setAttribute("stroke-width", 2); tongue.setAttribute("d", tg);
        const sh = ex === "shout" || ex === "strain"; blush.forEach((p, i) => { const d = i ? 1 : -1, u = wf(d * 0.52, 0.42); p.setAttribute("d", `M${U(u - 0.1, 0.4)} l${0.05 * K},${-0.06 * K} M${U(u, 0.4)} l${0.05 * K},${-0.06 * K}`); p.setAttribute("opacity", ex === "smile" || ex === "grin" ? 0.7 : 0); });
        tears.setAttribute("opacity", crying ? 1 : 0); if (crying) { const u = wf(-0.42, 0.24), u2 = wf(0.42, 0.24); tears.setAttribute("d", `M${U(u, 0.24)} q${-0.06 * K},${0.3 * K} 0,${0.4 * K} q${0.06 * K},${-0.1 * K} 0,${-0.4 * K} Z M${U(u2, 0.24)} q${-0.06 * K},${0.3 * K} 0,${0.4 * K} q${0.06 * K},${-0.1 * K} 0,${-0.4 * K} Z`); }
        if (slits) { let sd = ""; [-1, 1].forEach((d) => { const u = wf(d * 0.46, 0.3); sd += `M${U(u - 0.07, 0.3)} Q${U(u, 0.33)} ${U(u + 0.08, 0.29)} `; }); slits.setAttribute("d", sd); }
        if (wr) { let wd = `M${UF(-0.3, -0.36)} Q${UF(0, -0.4)} ${UF(0.3, -0.36)} M${UF(-0.24, -0.27)} Q${UF(0, -0.3)} ${UF(0.24, -0.27)} `; [-1, 1].forEach((d) => { wd += `M${UF(d * 0.2, 0.42)} Q${UF(d * 0.3, 0.6)} ${UF(d * 0.24, 0.74)} M${UF(d * 0.68, 0.06)} l${d * 0.1 * K},${-0.04 * K} M${UF(d * 0.68, 0.14)} l${d * 0.1 * K},${0.03 * K} `; }); wr.setAttribute("d", wd); const [sx2, sy2] = UF(0.5, -0.5); spot.setAttribute("cx", sx2); spot.setAttribute("cy", sy2); }
        // accessories over the eyes, and Sukuna's markings
        blind.style.display = acc === "blindfold" ? "inline" : "none"; shades.style.display = acc === "shades" ? "inline" : "none";
        if (acc === "blindfold") { blind.setAttribute("d", `M${UF(-1.0, -0.12)} Q${UF(0, -0.2)} ${UF(1.0, -0.12)} L${UF(0.98, 0.24)} Q${UF(0, 0.18)} ${UF(-0.98, 0.24)} Z`); eyes.forEach((q) => q.g.style.display = "none"); brows.forEach((b) => b.style.display = "none"); }
        else brows.forEach((b) => b.style.display = "inline");
        if (acc === "rect") { const [lx, ly] = UF(-0.4, 0.08), [rx, ry] = UF(0.4, 0.08); rectS.setAttribute("d", `M${lx - 0.26 * K},${ly - 0.09 * K} h${0.52 * K} v${0.18 * K} h${-0.52 * K} z M${rx - 0.26 * K},${ry - 0.09 * K} h${0.52 * K} v${0.18 * K} h${-0.52 * K} z M${lx + 0.26 * K},${ly} L${rx - 0.26 * K},${ry}`); rectS.style.display = "inline"; } else rectS.style.display = "none";
        if (beard) { beard.setAttribute("d", `M${U(wf(-0.22, 0.56), 0.56)} Q${U(wf(0, 0.5), 0.5)} ${U(wf(0.22, 0.56), 0.56)} L${U(wf(0.2, 0.62), 0.62)} Q${U(wf(0, 0.57), 0.57)} ${U(wf(-0.2, 0.62), 0.62)} Z M${U(wf(-0.14, 0.76), 0.76)} Q${U(wf(0, 0.72), 0.72)} ${U(wf(0.14, 0.76), 0.76)} L${U(wf(0.1, 0.98), 0.98)} Q${U(wf(0, 1.04), 1.04)} ${U(wf(-0.1, 0.98), 0.98)} Z`); }
        if (acc === "shades") { const [lx, ly] = UF(-0.4, 0.1), [rx, ry] = UF(0.4, 0.1); [[shL, lx, ly], [shR, rx, ry]].forEach(([e2, x2, y2]) => { e2.setAttribute("cx", x2); e2.setAttribute("cy", y2); e2.setAttribute("rx", 0.25 * K); e2.setAttribute("ry", 0.22 * K); }); shB.setAttribute("d", `M${lx + 0.25 * K},${ly} L${rx - 0.25 * K},${ry}`); }
        muz.style.display = acc === "muzzle" ? "inline" : "none"; ten.style.display = acc === "tengu" ? "inline" : "none"; fox.style.display = acc === "fox" && mir ? "inline" : "none"; foxB.style.display = acc === "fox" && !mir ? "inline" : "none";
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
        if (om) { const o = c.omni, ht = o.hat, f2 = c.face, P = (a) => a[0].toFixed(1) + "," + a[1].toFixed(1), CIR = (a, r) => `M${(a[0] - r).toFixed(1)},${a[1].toFixed(1)} a${r.toFixed(1)},${r.toFixed(1)} 0 1,0 ${(2 * r).toFixed(1)},0 a${r.toFixed(1)},${r.toFixed(1)} 0 1,0 ${(-2 * r).toFixed(1)},0 `;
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
        if (acc === "fox") { const [fx0, fy0] = UH(-0.74, -0.74), [bx0, by0] = UH(0.5, -1.16); fox.setAttribute("transform", `translate(${fx0.toFixed(1)},${fy0.toFixed(1)}) rotate(-24) scale(${(0.9 - 0.2 * Math.abs(T)).toFixed(2)},0.9)`);
          foxB.setAttribute("transform", `translate(${bx0.toFixed(1)},${by0.toFixed(1)}) rotate(16) scale(0.8,0.9)`); }
        marksG.style.display = marks ? "inline" : "none";
        if (marks) { let md2 = "", me = ""; [-1, 1].forEach((d) => { const u = wf(d * 0.4, 0.3); md2 += `M${U(u - 0.16, 0.3)} L${U(u + 0.16, 0.3)} M${U(u - 0.13, 0.37)} L${U(u + 0.13, 0.37)} `; me += `M${U(u - 0.12, 0.45)} Q${U(u, 0.39)} ${U(u + 0.12, 0.45)} Q${U(u, 0.5)} ${U(u - 0.12, 0.45)} Z `; md2 += `M${U(wf(d * 0.62, 0.55), 0.55)} l${d * 0.08 * K},${0.1 * K} `; });
          markP.setAttribute("d", md2); markE.setAttribute("d", me); }
      };
      // ---------- API
      const h = { root, name, design: c, handAt: (t, i, ref) => { h.update(t); const m = arms[i].hd.getCTM(), r = (ref || root.parentNode).getCTM().inverse().multiply(m); return [r.e + r.a * 0 + r.c * 14, r.f + r.d * 14]; }, hip: (t) => { const r = xAt(t); return [r[0], r[3] - 300 * S]; },
        key(t, p, dur = 0.35) { keys.push({ t, p: typeof p === "string" ? Object.assign({}, POSES[p]) : p, dur }); keys.sort((a, b) => a.t - b.t); return h; },
        move(t, nx, dur, o = {}) { moves.push({ t, x: nx, y: o.y, dur, run: o.run === undefined ? "run" : o.run, ez: o.ease || "inout" }); moves.sort((a, b) => a.t - b.t); return h; },
        face(t, e) { faces.push([t, e]); faces.sort((a, b) => a[0] - b[0]); return h; },
        turn(t, v, dur = 0.25) { turns.push({ t, v, dur }); turns.sort((a, b) => a.t - b.t); return h; },
        view(t, v, dir = 1) { return h.turn(t, v === "side" ? 0.9 * dir : v === "front" ? 0 : 0.5 * dir, 0.2); },
        hands(t, l, r) { hand.push([t, l, r ?? l]); hand.sort((a, b) => a[0] - b[0]); return h; },
        blades(t, on) { blade.push([t, on]); blade.sort((a, b) => a[0] - b[0]); if (on) h.hands(t, "grip", "grip"); return h; },
        sword(t, on, two) { blade.push([t, on]); blade.sort((a, b) => a[0] - b[0]); h.hands(t, on && two ? "grip" : "relax", on ? "grip" : "relax"); return h; },
        acc(t, a) { accK.push([t, a]); accK.sort((p1, p2) => p1[0] - p2[0]); return h; }, marks(t0, t1 = 1e9) { markK.push([t0, t1]); return h; }, cry(t0, t1 = 1e9) { cries.push([t0, t1]); return h; },
        say(id) { const st = window.DT[id][0]; window.WORDS[id].forEach((w) => talks.push([st + w.start, st + w.end])); return h; } };
      const poseAt = (t) => { const cur = Object.assign({}, P0); for (const k of keys) { if (t < k.t) break; const u = k.dur ? ease(clamp((t - k.t) / k.dur, 0, 1)) : 1; for (const j of JOINTS) if (k.p[j] !== undefined || true) { const nv = k.p[j] !== undefined ? k.p[j] : (k.full ? P0[j] : cur[j]); cur[j] = cur[j] + (nv - cur[j]) * u; } } return cur; };
      const turnAt = (t) => { let v = turns[0].v; for (const q of turns) { if (t < q.t) break; const u = q.dur ? ease(clamp((t - q.t) / q.dur, 0, 1)) : 1; v = v + (q.v - v) * u; } return v; };
      const xAt = (t) => { let px = moves[0].x, py = y, run = null, vel = 0; for (const m of moves) { if (t < m.t) break; const u0 = clamp((t - m.t) / m.dur, 0, 1), u = m.run || m.ez === "linear" ? u0 : m.ez === "out" ? 1 - Math.pow(1 - u0, 3) : m.ez === "in" ? u0 * u0 * u0 : ease(u0), x0 = px; px = px + (m.x - px) * u; if (m.y !== undefined) py = py + (m.y - py) * u; if (u0 < 1 && u0 > 0) { run = m.run; vel = (m.x - x0) / m.dur; } } return [px, run, vel, py]; };
      const tr = (g, x0, y0, a) => g.setAttribute("transform", `translate(${x0.toFixed(1)},${y0.toFixed(1)}) rotate(${a.toFixed(2)})`);
      let lastSide = null, lastMir = null;
      h.update = (t) => {
        const vis = t >= at; root.setAttribute("opacity", vis ? 1 : 0); if (!vis) return;
        const p = poseAt(t), [px, run, vel, py] = xAt(t), tn = turnAt(t), dir = run ? Math.sign(vel) || 1 : (tn < -0.05 ? -1 : 1), T = Math.abs(tn);
        const side = T > 0.62; // draw order and widths for a near-profile body
        const pop = clamp((t - at) / 0.3, 0, 1), sc = S * (0.7 + 0.3 * (1 + 1.7 * Math.pow(pop - 1, 3) + 0.7 * Math.pow(pop - 1, 2)));
        // running / walking cycles layered on the pose
        const ph = t * (run === "walk" ? 9 : 15), sn = Math.sin(ph), cs = Math.cos(ph), R = run && run !== "walk" ? 1 : run === "walk" ? 0.5 : 0;
        const q = Object.assign({}, p);
        if (run) { q.lL += sn * 42 * R - 6; q.kL += Math.max(0, -cs) * 80 * R + 8; q.lR += -sn * 42 * R - 6; q.kR += Math.max(0, cs) * 80 * R + 8; q.drop += -Math.abs(cs) * 8 * R; q.torso += 10 * R;
          if (run === "ninja") { q.torso = 36; q.head = -30; q.aL = 128 + sn * 6; q.eL = 6; q.aR = 118 - sn * 6; q.eR = 4; q.cape = 1; }
          else { q.aL += -sn * 50 * R; q.eL += -60 * R; q.aR += sn * 50 * R; q.eR += -60 * R; q.cape = Math.max(q.cape, 0.6 * R); } }
        const breath = Math.sin(t * 2.3 + x) * 1.2, ext = (a, k) => 146 * Math.cos(a * Math.PI / 180) + 140 * Math.cos((a + k) * Math.PI / 180), auto = 286 - Math.max(ext(q.lL, q.kL), ext(q.lR, q.kR));
        q.lift = q.lift * q.air + (1 - q.air) * (auto + q.drop);
        root.setAttribute("transform", `translate(${px.toFixed(1)},${(py - 300 * sc).toFixed(1)}) scale(${(sc * (dir < 0 ? -1 : 1)).toFixed(3)},${sc.toFixed(3)}) translate(${q.side.toFixed(1)},${q.lift.toFixed(1)}) rotate(${q.root.toFixed(2)})`);
        // body width squeeze for profile, layer order
        if (side !== lastSide) { lastSide = side; if (side) { body.insertBefore(LarmF, Lcape.nextSibling); body.insertBefore(LlegF, LarmF.nextSibling); } }
        const sq = 1 - 0.36 * clamp((T - 0.2) / 0.7, 0, 1);
        Ltorso.setAttribute("transform", `rotate(${q.torso.toFixed(2)}) scale(${sq.toFixed(3)},1) translate(0,${breath.toFixed(2)})`);
        Lneck.setAttribute("transform", `rotate(${q.torso.toFixed(2)}) translate(${(T * 6).toFixed(1)},${breath.toFixed(2)})`); LneckF.setAttribute("transform", Lneck.getAttribute("transform"));
        legs.forEach((lg, i) => { const a = i ? q.lR : q.lL, k = i ? q.kR : q.kL; tr(lg.th, (i ? 1 : -1) * c.hw * 0.52 * sq, 4, a); tr(lg.sh, 0, 146, k); });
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
        Lback.setAttribute("transform", `rotate(${q.torso.toFixed(2)})`);
        // arms ride the torso
        const ta = q.torso * Math.PI / 180;
        arms.forEach((ar, i) => { const sx = (i ? 1 : -1) * (c.sw - 2) * sq, sy = -166 + breath, X = sx * Math.cos(ta) - sy * Math.sin(ta), Y = sx * Math.sin(ta) + sy * Math.cos(ta);
          tr(ar.ua, X, Y, (i ? q.aR : q.aL) + q.torso + (i ? -1 : 1) * breath * 0.5); tr(ar.fa, 0, 104, i ? q.eR : q.eL); });
        const hk = hand.filter((x2) => t >= x2[0]).pop(), bk = blade.filter((x2) => t >= x2[0]).pop()[1];
        arms.forEach((ar, i) => { const nm = hk[i + 1]; for (const k in ar.hs) ar.hs[k].style.display = k === nm ? "inline" : "none"; ar.bl.style.display = bk ? "inline" : "none"; ar.bl.setAttribute("transform", `rotate(${(i ? q.bR : q.bL).toFixed(1)})`); });
        if (sayaHilt) sayaHilt.style.display = bk ? "none" : "inline";
        // head
        const NX = 0, NY = NECK, hx = NX * Math.cos(ta) - NY * Math.sin(ta), hy = NX * Math.sin(ta) + NY * Math.cos(ta);
        const speaking = talks.find(([a, b]) => t >= a && t < b), talkO = speaking ? 0.3 + 0.7 * Math.abs(Math.sin((t - speaking[0]) * 17)) : 0;
        Lhead.setAttribute("transform", `translate(${hx.toFixed(1)},${(hy + breath).toFixed(1)}) rotate(${(q.torso + q.head + (speaking ? Math.sin(t * 9) * 1.5 : 0)).toFixed(2)}) translate(${-NX},${-NY})`);
        let ex = faces[0][1]; for (const [tt, ee] of faces) if (t >= tt) ex = ee;
        const blink = (t * 1000 + x * 13) % 3700 < 110 && ex !== "shout"; drawHead(tn * (dir < 0 ? -1 : 1), ex, talkO, blink, cries.some(([a, b]) => t >= a && t < b), accK.filter((q2) => t >= q2[0]).pop()[1], markK.some(([a, b]) => t >= a && t < b), dir < 0, Math.sin(t * 4 + x) * 4 + clamp(Math.abs(vel) / 30, 0, 26));
        if (lhP) { const lag = -flow * 70 + Math.sin(t * 2 + x) * 4, wv = Math.sin(t * 10 + x) * 8 * flow, L = c.longHair.len, w = c.longHair.w || 54, x0 = hx, y0 = hy - 66; // long hair hangs behind the body and trails
          lhP.setAttribute("d", `M${n1(x0 - w * 0.8)},${n1(y0)} Q${n1(x0 - w - 4 + lag * 0.3)},${n1(y0 + L * 0.5)} ${n1(x0 - w * 1.25 + lag + wv)},${n1(y0 + L - 10)} l${n1(w * 0.32)},-24 l${n1(w * 0.3)},40 l${n1(w * 0.36)},-30 l${n1(w * 0.3)},26 l${n1(w * 0.36)},-28 l${n1(w * 0.3)},38 l${n1(w * 0.32)},-22 l${n1(w * 0.24)},10 Q${n1(x0 + w + 4 + lag * 0.3)},${n1(y0 + L * 0.5)} ${n1(x0 + w * 0.8)},${n1(y0)} Z`); }
        // cloak: hangs behind, flaps with pose.cape and speed
        if (capeP) { const cf = clamp(q.cape + Math.abs(vel) / 900, 0, 1.4), wv = Math.sin(t * 13) * 10 * cf, back = -cf * 120, lift2 = -cf * 120;
          const sx = (c.sw + 2) * sq; const L = (k2) => `${(-sx - 10 - k2 * 20 + back * k2).toFixed(1)},${(150 + lift2 * k2 + wv * k2).toFixed(1)}`;
          capeP.setAttribute("d", `M${-sx + 6},-184 Q0,-198 ${sx - 6},-184 Q${sx + 26},-40 ${sx + 30 + back * 0.6},${130 + lift2 * 0.7 - wv} Q${(back * 0.8).toFixed(1)},${(176 + lift2 + wv).toFixed(1)} ${L(1)} Q${-sx - 30},-40 ${-sx + 6},-184 Z`);
          capeS.setAttribute("d", `M${sx - 10},-150 Q${sx + 18},-40 ${sx + 24 + back * 0.6},${124 + lift2 * 0.7 - wv} L${sx - 6 + back * 0.5},${130 + lift2 * 0.7} Q${sx - 4},-40 ${sx - 24},-150 Z`);
          Lcape.setAttribute("transform", `rotate(${(q.torso * 0.8).toFixed(2)})`); }
      };
      return h;
    }
    return { make, POSES, designs: D, cloth };
  };
})();
