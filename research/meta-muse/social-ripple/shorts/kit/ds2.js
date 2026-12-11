/* DS2: Demon Slayer set 2 props (all drawn by us).  const D2 = DS2(K, N);
   night(p,x0,x1,top,bot,{moon:[x,y,r],stars,seed,sky})     night sky with a moon and stars
   roof(p,cx,ridgeY,w,{depth,far})                          a tiled roof seen side-on: sit characters on ridgeY
   butterfly(p,x,y,s,col,{amp,ph})                          one glowing butterfly, fluttering on its own
   dawn(p,x0,x1,top,fl,{sunX,u:(t)=>0..1,hills})            a sky that goes from night to sunrise as u goes 0 → 1
   train(p,x,fl,s,{tilt})  carriage(p,x,fl,s,rot)           the wrecked locomotive and a carriage on its side
   compass(p,x,y,r,t0,t1)                                   the snowflake pattern under Akaza's feet
   card(p,x,y,w,h,fill)  txt(p,s,x,y,size,fill,font)  */
(function () {
  window.DS2 = function (K, N) {
    const el = K.el, INK = K.INKC, clamp = K.clamp, defs = K.I.defs;
    const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
    let gid = 0; const grad = (stops) => { const id = "d2g" + (gid++), lg = el("linearGradient", { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, lg)); return `url(#${id})`; };
    const night = (p, x0, x1, top, bot, o = {}) => { const g = el("g", {}, p), r = rnd(o.seed || 11), sky = o.sky || [[0, "#0B1230"], [0.55, "#1B2A58"], [1, "#34477E"]];
      el("rect", { x: x0, y: top, width: x1 - x0, height: bot - top, fill: grad(sky) }, g);
      for (let i = 0; i < (o.stars ?? 70); i++) el("circle", { cx: x0 + r() * (x1 - x0), cy: top + r() * (bot - top) * 0.8, r: 1.5 + r() * 3, fill: "#F4F1FF", opacity: 0.35 + r() * 0.6 }, g);
      if (o.moon) { const [mx, my, mr] = o.moon; el("circle", { cx: mx, cy: my, r: mr * 2.1, fill: "#C9D8F0", opacity: 0.08 }, g); el("circle", { cx: mx, cy: my, r: mr * 1.45, fill: "#C9D8F0", opacity: 0.14 }, g); el("circle", { cx: mx, cy: my, r: mr, fill: "#F4F0D6" }, g);
        el("path", { d: `M${mx - mr * 0.45},${my - mr * 0.3} a${mr * 0.22},${mr * 0.17} 0 1,0 1,0 M${mx + mr * 0.2},${my + mr * 0.32} a${mr * 0.3},${mr * 0.2} 0 1,0 1,0 M${mx + mr * 0.3},${my - mr * 0.5} a${mr * 0.12},${mr * 0.1} 0 1,0 1,0`, fill: "#DAD5B6", opacity: 0.8 }, g); }
      return g; };
    const roof = (p, cx, ry, w, o = {}) => { const g = el("g", {}, p), hw = w / 2, dp = o.depth || 1100, far = o.far !== false;
      if (far) { const r = rnd(5); let d = `M${cx - hw - 300},${ry + 40}`; for (let x = cx - hw - 300; x <= cx + hw + 300; x += 90) d += ` Q${x + 45},${ry - 130 - r() * 190} ${x + 90},${ry - 20 - r() * 40}`; el("path", { d: d + ` L${cx + hw + 300},${ry + 40} Z`, fill: "#111A33" }, g);
        [[-520, 250, 120], [470, 330, 150]].forEach(([dx, ww, hh]) => { el("path", { d: `M${cx + dx - ww},${ry + 10} Q${cx + dx - ww * 0.5},${ry - hh * 0.5} ${cx + dx},${ry - hh} Q${cx + dx + ww * 0.5},${ry - hh * 0.5} ${cx + dx + ww},${ry + 10} Z`, fill: "#1A2442" }, g); el("rect", { x: cx + dx - 34, y: ry - 60, width: 68, height: 46, fill: "#F2C66A", opacity: 0.5 }, g); }); }
      el("path", { d: `M${cx - hw},${ry} L${cx + hw},${ry} L${cx + hw + 160},${ry + dp} L${cx - hw - 160},${ry + dp} Z`, fill: grad([[0, "#3A4566"], [1, "#1C233C"]]), stroke: INK, "stroke-width": 6 }, g);
      for (let r = 0; r < dp / 62; r++) { const y = ry + 56 + r * 62, k = (y - ry) / dp, xa = cx - hw - 160 * k, xb = cx + hw + 160 * k, st = 64 + r * 2.4; let d = "";
        for (let x = xa + (r % 2 ? st / 2 : 0); x < xb - 8; x += st) d += `M${x.toFixed(0)},${y} q${(st / 2).toFixed(0)},${(18 + r).toFixed(0)} ${Math.min(st, xb - x).toFixed(0)},0 `;
        el("path", { d, stroke: "#11172A", "stroke-width": 5, fill: "none", opacity: 0.8 }, g); el("path", { d: `M${xa},${y - 30} L${xb},${y - 30}`, stroke: "#55638C", "stroke-width": 2.5, opacity: 0.3 }, g); }
      el("rect", { x: cx - hw - 16, y: ry - 24, width: w + 32, height: 50, rx: 22, fill: "#4A5880", stroke: INK, "stroke-width": 6 }, g);
      for (let x = cx - hw + 30; x < cx + hw; x += 86) el("path", { d: `M${x},${ry - 22} v46`, stroke: "#2A3352", "stroke-width": 4 }, g);
      [-1, 1].forEach((s) => { el("circle", { cx: cx + s * (hw + 6), cy: ry, r: 40, fill: "#56658F", stroke: INK, "stroke-width": 6 }, g); el("circle", { cx: cx + s * (hw + 6), cy: ry, r: 16, fill: "#2A3352" }, g); });
      return g; };
    const butterfly = (p, x, y, s, col, o = {}) => { const g = el("g", {}, p), w = el("g", {}, g), ph = o.ph ?? x * 0.013, amp = o.amp ?? 46;
      el("circle", { r: 34, fill: col, opacity: 0.16 }, g);
      const wing = (sx) => { const q = el("g", {}, w); el("path", { d: "M0,0 C-10,-44 -58,-50 -52,-12 C-50,6 -20,8 0,0 Z M0,2 C-16,10 -42,30 -24,40 C-10,46 -2,22 0,2 Z", fill: col, stroke: "#2A2140", "stroke-width": 3, transform: `scale(${sx},1)` }, q); return q; };
      const a = wing(1), b = wing(-1); el("path", { d: "M0,-14 L0,26", stroke: "#2A2140", "stroke-width": 6, "stroke-linecap": "round" }, w);
      N.ups.push((t) => { if (o.t0 != null) { const on = t >= o.t0 && t < (o.t1 ?? 1e9); g.setAttribute('display', on ? 'inline' : 'none'); if (!on) return; } const tt = Math.max(0, t - (o.t0 || 0)), f = Math.abs(Math.sin(t * 9 + ph * 7)) * 0.75 + 0.25, dx = Math.sin(t * 0.9 + ph) * amp, dy = Math.sin(t * 1.5 + ph * 2) * amp * 0.5 - (o.rise || 0) * tt;
        g.setAttribute("transform", `translate(${(x + dx).toFixed(1)},${(y + dy).toFixed(1)}) rotate(${(Math.sin(t * 0.9 + ph) * 16).toFixed(1)}) scale(${s})`); a.setAttribute("transform", `scale(${f.toFixed(2)},1)`); b.setAttribute("transform", `scale(${f.toFixed(2)},1)`); });
      return g; };
    const dawn = (p, x0, x1, top, fl, o = {}) => { const g = el("g", {}, p), w = x1 - x0, sx = o.sunX ?? (x0 + x1) / 2, r = rnd(o.seed || 3);
      el("rect", { x: x0, y: top, width: w, height: fl - top, fill: grad([[0, "#0C1330"], [0.6, "#1E2C5A"], [1, "#3A4A80"]]) }, g);
      const st = el("g", {}, g); for (let i = 0; i < 60; i++) el("circle", { cx: x0 + r() * w, cy: top + r() * (fl - top) * 0.7, r: 1.5 + r() * 3, fill: "#F4F1FF", opacity: 0.4 + r() * 0.5 }, st);
      const warm = el("rect", { x: x0, y: top, width: w, height: fl - top, fill: grad([[0, "#3E5C9E"], [0.45, "#E38E7A"], [0.8, "#F9B45E"], [1, "#FFE08A"]]), opacity: 0 }, g);
      const sun = el("g", {}, g); el("circle", { r: 330, fill: "#FFE9A8", opacity: 0.22 }, sun); el("circle", { r: 220, fill: "#FFF0B8", opacity: 0.35 }, sun); el("circle", { r: 130, fill: "#FFF8DC" }, sun);
      const rays = el("g", { opacity: 0 }, sun); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; el("path", { d: `M${Math.cos(a - 0.05) * 170},${Math.sin(a - 0.05) * 170} L${Math.cos(a) * 760},${Math.sin(a) * 760} L${Math.cos(a + 0.05) * 170},${Math.sin(a + 0.05) * 170} Z`, fill: "#FFF2B8", opacity: 0.3 }, rays); }
      let d = `M${x0},${fl + 10}`; const rr = rnd(9); for (let x = x0; x <= x1; x += 100) d += ` Q${x + 50},${fl - 150 - rr() * 190} ${x + 100},${fl - 40 - rr() * 60}`; const hills = el("path", { d: d + ` L${x1},${fl + 10} Z`, fill: "#141C36" }, g);
      const gr = el("rect", { x: x0, y: fl, width: w, height: o.gh || 900, fill: "#232A3E" }, g), gw = el("rect", { x: x0, y: fl, width: w, height: o.gh || 900, fill: "#C98A58", opacity: 0 }, g); el("rect", { x: x0, y: fl, width: w, height: 12, fill: "#000", opacity: 0.3 }, g);
      const up = (t) => { const u = clamp(o.u ? o.u(t) : 0, 0, 1); warm.setAttribute("opacity", u.toFixed(3)); st.setAttribute("opacity", (1 - u).toFixed(2)); rays.setAttribute("opacity", clamp((u - 0.6) / 0.4, 0, 1).toFixed(2)); rays.setAttribute("transform", `rotate(${(t * 6).toFixed(1)})`);
        sun.setAttribute("transform", `translate(${sx},${(fl + 150 - u * 360).toFixed(1)})`); gw.setAttribute("opacity", (u * 0.34).toFixed(3)); hills.setAttribute("fill", u > 0.5 ? "#2A2440" : "#141C36"); };
      N.ups.push(up); return { g, up }; };
    const wheel = (p, x, y, r) => { el("circle", { cx: x, cy: y, r, fill: "#15161C", stroke: INK, "stroke-width": 5 }, p); el("circle", { cx: x, cy: y, r: r * 0.62, fill: "#7E2A24", stroke: INK, "stroke-width": 3 }, p); el("circle", { cx: x, cy: y, r: r * 0.2, fill: "#15161C" }, p); };
    const train = (p, x, fl, s, o = {}) => { const g = el("g", { transform: `translate(${x},${fl}) rotate(${o.tilt ?? -16}) scale(${s})` }, p);
      el("rect", { x: -330, y: -250, width: 520, height: 170, rx: 80, fill: "#1E2029", stroke: INK, "stroke-width": 7 }, g); el("rect", { x: 150, y: -330, width: 230, height: 260, rx: 10, fill: "#262934", stroke: INK, "stroke-width": 7 }, g);
      el("rect", { x: 130, y: -356, width: 270, height: 34, rx: 8, fill: "#15161C", stroke: INK, "stroke-width": 5 }, g); el("rect", { x: 200, y: -290, width: 120, height: 90, fill: "#F2C66A", opacity: 0.35, stroke: INK, "stroke-width": 5 }, g);
      el("path", { d: "M-260,-250 v-90 h-22 v-26 h104 v26 h-22 v90 Z", fill: "#15161C", stroke: INK, "stroke-width": 6 }, g); el("path", { d: "M-110,-250 q40,-70 80,0 Z", fill: "#262934", stroke: INK, "stroke-width": 6 }, g);
      el("circle", { cx: -330, cy: -165, r: 82, fill: "#262934", stroke: INK, "stroke-width": 7 }, g); el("circle", { cx: -330, cy: -165, r: 30, fill: "#C9A24E", stroke: INK, "stroke-width": 4 }, g);
      el("path", { d: "M-420,-80 L-330,-80 L-330,-10 L-470,-10 Z", fill: "#7E2A24", stroke: INK, "stroke-width": 6 }, g); el("rect", { x: -330, y: -90, width: 710, height: 34, fill: "#7E2A24", stroke: INK, "stroke-width": 5 }, g);
      [-220, -60, 100].forEach((wx) => wheel(g, wx, -40, 62)); wheel(g, 290, -30, 44); el("path", { d: "M-220,-40 L100,-40", stroke: "#B9BCC6", "stroke-width": 12, "stroke-linecap": "round" }, g);
      return g; };
    const carriage = (p, x, fl, s, rot = 0) => { const g = el("g", { transform: `translate(${x},${fl}) rotate(${rot}) scale(${s})` }, p);
      el("rect", { x: -330, y: -300, width: 660, height: 250, rx: 14, fill: "#3E2622", stroke: INK, "stroke-width": 7 }, g); el("rect", { x: -350, y: -330, width: 700, height: 44, rx: 16, fill: "#1E2029", stroke: INK, "stroke-width": 6 }, g);
      for (let i = 0; i < 6; i++) el("rect", { x: -290 + i * 100, y: -250, width: 70, height: 96, fill: i % 3 === 1 ? "#F2C66A" : "#151821", opacity: i % 3 === 1 ? 0.45 : 1, stroke: INK, "stroke-width": 5 }, g);
      el("rect", { x: -330, y: -120, width: 660, height: 20, fill: "#7E2A24" }, g); [-230, -130, 130, 230].forEach((wx) => wheel(g, wx, -30, 40)); return g; };
    const compass = (p, x, y, r, t0, t1) => { const g = el("g", { transform: `translate(${x},${y}) scale(1,0.3)`, opacity: 0 }, p), sp = el("g", {}, g); el("circle", { r, fill: "#3E78D8", opacity: 0.16 }, g);
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, L = i % 2 ? r * 0.62 : r, cx = Math.cos(a), sy = Math.sin(a); el("path", { d: `M0,0 L${cx * L},${sy * L}`, stroke: i % 2 ? "#7FB2FF" : "#DCEBFF", "stroke-width": i % 2 ? 7 : 11, "stroke-linecap": "round" }, sp);
        if (!(i % 2)) { const bx = cx * L * 0.7, by = sy * L * 0.7; el("path", { d: `M${bx + Math.cos(a + 0.9) * 54},${by + Math.sin(a + 0.9) * 54} L${bx},${by} L${bx + Math.cos(a - 0.9) * 54},${by + Math.sin(a - 0.9) * 54}`, stroke: "#DCEBFF", "stroke-width": 8, fill: "none", "stroke-linecap": "round" }, sp); } }
      el("circle", { r: r * 0.34, fill: "none", stroke: "#DCEBFF", "stroke-width": 7 }, sp);
      N.ups.push((t) => { const u = clamp((t - t0) / 0.3, 0, 1) * (1 - clamp((t - t1) / 0.3, 0, 1)); g.setAttribute("opacity", (u * (0.82 + 0.18 * Math.sin(t * 9))).toFixed(2)); sp.setAttribute("transform", `rotate(${(t * 20).toFixed(1)}) scale(${(0.4 + 0.6 * clamp((t - t0) / 0.3, 0, 1)).toFixed(2)})`); }); return g; };
    const card = (p, x, y, w, h, fill, stroke) => el("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 22, fill, stroke: stroke || INK, "stroke-width": 6 }, p);
    const txt = (p, s, x, y, size, fill, font, anchor) => { const t = el("text", { x, y, "text-anchor": anchor || "middle", "font-family": font || "Anton", "font-size": size, fill: fill || INK }, p); t.textContent = s; return t; };
    return { night, roof, butterfly, dawn, train, carriage, compass, card, txt, grad };
  };
})();
