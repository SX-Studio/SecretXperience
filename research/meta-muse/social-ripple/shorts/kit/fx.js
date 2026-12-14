/* FX: anime action effects for Shorts (all drawn by us).
   const X = FX(K);  … then pass X.tick into K.run({ extra }) (or call X.tick(t) from your own extra).
   Screen space (over the world, under captions):
     X.radial(on, off, {cx, cy, n, r0, col, w})      flickering radial speed lines (focus lines) around a point on screen
     X.streaks(on, off, {ang, n, col, speed})          parallel speed lines (flight, dash)
     X.impact(t, {dur, red})                           impact frame: the picture inverts to high-contrast black/white (or red) for a few frames
     X.flash(t, {dur, col})                            white flash
   World space (in K.ink):
     X.slash(cx, cy, r, a0, a1, t, {dur, w, col})      blade smear: a crescent that sweeps from angle a0 to a1 and fades
     X.wire(fromFn, ax, ay, t0, t1)                    ODM wire from a moving point (fromFn(t) -> [x,y]) to an anchor, with a spark on hit
     X.dust(x, y, t, {n, size})                        landing / dash dust puff
     X.ring(cx, cy, t, {r, col, dur})                  shockwave ring
     X.afterimage(hero, t0, t1, {n, gap})              ghost copies trailing a fast move (clones the rig's root)
     X.water(cx, cy, r, a0, a1, t, {dur, w})           Water Breathing: a woodblock-print wave that follows the cut (deep blue band, pale stripes, foam claws, spray)
     X.flame(cx, cy, r, a0, a1, t, {dur, w})           fire arc that follows the cut (flame tongues trail behind the blade)
     X.threads(lines, t0, t1, {cut, col})              taut threads [[x1,y1,x2,y2],…] that shoot out, hold, then go slack and fall when cut */
