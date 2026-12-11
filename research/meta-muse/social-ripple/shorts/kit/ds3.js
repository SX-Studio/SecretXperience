/* DS3: Demon Slayer set 3 props (all drawn by us).  const D3 = DS3(K, N);
   veranda(p,x0,x1,top,fl,{dusk})        the Butterfly Mansion's wooden veranda: sky, garden, eave, posts, sliding paper doors, plank floor (stand characters on fl)
   coin(p,x,y,r)                         Kanao's coin. returns { g, set(x,y,spin,side,scale) }  side: "表" (heads) | "裏" (tails); spin 0..1 squashes it as it turns
   zzz(p,x,y,t0,t1)                      a sleep bubble and rising Z's beside a head
   bolt(p,pts,t0,{w,col,dur})            a jagged lightning streak drawn along pts, flashing then fading
   vignette(p,cx,cy,r,fill)              a round memory window. returns the group to draw into (clipped to the circle)
   card(p,x,y,w,h,fill)  txt(p,s,x,y,size,fill,font) */
(function () {
  window.DS3 = function (K, N) {
    const el = K.el, INK = K.INKC, clamp = K.clamp, defs = K.I.defs;
    let gid = 0; const grad = (stops) => { const id = "d3g" + (gid++), lg = el("linearGradient", { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); stops.forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, lg)); return `url(#${id})`; };
    const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
    const P = (p, d, fill, sw = 5, stroke = INK) => el("path", { d, fill, stroke, "stroke-width": sw, "stroke-linejoin": "round", "stroke-linecap": "round" }, p);
    const txt = (p, s, x, y, size, fill, font) => { const t = el("text", { x, y, "text-anchor": "middle", "font-family": font || "Anton", "font-size": size, fill: fill || INK }, p); t.textContent = s; return t; };
    const card = (p, x, y, w, h, fill) => el("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 18, fill: fill || "#FFFDF6", stroke: INK, "stroke-width": 6 }, p);
    const veranda = (p, x0, x1, top, fl, o = {}) => { const g = el("g", {}, p), w = x1 - x0, r = rnd(7);
      el("rect", { x: x0, y: top, width: w, height: fl - top, fill: grad(o.dusk ? [[0, "#F2B27A"], [0.6, "#F7D9A8"], [1, "#FBEFD2"]] : [[0, "#7DBDEC"], [0.6, "#BFE2F6"], [1, "#E9F6FB"]]) }, g);
      for (let i = 0; i < 5; i++) { const cx = x0 + (i + 0.3 + r() * 0.4) * w / 5, cy = top + 260 + r() * 300, k = 0.8 + r() * 0.6; el("path", { d: `M${cx - 120 * k},${cy} q${30 * k},${-50 * k} ${80 * k},${-26 * k} q${40 * k},${-54 * k} ${110 * k},${-12 * k} q${60 * k},${-6 * k} ${50 * k},${38 * k} Z`, fill: "#FFFFFF", opacity: 0.75 }, g); }
      let d = `M${x0},${fl - 150}`; for (let x = x0; x <= x1; x += 130) d += ` q${30 + r() * 20},${-150 - r() * 120} 65,${-90 - r() * 60} q${30},${-80 - r() * 70} 65,${90 + r() * 40}`; P(g, d + ` L${x1},${fl} L${x0},${fl} Z`, o.dusk ? "#5F8A4E" : "#5FA35A", 5);
      let d2 = `M${x0},${fl - 110}`; for (let x = x0; x <= x1; x += 90) d2 += ` q22,-46 45,-20 q22,-40 45,20`; P(g, d2 + ` L${x1},${fl} L${x0},${fl} Z`, o.dusk ? "#49743E" : "#3F8748", 5);
      // the house: eave, posts, a paper door panel at each side
      const eave = top + 330; P(g, `M${x0},${eave - 150} L${x1},${eave - 150} L${x1},${eave} L${x0},${eave + 40} Z`, "#3B2A22", 6); el("path", { d: `M${x0},${eave - 60} L${x1},${eave - 80}`, stroke: "#22160F", "stroke-width": 8 }, g);
      [[x0 + 330, 300], [x1 - 330, 300]].forEach(([px, pw], i) => { const xa = i ? px : x0, xb = i ? x1 : px; P(g, `M${xa},${eave + (i ? 0 : 36)} L${xb},${eave + (i ? 4 : 28)} L${xb},${fl} L${xa},${fl} Z`, "#F6EEDC", 6);
        for (let x = xa + 70; x < xb; x += 82) el("path", { d: `M${x},${eave + 30} V${fl}`, stroke: "#8A6A48", "stroke-width": 5 }, g); for (let y = eave + 150; y < fl - 20; y += 140) el("path", { d: `M${xa},${y} H${xb}`, stroke: "#8A6A48", "stroke-width": 5 }, g);
        P(g, `M${px - 22},${eave - 10} h44 V${fl} h-44 Z`, "#5A3F2E", 6); });
      // the plank floor
      P(g, `M${x0},${fl - 26} L${x1},${fl - 26} L${x1},${fl + 900} L${x0},${fl + 900} Z`, "#B98755", 6); el("rect", { x: x0, y: fl - 26, width: w, height: 34, fill: "#D9A873" }, g); el("path", { d: `M${x0},${fl + 8} H${x1}`, stroke: INK, "stroke-width": 5 }, g);
      for (let y = fl + 110; y < fl + 900; y += 120) el("path", { d: `M${x0},${y} H${x1}`, stroke: "#8E6239", "stroke-width": 5 }, g); for (let i = 0; i < 16; i++) { const xx = x0 + r() * w, yy = fl + 20 + Math.floor(r() * 7) * 120; el("path", { d: `M${xx},${yy} v96`, stroke: "#8E6239", "stroke-width": 4 }, g); }
      return g; };
    const coin = (p, x, y, r) => { const g = el("g", {}, p), s = el("g", {}, g); el("ellipse", { rx: r, ry: r, fill: "#E9B93A", stroke: INK, "stroke-width": 6 }, s); el("ellipse", { rx: r * 0.78, ry: r * 0.78, fill: "none", stroke: "#B5831E", "stroke-width": 4 }, s);
      const t = el("text", { x: 0, y: r * 0.36, "text-anchor": "middle", "font-family": "Patrick Hand", "font-weight": 700, "font-size": r * 1.05, fill: "#5A3D0C" }, s); t.textContent = "表"; el("path", { d: `M${-r * 0.5},${-r * 0.62} q${r * 0.3},${-r * 0.2} ${r * 0.56},${-r * 0.06}`, stroke: "#FFF2B8", "stroke-width": 5, "stroke-linecap": "round", fill: "none" }, s);
      const set = (cx, cy, spin = 0, side = "表", k = 1) => { g.setAttribute("transform", `translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${k})`); const c = Math.cos(spin * Math.PI * 2); s.setAttribute("transform", `scale(1,${(Math.abs(c) * 0.94 + 0.06).toFixed(3)})`); t.textContent = spin ? (c >= 0 ? "表" : "裏") : side; };
      set(x, y); return { g, set }; };
    const zzz = (p, x, y, t0, t1) => { const g = el("g", {}, p), bub = el("ellipse", { cx: x, cy: y, rx: 20, ry: 24, fill: "#D9F0FA", stroke: INK, "stroke-width": 4, opacity: 0.9 }, g), zs = [0, 1, 2].map((i) => txt(g, "Z", x, y, 54 + i * 16, "#FFFDF6"));
      zs.forEach((z) => { z.setAttribute("stroke", INK); z.setAttribute("stroke-width", 3); z.setAttribute("paint-order", "stroke"); });
      N.ups.push((t) => { const on = t >= t0 && t < t1; g.setAttribute("display", on ? "inline" : "none"); if (!on) return; const k = 1 + 0.35 * Math.sin((t - t0) * 2.6); bub.setAttribute("rx", (20 * k).toFixed(1)); bub.setAttribute("ry", (24 * k).toFixed(1));
        zs.forEach((z, i) => { const u = ((t - t0) * 0.55 + i / 3) % 1; z.setAttribute("x", (x + 60 + u * 150).toFixed(1)); z.setAttribute("y", (y - 50 - u * 230).toFixed(1)); z.setAttribute("opacity", (u < 0.15 ? u / 0.15 : 1 - Math.max(0, u - 0.7) / 0.3).toFixed(2)); }); }); return g; };
    const bolt = (p, pts, t0, o = {}) => { const d = "M" + pts.map((q) => q.join(",")).join(" L"), g = el("g", {}, p), a = el("path", { d, fill: "none", stroke: o.col || "#FFE14A", "stroke-width": (o.w || 26) + 22, "stroke-linejoin": "miter", "stroke-linecap": "round", opacity: 0.35 }, g),
      b = el("path", { d, fill: "none", stroke: o.col || "#FFE14A", "stroke-width": o.w || 26, "stroke-linejoin": "miter", "stroke-linecap": "round" }, g), c = el("path", { d, fill: "none", stroke: "#FFFDF0", "stroke-width": (o.w || 26) * 0.4, "stroke-linejoin": "miter", "stroke-linecap": "round" }, g), dur = o.dur || 0.6;
      let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); [a, b, c].forEach((e) => e.setAttribute("stroke-dasharray", len.toFixed(0)));
      N.ups.push((t) => { const u = (t - t0) / dur; g.setAttribute("display", u >= 0 && u < 1 ? "inline" : "none"); if (u < 0 || u >= 1) return; const dr = clamp(u / 0.18, 0, 1); [a, b, c].forEach((e) => e.setAttribute("stroke-dashoffset", (len * (1 - dr)).toFixed(0))); g.setAttribute("opacity", (u < 0.5 ? 1 : 1 - (u - 0.5) / 0.5).toFixed(2)); }); return g; };
    const vignette = (p, cx, cy, r, fill) => { const id = "d3v" + (gid++), cp = el("clipPath", { id }, defs); el("circle", { cx, cy, r }, cp); el("circle", { cx, cy, r: r + 10, fill: INK }, p); el("circle", { cx, cy, r, fill: fill || "#3A3046" }, p); return el("g", { "clip-path": `url(#${id})` }, p); };
    // the spider demon of Mount Natagumo (a man's pale head on a giant spider's body), hanging on its thread. returns { g, set(x,y,rot,k) }
    const spider = (p, x, y, s = 1) => { const g = el("g", {}, p), b = el("g", {}, g); el("path", { d: `M0,-2600 V-150`, stroke: "#E8EEF6", "stroke-width": 5, opacity: 0.7 }, b);
      const leg = (sx, a, m) => P(b, `M${sx * 70},${-40 + a * 34} q${sx * (150 + m)},${-190 + a * 50} ${sx * (250 + m)},${-60 + a * 80} q${sx * 40},${90} ${sx * 34},${200 - a * 10}`, "none", 20, "#1B1420");
      [0, 1, 2, 3].forEach((a) => { leg(-1, a, a * 14); leg(1, a, a * 14); });
      P(b, `M0,-210 C150,-230 190,-40 120,60 C70,130 -70,130 -120,60 C-190,-40 -150,-230 0,-210 Z`, "#33263B", 6); [[-50, -110, 26], [48, -120, 22], [0, -40, 30], [-70, -20, 16], [74, -30, 16]].forEach(([cx, cy, r]) => el("circle", { cx, cy, r, fill: "#5B3B5E", opacity: 0.8 }, b));
      // head: pale face, lank dark hair, red eyes, fangs
      P(b, `M-74,96 C-88,30 88,30 74,96 C80,170 40,214 0,216 C-40,214 -80,170 -74,96 Z`, "#E4DDE6", 6); P(b, `M-80,110 C-96,20 96,20 80,110 C60,60 30,56 0,74 C-30,56 -60,60 -80,110 Z`, "#2A1D30", 5);
      [-1, 1].forEach((sx) => { el("ellipse", { cx: sx * 30, cy: 124, rx: 17, ry: 12, fill: "#FFFDF6", stroke: INK, "stroke-width": 4 }, b); el("circle", { cx: sx * 30, cy: 124, r: 7, fill: "#C0282C" }, b); P(b, `M${sx * 12},176 l${sx * 6},26 l${sx * 8},-24`, "#FFFDF6", 3); });
      el("path", { d: `M-26,176 Q0,190 26,176`, stroke: INK, "stroke-width": 5, fill: "none", "stroke-linecap": "round" }, b); [[-46, 150], [46, 150], [0, 96]].forEach(([cx, cy]) => el("circle", { cx, cy, r: 6, fill: "#C0282C" }, b));
      const set = (cx, cy, rot = 0, k = 1) => g.setAttribute("transform", `translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(s * k).toFixed(3)})`); set(x, y); return { g, set }; };
    return { veranda, coin, zzz, bolt, vignette, spider, card, txt, grad };
  };
})();
