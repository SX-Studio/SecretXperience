/* HERO rig: anime-proportioned characters (about 6 heads tall) for the moments a lesson references an anime.
   Same API as CAST so scenes can mix them:
     const H = HERO(I); const e = H.make(parent, "eren", x, feetY, scale, appearAt);
     e.key(t, pose|obj, dur)  e.move(t, x, dur, {run:"run"|"ninja"|"walk"})  e.face(t, expr)  e.say(lineId)
     e.turn(t, value, dur)    -1 … 1 (0 front, ±0.55 three-quarter, ±0.9 near profile; sign = facing direction)
     e.hands(t, left, right)  open | fist | grip | point | relax
     e.blades(t, on)          AoT blades in the grips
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
    };
    const JOINTS = Object.keys(P0);
    // ---------------------------------------------------------------- drawing helpers
    const path = (p, d, fill, sw = 4.5, extra = {}) => el("path", Object.assign({ d, fill, stroke: fill === "none" ? (extra.stroke || INK) : INK, "stroke-width": sw, "stroke-linejoin": "round", "stroke-linecap": "round" }, extra), p);
    // tapered limb from (0,0) to (0,L): widths w0 → w1, with a cel-shade strip on the right edge
    const seg = (p, L, w0, w1, fill, shade, sh = 0.34) => { const a = w0 / 2, b = w1 / 2;
      const d = `M${-a},0 C${-a},${-a * 1.2} ${a},${-a * 1.2} ${a},0 L${b},${L} C${b},${L + b * 1.3} ${-b},${L + b * 1.3} ${-b},${L} Z`;
      path(p, d, fill, 4.2); if (shade) el("path", { d: `M${a * (1 - 2 * sh)},${a * 0.2} L${a - 1.5},0 L${b - 1.5},${L} L${b * (1 - 2 * sh)},${L - b * 0.2} Z`, fill: shade, opacity: 0.9 }, p); };
    const G = (p, a = {}) => el("g", a, p);
    // a closed curvy outline in head units: points [u, v, bow]; bow bends the edge that starts at that point
    const curvy = (pts, U) => { let d = ""; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], A = U(a[0], a[1]), B = U(b[0], b[1]);
      if (!i) d += `M${A[0].toFixed(1)},${A[1].toFixed(1)}`; const bw = a[2] ?? 0.06, dx = B[0] - A[0], dy = B[1] - A[1];
      d += ` Q${((A[0] + B[0]) / 2 + dy * bw).toFixed(1)},${((A[1] + B[1]) / 2 - dx * bw).toFixed(1)} ${B[0].toFixed(1)},${B[1].toFixed(1)}`; } return d + " Z"; };
    const grad = (id, stops, x2 = 0, y2 = 1) => { if (defs.querySelector("#" + id)) return `url(#${id})`; const g = el("linearGradient", { id, x1: 0, y1: 0, x2, y2 }, defs); stops.forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, g)); return `url(#${id})`; };

    function make(parent, name, x, y, s, at = 0) {
      const c = D[name]; if (!c) throw new Error("hero: no design " + name); const uid = "h" + (UID++) + name;
      const S = s * c.h, root = G(parent, { opacity: 0 }), body = G(root);
      const keys = [], moves = [{ t: -1, x, y, dur: 0, run: null }], faces = [[-1, "neutral"]], turns = [{ t: -1, v: 0.35, dur: 0 }], hand = [[-1, "relax", "relax"]], blade = [[-1, false]], talks = [], cries = [], accK = [[-1, c.acc || "none"]], markK = [];
      const K = 51, HY = -254, NECK = -180; // head unit, face centre, neck pivot (hip at 0,0; feet at +300)
      // ---------- layers
      const Lcape = G(body), LarmF = G(body), LlegF = G(body), LlegN = G(body), Ltorso = G(body), Lneck = G(body), Lhead = G(body), LneckF = G(body), LarmN = G(body);
      // ---------- cloak (behind) — rebuilt each frame from pose.cape and motion
      if (c.hood) { path(Lcape, `M${-c.sw + 4},-170 Q${-c.sw + 2},-206 -30,-214 Q0,-220 30,-214 Q${c.sw - 2},-206 ${c.sw - 4},-170 Q0,-150 ${-c.sw + 4},-170 Z`, c.hood, 4.5); el("path", { d: `M-34,-204 Q0,-212 34,-204`, fill: "none", stroke: c.hoodSh || INK, "stroke-width": 4 }, Lcape); }
      const capeP = c.cloak ? path(Lcape, "", c.cloak, 4.5) : null, capeS = c.cloak ? el("path", { d: "", fill: c.cloakSh }, Lcape) : null;
      // ---------- legs: hip joints at (±hw/2, 0); thigh 146, shin 140, foot ~22
      const mkLeg = (p, d) => { const th = G(p), sh = G(th); seg(th, 146, 40, 31, c.pants, c.pantsSh);
        if (c.odm) { // thigh harness and the blade box hanging on the outside of the thigh
          [44, 98].forEach((yy) => el("path", { d: `M-17,${yy} Q0,${yy + 6} 17,${yy}`, fill: "none", stroke: c.strap, "stroke-width": 7 }, th)); el("path", { d: `M${d * 15},8 L${d * 13},104`, stroke: c.strap, "stroke-width": 6 }, th);
          const bx = G(th, { transform: `translate(${d * 30},10) rotate(${-d * 14})` }); path(bx, "M-11,-6 h22 v112 l-4,7 h-14 l-4,-7 z", "#8F969E", 3.6); el("path", { d: "M4,-2 v106", stroke: "#C9CED4", "stroke-width": 3.5 }, bx);
          el("path", { d: "M-11,26 h22 M-11,56 h22 M-11,86 h22", stroke: "#5E646C", "stroke-width": 2.6 }, bx); path(bx, "M-8,-17 h16 v13 h-16 z", "#4A4F57", 3); }
        sh.setAttribute("transform", "translate(0,146)"); el("circle", { cx: 0, cy: 0, r: 15.5, fill: c.pants }, th);
        seg(sh, 140, 31, 22, c.shorts ? c.skin : c.pants, c.shorts ? c.skinSh : c.pantsSh); if (c.shorts) path(th, "M-21,96 L21,96 L19,150 L-19,150 Z", c.pants, 4); if (c.socks) path(sh, "M-13,104 L13,104 L12,140 L-12,140 Z", c.socks, 3.5); if (c.cuffs) path(sh, "M-15,96 L15,96 L14,106 L-14,106 Z", c.pantsSh, 3);
        if (c.boot) { path(sh, "M-17,4 L17,4 L13,140 Q0,150 -13,140 Z", c.boot, 4.2); el("path", { d: "M8,8 L5,138", stroke: c.bootSh, "stroke-width": 7, "stroke-linecap": "round" }, sh); path(sh, "M-18,2 Q0,-6 18,2 L17,14 Q0,8 -17,14 Z", c.bootSh, 3.5); }
        const foot = G(sh, { transform: "translate(0,140)" }); path(foot, "M-12,-6 L14,-6 Q30,-2 34,10 L34,16 L-14,16 Q-17,4 -12,-6 Z", c.boot || c.shoe || "#333", 4); el("path", { d: "M-14,16 H34", stroke: c.bootSh || c.sole || "#222", "stroke-width": 5 }, foot);
        if (c.shoeStripe) el("path", { d: "M-6,4 Q8,0 22,8", fill: "none", stroke: c.shoeStripe, "stroke-width": 4 }, foot);
        return { th, sh, d }; };
      const legs = [mkLeg(LlegF, -1), mkLeg(LlegN, 1)];
      // ---------- torso
      const tG = G(Ltorso), sw = c.sw, hw = c.hw;
      const torsoD = `M${-hw - 4},18 L${-hw},-40 Q${-sw + 14},-110 ${-sw + 2},-150 Q${-sw},-176 ${-sw + 18},-180 L${sw - 18},-180 Q${sw},-176 ${sw - 2},-150 Q${sw - 14},-110 ${hw},-40 L${hw + 4},18 Q0,30 ${-hw - 4},18 Z`;
      path(tG, torsoD, c.shirt, 4.5); el("path", { d: `M${hw * 0.5},-176 L${sw - 18},-180 Q${sw},-176 ${sw - 2},-150 Q${sw - 14},-110 ${hw},-40 L${hw + 4},18 L${hw * 0.55},20 Z`, fill: c.shirtSh, opacity: 0.7 }, tG);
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
      if (c.outfit === "jjk") { // Jujutsu High uniform: dark, high collar, closed front with a line of buttons
        const jk = `M${-hw - 6},26 L${-hw - 2},-40 Q${-sw + 12},-110 ${-sw + 2},-150 Q${-sw},-178 ${-sw + 18},-182 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 2},-40 L${hw + 6},26 Q0,36 ${-hw - 6},26 Z`;
        path(tG, jk, c.jacket, 4.5); el("path", { d: `M${hw * 0.45},-180 L${sw - 18},-182 Q${sw},-178 ${sw - 2},-150 Q${sw - 12},-110 ${hw + 2},-40 L${hw + 6},26 L${hw * 0.5},30 Z`, fill: c.jacketSh, opacity: 0.85 }, tG);
        const cx0 = c.closure === "offset" ? sw * 0.3 : 0; el("path", { d: c.closure === "offset" ? `M${cx0 - 4},-178 Q${cx0 + 2},-90 ${cx0 - 6},26` : "M0,-176 V24", fill: "none", stroke: "#0E1018", "stroke-width": 3 }, tG); if (c.zip) el("path", { d: "M0,-176 V24", stroke: "#8A8698", "stroke-width": 2, "stroke-dasharray": "3 3" }, tG); (c.buttons || [-150, -110, -70, -30]).forEach((yy) => { el("circle", { cx: cx0, cy: yy, r: 6.5, fill: c.button || "#D8B24A", stroke: INK, "stroke-width": 2.5 }, tG); if (c.spiral) el("path", { d: `M${cx0 - 3},${yy} a3,3 0 1,1 3,3`, fill: "none", stroke: "#8A6A20", "stroke-width": 1.6 }, tG); });
        if (c.skirt) { path(tG, `M${-hw - 8},6 L${hw + 8},6 L${hw + 30},96 Q0,108 ${-hw - 30},96 Z`, c.skirt, 4.2); [-24, -8, 8, 24].forEach((xx) => el("path", { d: `M${xx * 0.8},12 L${xx * 1.3},98`, stroke: c.jacketSh, "stroke-width": 3 }, tG)); path(tG, `M${-hw - 8},-4 L${hw + 8},-4 L${hw + 8},10 L${-hw - 8},10 Z`, c.belt || "#3A2A22", 3); }
        if (c.pouch) path(tG, `M${hw - 4},-6 h22 v26 h-22 z`, c.pouch, 3); }
      // ---------- neck, scarf / cravat
      path(Lneck, "M-12,-236 L12,-236 L14,-172 L-14,-172 Z", c.skin, 4); el("path", { d: "M-12,-236 L12,-236 L13,-196 Q0,-188 -13,-196 Z", fill: c.skinSh }, Lneck);
      if (c.outfit === "jjk" && c.collar && !c.collarTall) { path(Lneck, "M-25,-212 L25,-212 L28,-174 Q0,-166 -28,-174 Z", c.collar, 4.2); el("path", { d: "M-22,-206 L22,-206", stroke: c.jacketSh, "stroke-width": 2.5 }, Lneck); if (c.shirtCollar) path(Lneck, "M-24,-212 L-6,-212 L-14,-200 Z M24,-212 L6,-212 L14,-200 Z", "#F4F1EA", 3); }
      if (c.funnelHood) { path(LneckF, "M-33,-206 Q-40,-190 -32,-172 Q0,-160 32,-172 Q40,-190 33,-206 Q0,-196 -33,-206 Z", c.funnelHood, 4.5); el("path", { d: "M-30,-198 Q0,-188 30,-198", fill: "none", stroke: "#8E2028", "stroke-width": 3 }, LneckF); [-192, -180].forEach((yy) => el("circle", { cx: 20, cy: yy, r: 5, fill: "#D8B24A", stroke: INK, "stroke-width": 2.2 }, LneckF)); }
      if (c.collarTall) { path(LneckF, `M-30,${c.collarTall} Q-34,-196 -28,-172 Q0,-162 30,-172 Q36,-200 34,${c.collarTall - 10} Q0,${c.collarTall + 4} -30,${c.collarTall} Z`, c.collar, 4.5); el("path", { d: `M10,${c.collarTall - 2} L12,-170`, stroke: c.jacketSh, "stroke-width": 3 }, LneckF); if (!c.zip) el("circle", { cx: 24, cy: -200, r: 5.5, fill: "#D8B24A", stroke: INK, "stroke-width": 2.2 }, LneckF); }
      if (c.cravat) { path(Lneck, "M-17,-188 Q0,-196 17,-188 L13,-170 Q22,-150 8,-136 Q0,-142 -8,-136 Q-22,-150 -13,-170 Z", "#F7F5F0", 3.5); el("path", { d: "M-4,-170 L-2,-140 M5,-168 L4,-142", stroke: "#CFCBC2", "stroke-width": 2.5 }, Lneck); }
      if (c.scarf) { path(Lneck, "M-40,-196 Q-46,-178 -34,-166 Q0,-150 34,-166 Q46,-178 40,-196 Q20,-206 0,-204 Q-20,-206 -40,-196 Z", c.scarf, 4.5);
        el("path", { d: "M-30,-172 Q0,-160 30,-172 M-34,-186 Q-10,-176 10,-186", fill: "none", stroke: c.scarfSh, "stroke-width": 4 }, Lneck); }
      // ---------- arms (shoulders at ±(sw-10), -168): upper 108, fore 100
      const mkArm = (p, d) => { const ua = G(p), fa = G(ua), hd = G(fa); seg(ua, 104, 31, 25, c.jacket || c.shirt, c.jacketSh || c.shirtSh);
        fa.setAttribute("transform", "translate(0,104)"); el("circle", { r: 13, fill: c.jacket || c.shirt }, fa); seg(fa, 96, 25, 20, c.shortSleeve ? c.skin : (c.jacket || c.shirt), c.shortSleeve ? c.skinSh : (c.jacketSh || c.shirtSh)); if (c.rolled) path(fa, "M-14,20 L14,20 L13,34 L-13,34 Z", c.jacketSh, 3.5);
        if (c.outfit === "scout") el("path", { d: "M-10,92 L10,92", stroke: c.jacketSh, "stroke-width": 7 }, fa);
        hd.setAttribute("transform", "translate(0,96)"); const hs = {};
        hs.relax = G(hd); path(hs.relax, "M-9,0 L9,0 Q12,14 8,26 Q0,32 -6,26 Q-12,14 -9,0 Z", c.skin, 3.5); el("path", { d: "M-2,14 v10 M3,13 v10", stroke: c.skinSh, "stroke-width": 2 }, hs.relax);
        hs.open = G(hd); path(hs.open, "M-10,0 L10,0 L12,22 Q13,34 4,36 L-6,36 Q-13,30 -11,20 Z M10,8 Q20,12 18,22", c.skin, 3.5); el("path", { d: "M-6,22 v12 M-1,22 v14 M4,22 v12", stroke: c.skinSh, "stroke-width": 2 }, hs.open);
        hs.fist = G(hd); path(hs.fist, "M-12,2 Q-14,22 -6,26 L8,26 Q15,22 13,2 Z", c.skin, 3.8); el("path", { d: "M-8,12 h18 M-8,19 h17", stroke: c.skinSh, "stroke-width": 2.2 }, hs.fist);
        hs.point = G(hd); path(hs.point, "M-12,2 Q-14,20 -6,24 L8,24 Q15,20 13,2 Z", c.skin, 3.8); path(hs.point, "M-2,22 L-3,46 Q0,50 3,46 L4,22", c.skin, 3);
        hs.grip = G(hd); const bl = G(hs.grip); // handle + blade (rotates by bL/bR)
        path(bl, "M-5,-6 h10 v20 h-10 z", "#4A4F57", 3); const bd = G(bl); path(bd, "M-6,12 L6,12 L5,196 L-1,206 L-5,196 Z", "#DCE2E8", 3.2); el("path", { d: "M2,16 L1.6,194", stroke: "#FFFFFF", "stroke-width": 2.5 }, bd); el("path", { d: "M-6,60 h12 M-6,110 h12 M-6,160 h12", stroke: "#AEB6BF", "stroke-width": 1.6 }, bd);
        path(hs.grip, "M-12,2 Q-14,22 -6,26 L8,26 Q15,22 13,2 Z", c.skin, 3.8); el("path", { d: "M-8,12 h18 M-8,19 h17", stroke: c.skinSh, "stroke-width": 2.2 }, hs.grip);
        hs.hammer = G(hd); path(hs.hammer, "M-3,-30 L3,-30 L4,40 L-4,40 Z", "#8A5A34", 3); path(hs.hammer, "M-16,-46 L16,-46 L18,-28 L-18,-28 Z", "#9AA2AC", 3.5); path(hs.hammer, "M-12,2 Q-14,22 -6,26 L8,26 Q15,22 13,2 Z", c.skin, 3.8);
        hs.flowers = G(hd); el("path", { d: "M-2,10 L-14,-46 M2,10 L4,-54 M6,10 L20,-44", stroke: "#4E8A3E", "stroke-width": 4, fill: "none" }, hs.flowers); path(hs.flowers, "M-16,-4 L16,-4 L10,22 L-10,22 Z", "#F4EEE0", 3);
        [[-14, -50, "#F4F4F0"], [4, -60, "#F2C230"], [20, -48, "#E88AA0"], [-4, -42, "#F4F4F0"]].forEach(([fx, fy, fc]) => { el("circle", { cx: fx, cy: fy, r: 10, fill: fc, stroke: INK, "stroke-width": 2.5 }, hs.flowers); el("circle", { cx: fx, cy: fy, r: 3, fill: "#D8A030" }, hs.flowers); });
        path(hs.flowers, "M-12,2 Q-14,22 -6,26 L8,26 Q15,22 13,2 Z", c.skin, 3.8);
        hs.dog = G(hd); path(hs.dog, "M-13,0 Q-16,24 -4,30 L10,30 Q17,22 14,0 Z", c.skin, 3.8); path(hs.dog, "M-10,0 L-12,-22 L-4,-4 M4,-4 L10,-22 L12,0", c.skin, 3.2); el("path", { d: "M-6,16 h14", stroke: c.skinSh, "stroke-width": 2 }, hs.dog);
        return { ua, fa, hs, bl, bd, d, hd }; };
      const arms = [mkArm(LarmF, -1), mkArm(LarmN, 1)];
      // ---------- head
      const hG = G(Lhead), hBack = G(hG), hFace = G(hG), hFront = G(hG);
      const parts = { back: path(hBack, "", c.backCol || c.hairSh, 4.5),
        earL: c.ears ? path(hFace, "", c.skin, 3.8) : null, earR: c.ears ? path(hFace, "", c.skin, 3.8) : null, face: path(hFace, "", c.skin, 4.8) };
      parts.cut = c.undercut ? [el("path", { d: "", fill: c.shaved, opacity: 0.85 }, hFace), el("path", { d: "", fill: c.shaved, opacity: 0.85 }, hFace)] : null;
      const clipId = uid + "face"; const cp = el("clipPath", { id: clipId }, defs); const faceClip = el("path", { d: "" }, cp);
      parts.shadeHair = el("path", { d: "", fill: c.skinSh, "clip-path": `url(#${clipId})` }, hFace);
      parts.shadeJaw = el("path", { d: "", fill: c.skinSh, opacity: 0.8, "clip-path": `url(#${clipId})` }, hFace);
      const eyeG = G(hFace), eyes = [-1, 1].map((d) => { const g = G(eyeG), id = uid + "eye" + d, ecp = el("clipPath", { id }, defs), clipP = el("path", { d: "" }, ecp);
        const white = el("path", { d: "", fill: "#FFFFFF" }, g), ig = G(g, { "clip-path": `url(#${id})` });
        const iris = el("ellipse", { fill: grad(uid + "ir", [[0, c.eye.iris[1]], [0.55, c.eye.iris[0]], [1, c.eye.iris[2]]]) }, ig), pupil = el("ellipse", { fill: "#101014" }, ig), ring = el("ellipse", { fill: "none", stroke: c.eye.iris[1], "stroke-width": 2 }, ig);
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
      parts.strands = (c.strands || []).map(() => path(hFront, "", c.hair, 3.6)); parts.capF = el("path", { d: "", fill: c.hair }, hFront); parts.capL = path(hFront, "", "none", 4.6);
      parts.front = c.strands ? null : path(hFront, "", c.hair, 4.5); parts.hi = (c.hiArcs || []).map(() => el("path", { d: "", fill: "none", stroke: c.hairHi ? c.hairHi : "#fff", "stroke-width": 9, "stroke-linecap": "round", "stroke-dasharray": "26 10", opacity: 0.95 }, hFront));
      parts.frontSh = el("path", { d: "", fill: "none", stroke: INK, "stroke-width": 2.4, "stroke-linecap": "round", opacity: 0.55 }, hFront);
      // ---------- the head drawn for a given turn and expression
      const EX = { // o: lid openness, cv: extra lid cover, ir: iris scale, bd: brow drop, ba: brow angle add, m: mouth
        neutral: { o: 1, cv: 0, ir: 1, bd: 0, ba: 0, m: "line" }, determined: { o: 0.86, cv: 0.16, ir: 0.9, bd: 0.05, ba: 14, m: "frown" },
        shout: { o: 1.12, cv: -0.1, ir: 0.62, bd: 0.07, ba: 22, m: "shout" }, smirk: { o: 0.8, cv: 0.2, ir: 1, bd: 0.02, ba: 6, m: "smirk" },
        smile: { o: 0.95, cv: 0, ir: 1, bd: -0.02, ba: -4, m: "smile" }, grin: { o: 0, cv: 0, ir: 1, bd: -0.04, ba: -6, m: "grin" },
        sad: { o: 0.8, cv: 0.1, ir: 1, bd: -0.02, ba: -18, m: "sad" }, wow: { o: 1.25, cv: -0.25, ir: 0.55, bd: -0.08, ba: -8, m: "wow" },
        tired: { o: 0.55, cv: 0.4, ir: 1, bd: 0.02, ba: 0, m: "line" }, closed: { o: 1, cv: 0, ir: 1, bd: 0.02, ba: 4, m: "line", shut: true }, gruff: { o: 0.7, cv: 0.3, ir: 0.9, bd: 0.05, ba: 16, m: "frown" }, cold: { o: 0.7, cv: 0.35, ir: 0.95, bd: 0.03, ba: 6, m: "line" },
        strain: { o: 0.7, cv: 0.2, ir: 0.8, bd: 0.06, ba: 16, m: "teeth" }, talk: { o: 1, cv: 0, ir: 1, bd: 0, ba: 0, m: "line" } };
      const drawHead = (tn, ex, talkO, blink, crying, acc, marks) => {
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
          q.pupil.setAttribute("cx", IX); q.pupil.setAttribute("cy", IY + ry * K * 0.08); q.pupil.setAttribute("rx", rx * K * 0.42); q.pupil.setAttribute("ry", ry * K * 0.44);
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
        acc(t, a) { accK.push([t, a]); accK.sort((p1, p2) => p1[0] - p2[0]); return h; }, marks(t0, t1 = 1e9) { markK.push([t0, t1]); return h; }, cry(t0, t1 = 1e9) { cries.push([t0, t1]); return h; },
        say(id) { const st = window.DT[id][0]; window.WORDS[id].forEach((w) => talks.push([st + w.start, st + w.end])); return h; } };
      const poseAt = (t) => { const cur = Object.assign({}, P0); for (const k of keys) { if (t < k.t) break; const u = k.dur ? ease(clamp((t - k.t) / k.dur, 0, 1)) : 1; for (const j of JOINTS) if (k.p[j] !== undefined || true) { const nv = k.p[j] !== undefined ? k.p[j] : (k.full ? P0[j] : cur[j]); cur[j] = cur[j] + (nv - cur[j]) * u; } } return cur; };
      const turnAt = (t) => { let v = turns[0].v; for (const q of turns) { if (t < q.t) break; const u = q.dur ? ease(clamp((t - q.t) / q.dur, 0, 1)) : 1; v = v + (q.v - v) * u; } return v; };
      const xAt = (t) => { let px = moves[0].x, py = y, run = null, vel = 0; for (const m of moves) { if (t < m.t) break; const u0 = clamp((t - m.t) / m.dur, 0, 1), u = m.run || m.ez === "linear" ? u0 : m.ez === "out" ? 1 - Math.pow(1 - u0, 3) : m.ez === "in" ? u0 * u0 * u0 : ease(u0), x0 = px; px = px + (m.x - px) * u; if (m.y !== undefined) py = py + (m.y - py) * u; if (u0 < 1 && u0 > 0) { run = m.run; vel = (m.x - x0) / m.dur; } } return [px, run, vel, py]; };
      const tr = (g, x0, y0, a) => g.setAttribute("transform", `translate(${x0.toFixed(1)},${y0.toFixed(1)}) rotate(${a.toFixed(2)})`);
      let lastSide = null;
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
        // arms ride the torso
        const ta = q.torso * Math.PI / 180;
        arms.forEach((ar, i) => { const sx = (i ? 1 : -1) * (c.sw - 2) * sq, sy = -166 + breath, X = sx * Math.cos(ta) - sy * Math.sin(ta), Y = sx * Math.sin(ta) + sy * Math.cos(ta);
          tr(ar.ua, X, Y, (i ? q.aR : q.aL) + q.torso + (i ? -1 : 1) * breath * 0.5); tr(ar.fa, 0, 104, i ? q.eR : q.eL); });
        const hk = hand.filter((x2) => t >= x2[0]).pop(), bk = blade.filter((x2) => t >= x2[0]).pop()[1];
        arms.forEach((ar, i) => { const nm = hk[i + 1]; for (const k in ar.hs) ar.hs[k].style.display = k === nm ? "inline" : "none"; ar.bl.style.display = bk ? "inline" : "none"; ar.bl.setAttribute("transform", `rotate(${(i ? q.bR : q.bL).toFixed(1)})`); });
        // head
        const NX = 0, NY = NECK, hx = NX * Math.cos(ta) - NY * Math.sin(ta), hy = NX * Math.sin(ta) + NY * Math.cos(ta);
        const speaking = talks.find(([a, b]) => t >= a && t < b), talkO = speaking ? 0.3 + 0.7 * Math.abs(Math.sin((t - speaking[0]) * 17)) : 0;
        Lhead.setAttribute("transform", `translate(${hx.toFixed(1)},${(hy + breath).toFixed(1)}) rotate(${(q.torso + q.head + (speaking ? Math.sin(t * 9) * 1.5 : 0)).toFixed(2)}) translate(${-NX},${-NY})`);
        let ex = faces[0][1]; for (const [tt, ee] of faces) if (t >= tt) ex = ee;
        const blink = (t * 1000 + x * 13) % 3700 < 110 && ex !== "shout"; drawHead(tn * (dir < 0 ? -1 : 1), ex, talkO, blink, cries.some(([a, b]) => t >= a && t < b), accK.filter((q2) => t >= q2[0]).pop()[1], markK.some(([a, b]) => t >= a && t < b));
        // cloak: hangs behind, flaps with pose.cape and speed
        if (capeP) { const cf = clamp(q.cape + Math.abs(vel) / 900, 0, 1.4), wv = Math.sin(t * 13) * 10 * cf, back = -cf * 120, lift2 = -cf * 120;
          const sx = (c.sw + 2) * sq; const L = (k2) => `${(-sx - 10 - k2 * 20 + back * k2).toFixed(1)},${(150 + lift2 * k2 + wv * k2).toFixed(1)}`;
          capeP.setAttribute("d", `M${-sx + 6},-184 Q0,-198 ${sx - 6},-184 Q${sx + 26},-40 ${sx + 30 + back * 0.6},${130 + lift2 * 0.7 - wv} Q${(back * 0.8).toFixed(1)},${(176 + lift2 + wv).toFixed(1)} ${L(1)} Q${-sx - 30},-40 ${-sx + 6},-184 Z`);
          capeS.setAttribute("d", `M${sx - 10},-150 Q${sx + 18},-40 ${sx + 24 + back * 0.6},${124 + lift2 * 0.7 - wv} L${sx - 6 + back * 0.5},${130 + lift2 * 0.7} Q${sx - 4},-40 ${sx - 24},-150 Z`);
          Lcape.setAttribute("transform", `rotate(${(q.torso * 0.8).toFixed(2)})`); }
      };
      return h;
    }
    return { make, POSES, designs: D };
  };
})();