(function () {
  window.FX = function (K) {
    const { el, clamp, ease, INKC } = K, svg = K.svg, cam = K.world.parentNode, ups = [], defs = K.I.defs;
    const over = el("g", {}); svg.insertBefore(over, cam.nextSibling); const under = el("g", {}); svg.insertBefore(under, cam);
    const rnd = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const fr = (t) => Math.floor(t * 30);
    // impact-frame filters
    if (!defs.querySelector("#fxInv")) {
      const f1 = el("filter", { id: "fxInv", "color-interpolation-filters": "sRGB" }, defs); el("feColorMatrix", { type: "matrix", values: "-2.2 -2.2 -2.2 0 3.6  -2.2 -2.2 -2.2 0 3.6  -2.2 -2.2 -2.2 0 3.6  0 0 0 1 0" }, f1);
      const f2 = el("filter", { id: "fxRed", "color-interpolation-filters": "sRGB" }, defs); el("feColorMatrix", { type: "matrix", values: "-2.4 -2.4 -2.4 0 3.9  -2.6 -2.6 -2.6 0 2.2  -2.6 -2.6 -2.6 0 2.0  0 0 0 1 0" }, f2); }
    const X = { ups, over };
    X.radial = (on, off, o = {}) => { const g = el("g", { opacity: 0 }, o.over ? over : under), p = el("path", { d: "", fill: o.col || INKC }, g), cx = o.cx ?? 540, cy = o.cy ?? 960, n = o.n || 80, r0 = o.r0 || 330, w = o.w || 9;
      ups.push((t) => { const v = t >= on && t < off; g.setAttribute("opacity", v ? (o.op ?? 0.9) : 0); if (!v) return; const f = fr(t); let d = "";
        for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + rnd(f * 7 + i) * 0.08, ri = r0 * (0.8 + 0.5 * rnd(f * 13 + i)), wd = w * (0.4 + rnd(f + i * 3)), R = 1500;
          const ca = Math.cos(a), sa = Math.sin(a), px = -sa, py = ca;
          d += `M${(cx + ca * ri).toFixed(0)},${(cy + sa * ri).toFixed(0)} L${(cx + ca * R + px * wd).toFixed(0)},${(cy + sa * R + py * wd).toFixed(0)} L${(cx + ca * R - px * wd).toFixed(0)},${(cy + sa * R - py * wd).toFixed(0)} Z`; }
        p.setAttribute("d", d); }); return X; };
    X.streaks = (on, off, o = {}) => { const g = el("g", { opacity: 0 }, o.over ? over : under), p = el("path", { d: "", fill: o.col || INKC }, g), n = o.n || 46, ang = (o.ang ?? 0) * Math.PI / 180, sp = o.speed || 5000;
      ups.push((t) => { const v = t >= on && t < off; g.setAttribute("opacity", v ? (o.op ?? 0.75) : 0); if (!v) return; const f = fr(t); let d = ""; const ca = Math.cos(ang), sa = Math.sin(ang);
        for (let i = 0; i < n; i++) { const off2 = (rnd(i * 5.3) * 2400 - 1200), len = 300 + rnd(i * 9 + f) * 700, along = ((rnd(i * 2.1) * 3000 + t * sp) % 3200) - 1600, wd = 2 + rnd(i * 3.7) * 6;
          const mx = 540 + ca * along - sa * off2, my = 960 + sa * along + ca * off2; d += `M${(mx - ca * len).toFixed(0)},${(my - sa * len).toFixed(0)} L${(mx - sa * wd).toFixed(0)},${(my + ca * wd).toFixed(0)} L${(mx + sa * wd).toFixed(0)},${(my - ca * wd).toFixed(0)} Z`; }
        p.setAttribute("d", d); }); return X; };
    const impacts = [];
    X.impact = (t, o = {}) => { impacts.push([t, t + (o.dur || 0.1), o.red ? "fxRed" : "fxInv"]); return X; };
    X.flash = (t, o = {}) => { const r = el("rect", { width: 1080, height: 1920, fill: o.col || "#FFFDF0", opacity: 0 }, over); ups.push((tt) => { const u = (tt - t) / (o.dur || 0.25); r.setAttribute("opacity", u > 0 && u < 1 ? (1 - u) * (o.op ?? 0.9) : 0); }); return X; };
    X.slash = (cx, cy, r, a0, a1, t0, o = {}) => { const g = el("g", { opacity: 0 }, o.p || K.ink), body = el("path", { d: "", fill: o.col || "#FFFFFF", stroke: INKC, "stroke-width": 4, "stroke-linejoin": "round" }, g), glow = el("path", { d: "", fill: "none", stroke: o.glow || "#9FD6F2", "stroke-width": 10, opacity: 0.7, "stroke-linecap": "round" }, g);
      const dur = o.dur || 0.32, w = o.w || 46, rad = (a) => a * Math.PI / 180;
      ups.push((t) => { const u = (t - t0) / dur; if (u <= 0 || u >= 1) { g.setAttribute("opacity", 0); return; } const sweep = ease(clamp(u / 0.4, 0, 1)), fade = u < 0.4 ? 1 : 1 - (u - 0.4) / 0.6;
        const ah = a0 + (a1 - a0) * sweep, at = a0 + (a1 - a0) * clamp((u - 0.25) / 0.75, 0, 1) * 0.9, N = 18; let outer = [], inner = [];
        for (let i = 0; i <= N; i++) { const k = i / N, a = rad(at + (ah - at) * k), th = w * Math.sin(Math.PI * Math.min(1, k * 1.15)) * fade; outer.push([cx + Math.cos(a) * (r + th * 0.3), cy + Math.sin(a) * (r + th * 0.3)]); inner.push([cx + Math.cos(a) * (r - th), cy + Math.sin(a) * (r - th)]); }
        const P = (q) => q.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" L");
        body.setAttribute("d", `M${P(outer)} L${P(inner.reverse())} Z`); glow.setAttribute("d", `M${P(outer)}`); g.setAttribute("opacity", 1); }); return X; };
    X.wire = (from, ax, ay, t0, t1, o = {}) => { const g = el("g", { opacity: 0 }, o.p || K.ink), l = el("path", { d: "", fill: "none", stroke: "#2B2B30", "stroke-width": o.w || 4 }, g), l2 = el("path", { d: "", fill: "none", stroke: "#C9CED4", "stroke-width": 1.5 }, g), sp = el("path", { d: "", fill: "#FFF4B8", stroke: INKC, "stroke-width": 3 }, g);
      const shoot = o.shoot || 0.12; ups.push((t) => { if (t < t0 || t >= t1) { g.setAttribute("opacity", 0); return; } g.setAttribute("opacity", 1); const [fx, fy] = from(t), u = clamp((t - t0) / shoot, 0, 1), ex = fx + (ax - fx) * u, ey = fy + (ay - fy) * u;
        l.setAttribute("d", `M${fx.toFixed(1)},${fy.toFixed(1)} L${ex.toFixed(1)},${ey.toFixed(1)}`); l2.setAttribute("d", l.getAttribute("d"));
        const k = (t - t0 - shoot) / 0.2; if (k > 0 && k < 1) { let d = ""; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, R = 14 + 40 * k; d += `M${ax},${ay} L${(ax + Math.cos(a + 0.2) * R).toFixed(1)},${(ay + Math.sin(a + 0.2) * R).toFixed(1)} L${(ax + Math.cos(a) * R * 0.5).toFixed(1)},${(ay + Math.sin(a) * R * 0.5).toFixed(1)} Z`; } sp.setAttribute("d", d); sp.setAttribute("opacity", 1 - k); } else sp.setAttribute("d", ""); }); return X; };
    X.dust = (x, y, t0, o = {}) => { const n = o.n || 9, s = o.size || 1, g = el("g", {}, o.p || K.ink), cs = [...Array(n)].map((_, i) => el("circle", { r: 0, fill: "#E9DFC8", stroke: "#8A7F6A", "stroke-width": 3, opacity: 0 }, g));
      ups.push((t) => { const u = (t - t0) / 0.7; cs.forEach((c, i) => { if (u <= 0 || u >= 1) { c.setAttribute("opacity", 0); return; } const d = (i % 2 ? 1 : -1) * (40 + i * 26) * s * ease(Math.min(1, u * 1.6)); c.setAttribute("cx", (x + d).toFixed(1)); c.setAttribute("cy", (y - 18 * s - Math.abs(d) * 0.12 - u * 30 * s).toFixed(1)); c.setAttribute("r", ((18 + i * 3) * s * (0.6 + u)).toFixed(1)); c.setAttribute("opacity", (1 - u).toFixed(2)); }); }); return X; };
    X.ring = (cx, cy, t0, o = {}) => { const c = el("ellipse", { fill: "none", stroke: o.col || "#FFFFFF", "stroke-width": 14, opacity: 0 }, o.p || K.ink), R = o.r || 500, dur = o.dur || 0.5;
      ups.push((t) => { const u = (t - t0) / dur; if (u <= 0 || u >= 1) { c.setAttribute("opacity", 0); return; } c.setAttribute("cx", cx); c.setAttribute("cy", cy); c.setAttribute("rx", (R * ease(u)).toFixed(1)); c.setAttribute("ry", (R * 0.3 * ease(u)).toFixed(1)); c.setAttribute("opacity", (1 - u).toFixed(2)); c.setAttribute("stroke-width", (16 * (1 - u) + 2).toFixed(1)); }); return X; };
    const arcFx = (kind) => (cx, cy, r, a0, a1, t0, o = {}) => { const W = kind === "water", g = el("g", { opacity: 0 }, o.p || K.ink);
      const body = el("path", { d: "", fill: o.col || (W ? "#1F4E9A" : "#D8361C"), stroke: INKC, "stroke-width": 5, "stroke-linejoin": "round" }, g), s1 = el("path", { d: "", fill: "none", stroke: o.mid || (W ? "#3F86D8" : "#FF8A2A"), "stroke-linecap": "round" }, g), s2 = el("path", { d: "", fill: "none", stroke: o.light || (W ? "#B4DCF8" : "#FFE27A"), "stroke-linecap": "round" }, g);
      const foam = el("path", { d: "", fill: W ? "#FFFFFF" : (o.mid || "#FF8A2A"), stroke: INKC, "stroke-width": 3.5, "stroke-linejoin": "round" }, g), spray = el("path", { d: "", fill: W ? "#FFFFFF" : "#FFE27A", stroke: INKC, "stroke-width": 3 }, g);
      const dur = o.dur || 0.75, w = o.w || 96, rad = (a) => a * Math.PI / 180, sg = Math.sign(a1 - a0) || 1, n1 = (v) => v.toFixed(1), dot = (x, y, z) => `M${n1(x - z)},${n1(y)} a${n1(z)},${n1(z)} 0 1,0 ${n1(2 * z)},0 a${n1(z)},${n1(z)} 0 1,0 ${n1(-2 * z)},0 `;
      ups.push((t) => { const u = (t - t0) / dur; if (u <= 0 || u >= 1) { g.setAttribute("opacity", 0); return; }
        const sweep = ease(clamp(u / 0.32, 0, 1)), fade = u < 0.55 ? 1 : 1 - (u - 0.55) / 0.45, ah = a0 + (a1 - a0) * sweep, at = a0 + (a1 - a0) * clamp((u - 0.3) / 0.7, 0, 1) * 0.85, N = 24, pts = [], f = fr(t);
        for (let i = 0; i <= N; i++) { const k = i / N, a = rad(at + (ah - at) * k), th = w * Math.pow(Math.sin(Math.PI * Math.min(1, k * 1.08)), 0.8) * (0.4 + 0.6 * fade); pts.push([a, th, k]); }
        const P = (rf, rev) => (rev ? pts.slice().reverse() : pts).map(([a, th]) => n1(cx + Math.cos(a) * rf(th)) + "," + n1(cy + Math.sin(a) * rf(th))).join(" L");
        body.setAttribute("d", `M${P((th) => r + th * 0.35)} L${P((th) => r - th * 0.65, true)} Z`);
        s1.setAttribute("d", `M${P((th) => r - th * 0.08)}`); s1.setAttribute("stroke-width", n1(w * 0.2)); s2.setAttribute("d", `M${P((th) => r - th * 0.36)}`); s2.setAttribute("stroke-width", n1(w * 0.09));
        let fd = "", sd = "";
        pts.forEach(([a, th, k], i) => { if (k < 0.2 || th < 8) return; const R0 = r + th * 0.35;
          if (W) { if (i % 2) return; const z = th * (0.15 + 0.2 * k); fd += dot(cx + Math.cos(a) * (R0 + z * 0.25), cy + Math.sin(a) * (R0 + z * 0.25), z); } // foam claws along the crest
          else { const a2 = a - sg * rad(5), len = th * (0.5 + 0.9 * rnd(i * 3.3 + f)), back = a - sg * rad(4 + 9 * rnd(i * 1.7 + f)); fd += `M${n1(cx + Math.cos(a) * (R0 - 4))},${n1(cy + Math.sin(a) * (R0 - 4))} L${n1(cx + Math.cos(back) * (R0 + len))},${n1(cy + Math.sin(back) * (R0 + len))} L${n1(cx + Math.cos(a2) * (R0 - 4))},${n1(cy + Math.sin(a2) * (R0 - 4))} Z `; } });
        for (let i = 0; i < 12; i++) { const a = rad(ah) - sg * rnd(i * 3.1) * 0.55, out = 30 + rnd(i * 7.7) * 160 * (0.3 + u), z = (W ? 5 : 3) + rnd(i * 5.3) * (W ? 9 : 6); sd += dot(cx + Math.cos(a) * (r + out), cy + Math.sin(a) * (r + out) + (W ? 1 : -1) * u * u * 60, z); }
        foam.setAttribute("d", fd); spray.setAttribute("d", sd); g.setAttribute("opacity", Math.min(1, fade * 1.6).toFixed(2)); }); return X; };
    X.water = arcFx("water"); X.flame = arcFx("flame");
    X.threads = (lines, t0, t1, o = {}) => { const g = el("g", { opacity: 0 }, o.p || K.ink), glow = el("path", { d: "", fill: "none", stroke: o.glow || "#E0483C", "stroke-width": o.gw || 7, opacity: 0.55, "stroke-linecap": "round" }, g), core = el("path", { d: "", fill: "none", stroke: o.col || "#FFFFFF", "stroke-width": o.w || 3, "stroke-linecap": "round" }, g);
      const shoot = o.shoot || 0.14, cut = o.cut ?? 1e9;
      ups.push((t) => { if (t < t0 || t >= t1) { g.setAttribute("opacity", 0); return; } const u = clamp((t - t0) / shoot, 0, 1), c = clamp((t - cut) / 0.7, 0, 1); let d = "";
        lines.forEach(([x1, y1, x2, y2], i) => { const k = clamp(u * 1.4 - (i % 5) * 0.08, 0, 1), ex = x1 + (x2 - x1) * k, ey = y1 + (y2 - y1) * k;
          if (!c) d += `M${x1},${y1} L${ex.toFixed(1)},${ey.toFixed(1)} `; else { const sag = c * c * (160 + (i % 3) * 60), mx = (x1 + ex) / 2, my = (y1 + ey) / 2 + sag; d += `M${x1},${(y1 + c * c * 40).toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${ex.toFixed(1)},${(ey + sag * 1.3).toFixed(1)} `; } });
        glow.setAttribute("d", d); core.setAttribute("d", d); g.setAttribute("opacity", (1 - c).toFixed(2)); }); return X; };
    X.afterimage = (hero, t0, t1, o = {}) => { const n = o.n || 3, gap = o.gap || 0.035, ghosts = [...Array(n)].map((_, i) => { const g = hero.root.cloneNode(true); g.setAttribute("opacity", 0); hero.root.parentNode.insertBefore(g, hero.root); return g; });
      ups.push((t) => { ghosts.forEach((g, i) => { const tt = t - (i + 1) * gap, on = t >= t0 && t < t1 && tt >= t0; if (!on) { g.setAttribute("opacity", 0); return; } hero.update(tt); g.innerHTML = hero.root.innerHTML; g.setAttribute("transform", hero.root.getAttribute("transform")); g.setAttribute("opacity", (0.4 * (1 - i / n)).toFixed(2)); }); if (t >= t0 && t < t1) hero.update(t); }); return X; };
    X.tick = (t) => { ups.forEach((f) => f(t)); const im = impacts.find(([a, b]) => t >= a && t < b); cam.setAttribute("filter", im ? `url(#${im[2]})` : ""); };
    return X;
  };
})();
