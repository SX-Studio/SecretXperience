/* OW: Overwatch (Hudson) props. const O = OW(K, N);
   city(p,x0,x1,top,fl,{sky,far,near,win,ground,seed,fire})  rain(p,x0,x1,top,bot,{col,op})  puddle(p,x,y,w)  canopy(p,x,y,r,handX,handY)
   office(p,cx,fl,{sign})  helmet(p,x,y,s) -> {g, light}  crate(p,x,y,s)  card(p,x,y,w,h,fill) */
(function () {
  window.OW = function (K, N) {
    const el = K.el, INK = K.INKC;
    const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
    const city = (p, x0, x1, top, fl, o = {}) => { const r = rnd(o.seed || 7), sky = o.sky || ["#0B1020", "#141C33", "#22304F"], g = el("g", {}, p), h = fl - top;
      sky.forEach((c, i) => el("rect", { x: x0, y: top + (h * i) / sky.length, width: x1 - x0, height: h / sky.length + 2, fill: c }, g));
      [[o.far || "#1A2440", 0.62, 0.3], [o.near || "#0E1528", 0.42, 0.55]].forEach(([c, hk, wk], li) => { let x = x0; while (x < x1) { const w = 110 + r() * 150, bh = h * (hk * (0.55 + r() * 0.6)); el("rect", { x, y: fl - bh, width: w, height: bh + 4, fill: c }, g);
        if (li === 1 || r() > 0.4) for (let yy = fl - bh + 30; yy < fl - 50; yy += 58) for (let xx = x + 18; xx < x + w - 26; xx += 44) if (r() < wk * 0.5) el("rect", { x: xx, y: yy, width: 20, height: 30, fill: o.win || "#F2C96A", opacity: 0.35 + r() * 0.5 }, g); x += w + 6; } });
      if (o.fire) for (let i = 0; i < 6; i++) { const fx = x0 + r() * (x1 - x0); el("path", { d: `M${fx - 60},${fl} Q${fx - 30},${fl - 220} ${fx},${fl - 120} Q${fx + 20},${fl - 300} ${fx + 60},${fl} Z`, fill: "#FF7A2E", opacity: 0.5 }, g); }
      el("rect", { x: x0, y: fl, width: x1 - x0, height: o.gh || 480, fill: o.ground || "#141A28" }, g); el("rect", { x: x0, y: fl, width: x1 - x0, height: 14, fill: "#000", opacity: 0.35 }, g); return g; };
    const rain = (p, x0, x1, top, bot, o = {}) => { const g = el("g", { opacity: o.op || 0.5 }, p), m = el("g", {}, g), r = rnd(31), cell = []; for (let i = 0; i < 5; i++) cell.push([r() * 160, r() * 300]);
      for (let cx = x0 - 160; cx < x1 + 160; cx += 160) for (let cy = top - 300; cy < bot + 300; cy += 300) cell.forEach(([a, b]) => el("path", { d: `M${cx + a},${cy + b} l-14,56`, stroke: o.col || "#9FB6D8", "stroke-width": 3.2, "stroke-linecap": "round" }, m));
      N.ups.push((t) => m.setAttribute("transform", `translate(${(-(t * 220) % 160).toFixed(1)},${((t * 1100) % 300).toFixed(1)})`)); return g; };
    const puddle = (p, x, y, w) => { const g = el("g", {}, p); el("ellipse", { cx: x, cy: y, rx: w, ry: w * 0.3, fill: "#0A0E18", stroke: "#3A4A6A", "stroke-width": 4 }, g); el("ellipse", { cx: x - w * 0.3, cy: y - w * 0.1, rx: w * 0.3, ry: w * 0.05, fill: "#5E7AA8", opacity: 0.35 }, g); return g; };
    // the war machine's head, upside down, as the reflection
    const warHead = (p, x, y, s) => { const g = el("g", { transform: `translate(${x},${y}) scale(${s},${-s * 0.62})`, opacity: 0.9 }, p); el("path", { d: "M-46,-58 Q-52,-110 0,-116 Q52,-110 46,-58 L40,-6 L12,22 L-12,22 L-40,-6 Z", fill: "#232733", stroke: "#000", "stroke-width": 5 }, g);
      el("path", { d: "M-36,-50 L-8,-34 L-8,-24 L-36,-36 Z M36,-50 L8,-34 L8,-24 L36,-36 Z", fill: "#FF4A3A" }, g); el("path", { d: "M-44,-56 L-4,-30 L-4,-18 L-44,-26 Z M44,-56 L4,-30 L4,-18 L44,-26 Z", fill: "#FF4A3A", opacity: 0.3 }, g); return g; };
    const canopy = (p, x, y, r, hx, hy) => { const g = el("g", {}, p); el("path", { d: `M${x},${y} L${hx},${hy}`, stroke: "#000", "stroke-width": 13, "stroke-linecap": "round" }, g); el("path", { d: `M${x},${y} L${hx},${hy}`, stroke: "#3C3F4C", "stroke-width": 7, "stroke-linecap": "round" }, g);
      let d = `M${x - r},${y} Q${x - r * 0.9},${y - r * 0.72} ${x},${y - r * 0.8} Q${x + r * 0.9},${y - r * 0.72} ${x + r},${y}`; for (let i = 3; i >= 0; i--) { const a = x - r + (i * r) / 2, b = a + r / 2; d += ` Q${(a + b) / 2},${y - r * 0.16} ${a},${y}`; }
      el("path", { d: d + " Z", fill: "#1E1F26", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round" }, g); [-0.5, 0, 0.5].forEach((k) => el("path", { d: `M${x},${y - r * 0.8} Q${x + k * r * 0.7},${y - r * 0.5} ${x + k * r},${y - 4}`, fill: "none", stroke: "#3C3F4C", "stroke-width": 3 }, g));
      el("path", { d: `M${x},${y - r * 0.8} v-26`, stroke: "#C9A24E", "stroke-width": 7, "stroke-linecap": "round" }, g); return g; };
    const office = (p, cx, fl, o = {}) => { const g = el("g", {}, p), x0 = cx - 1000, wh = o.wallH || 1500, top = fl - wh, dh = o.doorH || 900; el("rect", { x: x0, y: top, width: 2000, height: wh, fill: o.wall || "#2A2F3C" }, g); el("rect", { x: x0, y: fl, width: 2000, height: o.gh || 400, fill: o.floor || "#3A2C22" }, g); el("rect", { x: x0, y: fl - 16, width: 2000, height: 26, fill: "#1A1410" }, g);
      // window with blinds and the light they throw
      const wx = cx + (o.winX ?? -470), wy = fl - 1010; el("rect", { x: wx - 190, y: wy, width: 380, height: 520, fill: "#3E5878", stroke: INK, "stroke-width": 8 }, g); for (let i = 0; i < 11; i++) el("rect", { x: wx - 184, y: wy + 10 + i * 46, width: 368, height: 26, fill: "#C9B58A", opacity: 0.85 }, g);
      for (let i = 0; i < 6; i++) el("path", { d: `M${wx + 230},${fl + 40 + i * 70} l520,60 l0,22 l-520,-60 Z`, fill: "#E8C56A", opacity: 0.1 }, g);
      // door with a frosted pane and the firm's name
      const dx = cx + (o.doorX ?? 430), dy = fl - dh; el("rect", { x: dx - 190, y: dy, width: 380, height: dh, fill: "#4A3424", stroke: INK, "stroke-width": 8 }, g); el("rect", { x: dx - 150, y: dy + 60, width: 300, height: 400, fill: "#C9D4D8", stroke: INK, "stroke-width": 6, opacity: 0.92 }, g);
      const sign = el("g", {}, g); (o.sign || ["HUDSON", "INVESTIGATIONS"]).forEach((s, i) => { const tx = el("text", { x: dx, y: dy + 220 + i * 78, "text-anchor": "middle", "font-family": "Anton", "font-size": i ? 42 : 86, fill: "#15161C", "letter-spacing": 2 }, sign); tx.textContent = s; });
      el("circle", { cx: dx + 150, cy: fl - 420, r: 16, fill: "#C9A24E", stroke: INK, "stroke-width": 4 }, g); return { g, sign, dx, dy, wx, wy }; };
    const desk = (p, x, fl, w) => { const g = el("g", {}, p); el("rect", { x: x - w / 2, y: fl - 250, width: w, height: 40, fill: "#6A4A30", stroke: INK, "stroke-width": 6 }, g); el("rect", { x: x - w / 2 + 20, y: fl - 212, width: w - 40, height: 212, fill: "#4E3622", stroke: INK, "stroke-width": 6 }, g); return g; };
    const helmet = (p, x, y, s) => { const g = el("g", { transform: `translate(${x},${y}) scale(${s})` }, p); el("path", { d: "M-70,0 Q-78,-96 0,-104 Q78,-96 70,0 L52,26 L-52,26 Z", fill: "#3A2A52", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round" }, g); el("path", { d: "M-58,-18 L58,-18 L50,6 L-50,6 Z", fill: "#17121F", stroke: INK, "stroke-width": 4 }, g);
      el("path", { d: "M-70,0 l-22,-34 l16,-10 Z M70,0 l22,-34 l-16,-10 Z", fill: "#5A3E7E", stroke: INK, "stroke-width": 4 }, g); el("path", { d: "M-30,-98 Q0,-70 30,-98", fill: "none", stroke: "#5A3E7E", "stroke-width": 6 }, g);
      const glow = el("circle", { cx: 0, cy: -6, r: 26, fill: "#FF4ADF", opacity: 0.25 }, g), light = el("circle", { cx: 0, cy: -6, r: 10, fill: "#FF4ADF", stroke: INK, "stroke-width": 2.5 }, g); return { g, light, glow }; };
    const crate = (p, x, y, s) => { const g = el("g", { transform: `translate(${x},${y}) scale(${s})` }, p); el("rect", { x: -60, y: -100, width: 120, height: 100, fill: "#B98A52", stroke: INK, "stroke-width": 5 }, g); el("path", { d: "M-60,-66 H60 M-60,-34 H60 M-20,-100 V0 M20,-100 V0", stroke: "#7A5630", "stroke-width": 4 }, g); return g; };
    const card = (p, x, y, w, h, fill, stroke) => el("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 22, fill, stroke: stroke || INK, "stroke-width": 6 }, p);
    const txt = (p, s, x, y, size, fill, font, anchor) => { const t = el("text", { x, y, "text-anchor": anchor || "middle", "font-family": font || "Anton", "font-size": size, fill: fill || INK }, p); t.textContent = s; return t; };
    return { city, rain, puddle, warHead, canopy, office, desk, helmet, crate, card, txt };
  };
})();
