/* DS: Demon Slayer scene props for Shorts (all drawn by us).  const DSK = DS(I);  every prop draws into a parent group.
     DSK.handDemon(p, x, baseY, s)        the Hand Demon: a mound of arms, one eye between the fingers. returns { g, update(t), fade(u) }
     DSK.bigHand(p, x, y, ang, s)          one of its hands lying open (for the hand-holding beat). returns { g, fade(u) }
     DSK.forest(p, x0, x1, top, floorY, o) night forest: sky, moon, trunks, ground.  o.moon [x,y,r], o.wisteria, o.web, o.tint
     DSK.room(p, cx, cy, w, h)             the drum mansion room: tatami, sliding doors, beams (rotate the returned group)
     DSK.page(p, x, y, rot, s)             a manuscript page (lines of writing)
     DSK.robe(p, x, y, s, fill)            an empty kimono lying on the ground
     DSK.ash(p, x, y, w, t0, t1, o)        flakes rising as a demon fades. returns update(t)
     DSK.ups                               call each with t from your scene's extra() */
(function () {
  window.DS = function (I) {
    const { el, INKC } = I, ups = [], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const G = (p, a = {}) => el("g", a, p);
    const P = (p, d, fill, sw = 5, stroke = INKC) => el("path", { d, fill, stroke, "stroke-width": sw, "stroke-linejoin": "round", "stroke-linecap": "round" }, p);
    const rnd = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const n1 = (v) => v.toFixed(1);
    // a thick limb along a quadratic curve: ink outline, fill, shade stripe
    const limb = (p, x0, y0, cx, cy, x1, y1, w, fill, sh) => { const d = `M${n1(x0)},${n1(y0)} Q${n1(cx)},${n1(cy)} ${n1(x1)},${n1(y1)}`;
      el("path", { d, fill: "none", stroke: INKC, "stroke-width": w + 10, "stroke-linecap": "round" }, p); el("path", { d, fill: "none", stroke: fill, "stroke-width": w, "stroke-linecap": "round" }, p);
      if (sh) el("path", { d, fill: "none", stroke: sh, "stroke-width": w * 0.3, "stroke-linecap": "round", transform: `translate(${n1(w * 0.2)},${n1(w * 0.24)})`, opacity: 0.85 }, p);
      return Math.atan2(y1 - cy, x1 - cx) * 180 / Math.PI; };
    // a large hand at (x,y), fingers pointing along angle a (degrees). curl 0 = open, 1 = gripping
    const hand = (p, x, y, a, s, fill, sh, curl = 0.15, flip = 1, nail = "#7B2730") => { const g = G(p, { transform: `translate(${n1(x)},${n1(y)}) rotate(${n1(a)}) scale(${s},${s * flip})` });
      const fing = (ox, oy, ang, L, w) => { const r = ang * Math.PI / 180, mx = ox + Math.cos(r) * L * 0.55, my = oy + Math.sin(r) * L * 0.55, r2 = r + curl * 1.5, ex = mx + Math.cos(r2) * L * 0.5, ey = my + Math.sin(r2) * L * 0.5, d = `M${n1(ox)},${n1(oy)} L${n1(mx)},${n1(my)} L${n1(ex)},${n1(ey)}`;
        el("path", { d, fill: "none", stroke: INKC, "stroke-width": w + 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); el("path", { d, fill: "none", stroke: fill, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        el("path", { d: `M${n1(ex - Math.cos(r2) * 4)},${n1(ey - Math.sin(r2) * 4)} L${n1(ex + Math.cos(r2) * 9)},${n1(ey + Math.sin(r2) * 9)}`, stroke: nail, "stroke-width": w * 0.5, "stroke-linecap": "round" }, g); };
      fing(8, 26, 62, 46, 20); // thumb
      P(g, "M-14,-36 Q26,-46 50,-30 Q60,0 50,30 Q26,46 -14,36 Q-24,0 -14,-36 Z", fill, 5);
      el("path", { d: "M0,24 Q26,34 46,22 L50,30 Q26,46 -14,36 Z", fill: sh, opacity: 0.8 }, g);
      [[-25, -14, 62], [-8, -4, 70], [9, 5, 66], [25, 15, 54]].forEach(([oy, ang, L]) => fing(46, oy, ang, L, 17));
      return g; };

    const X = { ups, limb, hand };

    // ---------------------------------------------------------------- the Hand Demon
    X.handDemon = (p, x, baseY, s = 1, o = {}) => { const c = Object.assign({ body: "#84875F", sh: "#5C6046", arm: "#A9AB7C", armSh: "#6E7152", eye: "#FEFF8B", eyeSh: "#E2DB71", vein: "#5C6046" }, o.col || {});
      const g = G(p, { transform: `translate(${x},${baseY}) scale(${s})` }), back = G(g), bodyG = G(g), front = G(g);
      // reaching arms behind the body (animated)
      const reach = [[-300, -470, -560, -700, -640, -520, 62, -150], [300, -470, 560, -720, 660, -540, 62, -30], [-240, -620, -420, -960, -520, -900, 54, -130], [240, -630, 430, -980, 540, -900, 54, -50], [-330, -260, -620, -340, -700, -210, 66, 160], [330, -260, 620, -360, 710, -230, 66, 20]].map(([x0, y0, cx, cy, x1, y1, w, ha], i) => { const ag = G(back); const a = limb(ag, x0, y0, cx, cy, x1, y1, w, c.arm, c.armSh); hand(ag, x1, y1, a, 1.5, c.arm, c.armSh, 0.5, i % 2 ? 1 : -1, c.nail); return { ag, x0, y0, i }; });
      // the mound
      P(bodyG, "M-430,0 Q-470,-300 -330,-520 Q-250,-760 -90,-850 Q0,-890 90,-850 Q250,-760 330,-520 Q470,-300 430,0 Z", c.body, 7);
      el("path", { d: "M120,-840 Q250,-760 330,-520 Q470,-300 430,0 L250,0 Q330,-300 230,-560 Q190,-740 120,-840 Z", fill: c.sh, opacity: 0.9 }, bodyG);
      // arms wrapped around the body and the neck
      [[-400, -190, 0, -330, 400, -210, 78], [-380, -400, 20, -260, 392, -420, 70], [-330, -560, -40, -470, 330, -590, 62], [-250, -700, 0, -640, 250, -710, 54]].forEach(([x0, y0, cx, cy, x1, y1, w], i) => { const a = limb(bodyG, x0, y0, cx, cy, x1, y1, w, c.arm, c.armSh); hand(bodyG, x1 - 20, y1, a + (i % 2 ? 30 : -20), 1.15, c.arm, c.armSh, 0.9, i % 2 ? 1 : -1, c.nail); });
      el("path", { d: "M-300,-120 q40,-60 20,-140 M-200,-60 q10,-70 60,-110 M180,-90 q-30,-60 10,-130 M290,-160 q-10,-50 30,-90 M-120,-470 q30,20 20,60 M140,-500 q-20,30 0,60", fill: "none", stroke: c.vein, "stroke-width": 4, "stroke-linecap": "round", opacity: 0.7 }, bodyG);
      // the face: two hands clasped over it, one eye between the fingers
      const fy = -740; P(front, `M-120,${fy - 70} Q0,${fy - 120} 120,${fy - 70} Q150,${fy + 20} 100,${fy + 90} Q0,${fy + 130} -100,${fy + 90} Q-150,${fy + 20} -120,${fy - 70} Z`, c.sh, 6);
      const eye = G(front, { transform: `translate(34,${fy - 6})` }); el("ellipse", { rx: 40, ry: 26, fill: c.eye, stroke: INKC, "stroke-width": 5 }, eye); el("path", { d: "M-36,2 q8,-3 14,-1 M36,-4 q-9,0 -13,4 M-30,12 q7,-1 10,-5 M28,12 q-6,-2 -9,-6", fill: "none", stroke: "#C2463A", "stroke-width": 2.4, "stroke-linecap": "round" }, eye);
      const pup = el("path", { d: "M-4.5,-19 h9 v14.5 h13 v9 h-13 v14.5 h-9 v-14.5 h-13 v-9 h13 z", fill: "#17120A" }, eye); el("path", { d: "M-34,-6 q10,-8 22,-8 M14,-14 q12,2 20,10", fill: "none", stroke: c.eyeSh, "stroke-width": 3, "stroke-linecap": "round" }, eye);
      const eye2 = G(front, { transform: `translate(-58,${fy + 8})` }); el("ellipse", { rx: 20, ry: 13, fill: c.eye, stroke: INKC, "stroke-width": 4 }, eye2); el("path", { d: "M-2.5,-10 h5 v7.5 h7 v5 h-7 v7.5 h-5 v-7.5 h-7 v-5 h7 z", fill: "#17120A" }, eye2);
      // fingers across the face (leave the big eye showing)
      [[-150, fy - 30, 8, 150, 30], [-150, fy + 26, 4, 116, 28], [-146, fy + 76, -4, 150, 28], [150, fy - 62, 176, 124, 28], [150, fy + 58, 184, 100, 28]].forEach(([fx, fy2, ang, L, w]) => { const r = ang * Math.PI / 180, d = `M${fx},${fy2} L${n1(fx + Math.cos(r) * L)},${n1(fy2 + Math.sin(r) * L)}`; el("path", { d, stroke: INKC, "stroke-width": w + 9, "stroke-linecap": "round" }, front); el("path", { d, stroke: c.arm, "stroke-width": w, "stroke-linecap": "round" }, front); });
      const update = (t) => { reach.forEach((r) => r.ag.setAttribute("transform", `rotate(${n1(Math.sin(t * 1.7 + r.i * 1.3) * 5)} ${r.x0} ${r.y0})`)); pup.setAttribute("transform", `translate(${n1(Math.sin(t * 0.9) * 10)},0)`); bodyG.setAttribute("transform", `scale(${(1 + Math.sin(t * 1.4) * 0.006).toFixed(4)},${(1 + Math.sin(t * 1.4 + 1) * 0.008).toFixed(4)})`); };
      ups.push(update); return { g, update, eye }; };

    // one of its hands lying open on the ground (palm up), wrist at (x,y)
    X.bigHand = (p, x, y, ang, s = 1, o = {}) => { const c = Object.assign({ arm: "#B9BB8A", armSh: "#84875F", nail: "#7B2730" }, o.col || {}), g = G(p, { transform: `translate(${x},${y}) rotate(${ang}) scale(${s})` });
      limb(g, -330, 30, -160, 40, 0, 0, 74, c.arm, c.armSh); hand(g, 0, 0, 0, 1.9, c.arm, c.armSh, o.curl ?? 0.25, o.flip ?? 1, c.nail); return { g }; };

    // ---------------------------------------------------------------- night forest
    X.forest = (p, x0, x1, top, fl, o = {}) => { const g = G(p), sky = o.sky || ["#101A33", "#1B2B4B", "#25395A"], h = fl - top, id = "dsSky" + Math.round(top) + Math.round(x0);
      const lg = el("linearGradient", { id, x1: 0, y1: 0, x2: 0, y2: 1 }, I.defs); sky.forEach((cc, i) => el("stop", { offset: i / (sky.length - 1), "stop-color": cc }, lg));
      el("rect", { x: x0, y: top, width: x1 - x0, height: h + 700, fill: `url(#${id})` }, g);
      if (o.moon) { const [mx, my, mr] = o.moon; el("circle", { cx: mx, cy: my, r: mr * 1.9, fill: "#C9D8F0", opacity: 0.1 }, g); el("circle", { cx: mx, cy: my, r: mr * 1.35, fill: "#C9D8F0", opacity: 0.14 }, g); el("circle", { cx: mx, cy: my, r: mr, fill: "#F2EFD8" }, g); el("path", { d: `M${mx - mr * 0.4},${my - mr * 0.3} a${mr * 0.2},${mr * 0.16} 0 1,0 1,0 M${mx + mr * 0.2},${my + mr * 0.3} a${mr * 0.28},${mr * 0.2} 0 1,0 1,0`, fill: "#DDD8BC", opacity: 0.8 }, g); }
      // far trunks, then near trunks
      const n = o.n || 9, w = x1 - x0; for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const r = rnd(i * 7.3 + k * 31 + (o.seed || 0)), tx = x0 + (i + 0.15 + r * 0.7) * (w / n), tw = (k ? 70 : 38) * (0.7 + rnd(i + k * 5) * 0.7), col = k ? (o.trunk || "#0C1322") : (o.far || "#16223A");
          if (o.gap && tx > o.gap[0] && tx < o.gap[1]) continue;
          el("path", { d: `M${n1(tx - tw / 2)},${fl + 30} L${n1(tx - tw * 0.36)},${top} L${n1(tx + tw * 0.36)},${top} L${n1(tx + tw / 2)},${fl + 30} Z`, fill: col }, g);
          if (k) el("path", { d: `M${n1(tx - tw * 0.4)},${n1(top + h * (0.25 + r * 0.3))} q${n1(-90 - r * 80)},-40 ${n1(-150 - r * 100)},-130 M${n1(tx + tw * 0.4)},${n1(top + h * (0.4 + r * 0.2))} q${n1(80 + r * 60)},-30 ${n1(130 + r * 80)},-110`, fill: "none", stroke: col, "stroke-width": 14, "stroke-linecap": "round" }, g); }
      el("path", { d: `M${x0},${fl} Q${(x0 + x1) / 2},${fl - 26} ${x1},${fl} V${fl + 700} H${x0} Z`, fill: o.ground || "#131C2C" }, g);
      el("path", { d: `M${x0},${fl} Q${(x0 + x1) / 2},${fl - 26} ${x1},${fl}`, fill: "none", stroke: "#2C3D5C", "stroke-width": 5 }, g);
      if (o.wisteria) for (let i = 0; i < 16; i++) { const wx = x0 + (i + rnd(i * 3.1)) * (w / 16), L = 150 + rnd(i * 9.7) * 260, wg = G(g); for (let j = 0; j < 9; j++) el("ellipse", { cx: n1(wx + (rnd(i * 11 + j) - 0.5) * 34 * (1 - j / 11)), cy: n1(top + 10 + j * L / 9), rx: n1(17 - j * 1.3), ry: 15, fill: ["#9983FA", "#C7B0FE", "#6F62E2"][(i + j) % 3], opacity: 0.94 }, wg);
          ups.push((t) => wg.setAttribute("transform", `rotate(${n1(Math.sin(t * 1.1 + i) * 2.4)} ${n1(wx)} ${top})`)); }
      if (o.web) o.web.forEach(([wx, wy, wr]) => { let d = ""; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; d += `M${wx},${wy} L${n1(wx + Math.cos(a) * wr)},${n1(wy + Math.sin(a) * wr)} `; } [0.3, 0.55, 0.8, 1].forEach((rr) => { for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, b = a + Math.PI / 5, m = a + Math.PI / 10, R = rr * wr; d += `M${n1(wx + Math.cos(a) * R)},${n1(wy + Math.sin(a) * R)} Q${n1(wx + Math.cos(m) * R * 0.82)},${n1(wy + Math.sin(m) * R * 0.82)} ${n1(wx + Math.cos(b) * R)},${n1(wy + Math.sin(b) * R)} `; } }); el("path", { d, fill: "none", stroke: "#DCE6F4", "stroke-width": 2.6, opacity: 0.5 }, g); });
      return g; };

    // ---------------------------------------------------------------- the drum mansion room (drawn about its own centre so it can spin)
    X.room = (p, cx, cy, w = 1500, h = 1500, o = {}) => { const g = G(p, { transform: `translate(${cx},${cy})` }), r = G(g), hw = w / 2, hh = h / 2, wallH = h * 0.56, fy = -hh + wallH;
      el("rect", { x: -hw, y: -hh, width: w, height: h, fill: "#3B2F26" }, r);
      // back wall: sliding doors (fusuma) with dark frames
      el("rect", { x: -hw, y: -hh, width: w, height: wallH, fill: "#CDBE9C" }, r); const nd = 6, dw = w / nd;
      for (let i = 0; i < nd; i++) { const dx = -hw + i * dw; el("rect", { x: dx + 8, y: -hh + 70, width: dw - 16, height: wallH - 78, fill: i % 2 ? "#E6DBC0" : "#DDD0B0", stroke: "#2A1E16", "stroke-width": 8 }, r); el("circle", { cx: dx + (i % 2 ? 34 : dw - 34), cy: -hh + wallH * 0.56, r: 9, fill: "#2A1E16" }, r);
        el("path", { d: `M${dx + 30},${-hh + wallH * 0.3} q${dw * 0.2},-30 ${dw * 0.42},0 t${dw * 0.3},-10`, fill: "none", stroke: "#B5A47E", "stroke-width": 5, "stroke-linecap": "round" }, r); }
      el("rect", { x: -hw, y: -hh, width: w, height: 70, fill: "#2A1E16" }, r); el("rect", { x: -hw, y: fy - 16, width: w, height: 22, fill: "#2A1E16" }, r);
      // tatami floor in perspective-free blocks with dark borders
      el("rect", { x: -hw, y: fy + 6, width: w, height: h - wallH, fill: "#B9B27A" }, r); const rows = 3, th = (h - wallH) / rows;
      for (let j = 0; j < rows; j++) for (let i = 0; i < 4; i++) { const tw = w / 3, tx = -hw + i * tw - (j % 2 ? tw / 2 : 0), ty = fy + 6 + j * th; el("rect", { x: tx, y: ty, width: tw, height: th, fill: (i + j) % 2 ? "#C2BB82" : "#B4AC72", stroke: "#3D3A22", "stroke-width": 9 }, r);
          for (let k = 1; k < 7; k++) el("path", { d: `M${tx + 12},${ty + k * th / 7} h${tw - 24}`, stroke: "#A29A62", "stroke-width": 2, opacity: 0.7 }, r); }
      if (o.dark) el("rect", { x: -hw, y: -hh, width: w, height: h, fill: "#070B14", opacity: o.dark }, r);
      if (o.tint) el("rect", { x: -hw, y: -hh, width: w, height: h, fill: o.tint[0], opacity: o.tint[1], style: "mix-blend-mode:" + (o.blend || "soft-light") }, r);
      el("rect", { x: -hw, y: -hh, width: w, height: h, fill: "none", stroke: "#2A1E16", "stroke-width": 26 }, r);
      return { g, r, floorY: fy + 6, hw, hh }; };

    // a manuscript page: cream sheet with columns of brush writing
    X.page = (p, x, y, rot = 0, s = 1) => { const g = G(p, { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }); el("rect", { x: -46, y: -62, width: 92, height: 124, fill: "#F3EBD3", stroke: INKC, "stroke-width": 4 }, g);
      for (let i = 0; i < 5; i++) el("path", { d: `M${30 - i * 15},-48 v${70 + rnd(x + i * 3) * 30}`, stroke: "#3A3530", "stroke-width": 4.5, "stroke-dasharray": "9 4 5 4 12 5", "stroke-linecap": "round", opacity: 0.85 }, g); return g; };

    // an empty kimono on the ground (what a faded demon leaves behind). fill = colour or pattern url
    X.robe = (p, x, y, s = 1, fill = "#F3F4F7", o = {}) => { const g = G(p, { transform: `translate(${x},${y}) scale(${s})` });
      P(g, "M-250,6 Q-262,-34 -196,-44 L-74,-62 Q-10,-86 52,-60 L206,-40 Q262,-28 252,8 Q130,22 0,14 Q-130,24 -250,6 Z", fill, 5);                          // body of the robe, flat
      P(g, "M-196,-44 Q-250,-96 -306,-64 Q-318,-28 -262,-6 Q-240,-20 -196,-44 Z", fill, 5); P(g, "M206,-40 Q262,-104 322,-66 Q330,-30 262,-4 Q240,-22 206,-40 Z", fill, 5); // sleeves
      el("path", { d: "M-74,-62 Q-10,-30 52,-60 M-20,-46 L-10,12 M-140,-34 q20,20 10,44 M120,-34 q-16,22 -6,44", fill: "none", stroke: INKC, "stroke-width": 4, "stroke-linecap": "round" }, g);
      el("path", { d: "M-250,6 Q-130,24 0,14 Q130,22 252,8 L246,-6 Q130,6 0,0 Q-130,8 -246,-8 Z", fill: "rgba(40,50,90,0.2)" }, g);
      if (o.obi) P(g, "M-58,-58 L-34,-62 L-22,10 L-48,12 Z", o.obi, 4); return g; };

    // flakes rising while something fades: returns update(t). o: n, col, rise, spread
    X.ash = (p, x, y, w, t0, t1, o = {}) => { const n = o.n || 34, g = G(p), fl = [...Array(n)].map((_, i) => el("path", { d: "M-7,0 L0,-6 L7,0 L0,6 Z", fill: i % 3 ? (o.col || "#CFC8BC") : (o.col2 || "#8E8A84"), opacity: 0 }, g));
      const up = (t) => { fl.forEach((f, i) => { const d0 = t0 + rnd(i * 3.7) * (t1 - t0) * 0.7, life = 0.9 + rnd(i * 9.1) * 0.9, u = (t - d0) / life; if (u < 0 || u > 1) { f.setAttribute("opacity", 0); return; }
          const fx = x + (rnd(i * 5.3) - 0.5) * w + Math.sin(u * 5 + i) * 26 + u * (o.drift || 40), fy = y - u * (o.rise || 320) * (0.6 + rnd(i * 2.1) * 0.8) - rnd(i * 8.3) * (o.h || 60);
          f.setAttribute("opacity", ((1 - u) * 0.95).toFixed(2)); f.setAttribute("transform", `translate(${n1(fx)},${n1(fy)}) rotate(${n1(u * 300 + i * 40)}) scale(${(0.6 + rnd(i * 6.1) * 1.3).toFixed(2)})`); }); };
      ups.push(up); return up; };

    X.tick = (t) => ups.forEach((u) => u(t));
    return X;
  };
})();
