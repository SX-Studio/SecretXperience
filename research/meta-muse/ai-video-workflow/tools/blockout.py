"""Blockout builder: turns a shot spec (JSON) into a grey 3D previz clip with headless Blender (bpy).

    python blockout.py SPEC.json OUTDIR [--still T] [--frames A-B] [--scale 1.0]

The clip locks CAMERA, CUTS and TIMING before anything expensive is made. Proxies carry no design:
  hero   box-person; RED = the way he faces, BLACK = his back, GREEN = sides and top (reads at any size)
  others one flat colour each ("the colour is the identity")
Materials are flat (no lights sampled), so one sample per pixel is already clean and a frame takes well under a second.

Spec (times in seconds, metres, Z up, characters face +Y at yaw 0):
  fps, size [w,h], seconds, lens
  set      {"kind":"hall","width":7,"length":60,"height":3.6,"pillars":4.0}
  actors   [{"name","kind":"person"|"box","colour":[r,g,b]|"hero","size":[x,y,z],
             "path":[{"t","p":[x,y],"yaw":deg,"air":m}],        # root path; "ease":"linear"|"hold" per key
             "poses":[{"t","pose":"run"|"ninja"|name|{...},"rate":steps_per_s}]}]   # cycles advance with distance
  camera   [{"t","p":[x,y,z],"look":[x,y,z] | "at":"actor","off":[x,y,z],"lens":mm,"cut":true}]
            p/look may be relative to an actor with "rel":"actor"
"""
import bpy, sys, math, json, os, time
from mathutils import Vector

args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = {sys.argv[i][2:]: sys.argv[i + 1] for i in range(1, len(sys.argv) - 1) if sys.argv[i].startswith("--")}
spec = json.load(open(args[0])); out = args[1]; os.makedirs(out, exist_ok=True)
FPS = spec.get("fps", 24); W, H = spec.get("size", [540, 960]); SECS = spec["seconds"]; NF = int(round(SECS * FPS))
SCALE = float(opt.get("scale", 1.0))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.fps = FPS; sc.frame_start = 1; sc.frame_end = NF
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = int(W * SCALE), int(H * SCALE), 100
F = lambda t: 1 + t * FPS  # seconds -> frame (float)

# ---------- flat materials: colour x a fixed fake light, no sampling noise ----------
LDIR = Vector((0.35, -0.55, 0.76)).normalized()
def flat(name, rgb, checker=None, scale=1.0, lo=0.42):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    outn = nt.nodes.new("ShaderNodeOutputMaterial"); em = nt.nodes.new("ShaderNodeEmission")
    geo = nt.nodes.new("ShaderNodeNewGeometry"); dot = nt.nodes.new("ShaderNodeVectorMath"); dot.operation = "DOT_PRODUCT"; dot.inputs[1].default_value = LDIR
    mr = nt.nodes.new("ShaderNodeMapRange"); mr.inputs["From Min"].default_value = -1; mr.inputs["From Max"].default_value = 1; mr.inputs["To Min"].default_value = lo; mr.inputs["To Max"].default_value = 1.0
    mul = nt.nodes.new("ShaderNodeVectorMath"); mul.operation = "SCALE"
    nt.links.new(geo.outputs["Normal"], dot.inputs[0]); nt.links.new(dot.outputs["Value"], mr.inputs["Value"])
    if checker:
        ck = nt.nodes.new("ShaderNodeTexChecker"); ck.inputs["Color1"].default_value = (*rgb, 1); ck.inputs["Color2"].default_value = (*checker, 1); ck.inputs["Scale"].default_value = scale
        nt.links.new(geo.outputs["Position"], ck.inputs["Vector"]); nt.links.new(ck.outputs["Color"], mul.inputs[0])
    else: mul.inputs[0].default_value = rgb
    nt.links.new(mr.outputs["Result"], mul.inputs["Scale"]); nt.links.new(mul.outputs["Vector"], em.inputs["Color"]); nt.links.new(em.outputs["Emission"], outn.inputs["Surface"])
    m.diffuse_color = (*rgb, 1); return m
MATS = {}
def M(name, rgb, **k):
    if name not in MATS: MATS[name] = flat(name, rgb, **k)
    return MATS[name]
RED, BLACK, GREEN = (0.86, 0.07, 0.05), (0.02, 0.02, 0.02), (0.08, 0.6, 0.14)
def box(name, size, loc, material, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = name; o.scale = size; o.data.materials.append(material)
    if parent is not None: o.parent = parent
    return o
def facing(o):  # hero code: +Y face red, -Y face black, the rest green
    o.data.materials.clear()
    for m in (M("heroGreen", GREEN), M("heroRed", RED), M("heroBlack", BLACK)): o.data.materials.append(m)
    for p in o.data.polygons: p.material_index = 1 if p.normal.y > 0.9 else 2 if p.normal.y < -0.9 else 0
    return o
def empty(name, loc=(0, 0, 0), parent=None):
    e = bpy.data.objects.new(name, None); sc.collection.objects.link(e); e.location = loc; e.empty_display_size = 0.1
    if parent is not None: e.parent = parent
    return e

# ---------- set ----------
st = spec.get("set", {"kind": "hall"}); SW, SL, SH = st.get("width", 7), st.get("length", 60), st.get("height", 3.6); y0 = st.get("y0", -8)
box("floor", (SW + 6, SL, 0.1), (0, y0 + SL / 2, -0.05), M("floor", (0.82, 0.82, 0.82), checker=(0.16, 0.16, 0.17), scale=1.0, lo=0.85))
if st.get("kind", "hall") == "hall":
    box("wallL", (0.2, SL, SH), (-SW / 2, y0 + SL / 2, SH / 2), M("wallL", (0.66, 0.68, 0.72))); box("wallR", (0.2, SL, SH), (SW / 2, y0 + SL / 2, SH / 2), M("wallR", (0.6, 0.58, 0.56)))
    step = st.get("pillars", 4.0); n = int(SL / step)
    for i in range(n + 1):
        y = y0 + i * step
        box(f"pL{i}", (0.35, 0.35, SH), (-SW / 2 + 0.25, y, SH / 2), M("pillar", (0.46, 0.46, 0.5))); box(f"pR{i}", (0.35, 0.35, SH), (SW / 2 - 0.25, y, SH / 2), M("pillar", (0.46, 0.46, 0.5)))
        box(f"win{i}", (0.06, step * 0.55, SH * 0.42), (-SW / 2 + 0.12, y + step / 2, SH * 0.58), M("window", (0.93, 0.95, 1.0), lo=0.95))   # LEFT wall = windows (bright)
        box(f"door{i}", (0.06, step * 0.3, SH * 0.62), (SW / 2 - 0.12, y + step / 2, SH * 0.31), M("door", (0.3, 0.26, 0.24)))               # RIGHT wall = doors (dark)
        box(f"beam{i}", (SW, 0.3, 0.25), (0, y, SH - 0.12), M("beam", (0.5, 0.5, 0.54)))
if st.get("ceiling"): box("ceiling", (SW, SL, 0.1), (0, y0 + SL / 2, SH + 0.05), M("ceiling", (0.8, 0.8, 0.83), lo=0.9))
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs["Color"].default_value = (0.74, 0.77, 0.82, 1)

# ---------- poses (degrees; + swings a limb forward, - back; knees/elbows are relative to the limb above) ----------
POSES = {
    "stand":   dict(lean=0, twist=0, head=0, shL=4, elL=8, shR=4, elR=8, hipL=0, knL=0, hipR=0, knR=0),
    "ready":   dict(lean=-8, twist=-12, head=4, shL=30, elL=95, shR=18, elR=105, hipL=22, knL=-28, hipR=-14, knR=-22),
    "windup":  dict(lean=-14, twist=-48, head=18, shL=62, elL=38, shR=-62, elR=118, hipL=34, knL=-46, hipR=-26, knR=-30),
    "punch":   dict(lean=-24, twist=38, head=-14, shL=-46, elL=112, shR=96, elR=2, hipL=48, knL=-62, hipR=-34, knR=-8),
    "follow":  dict(lean=-18, twist=26, head=-8, shL=-34, elL=96, shR=82, elR=14, hipL=40, knL=-52, hipR=-28, knR=-12),
    "land":    dict(lean=-30, twist=0, head=14, shL=-28, elL=30, shR=-28, elR=30, hipL=58, knL=-98, hipR=20, knR=-104),
}
CYCLES = {  # phase 0..1 per two steps; returns a pose dict
    "run":   lambda ph: (lambda s, c: dict(lean=-16, twist=9 * s, head=6, shL=-44 * s, elL=88, shR=44 * s, elR=88,
                                              hipL=46 * s, knL=-(22 + 78 * max(0, -c)), hipR=-46 * s, knR=-(22 + 78 * max(0, c)), bob=0.05 * abs(c)))(math.sin(2 * math.pi * ph), math.cos(2 * math.pi * ph)),
    "ninja": lambda ph: (lambda s, c: dict(lean=-38, twist=5 * s, head=30, shL=-74, elL=6, shR=-74, elR=6,
                                              hipL=52 * s, knL=-(20 + 86 * max(0, -c)), hipR=-52 * s, knR=-(20 + 86 * max(0, c)), bob=0.04 * abs(c)))(math.sin(2 * math.pi * ph), math.cos(2 * math.pi * ph)),
    "walk":  lambda ph: (lambda s, c: dict(lean=-4, twist=5 * s, head=0, shL=-24 * s, elL=14, shR=24 * s, elR=14,
                                              hipL=26 * s, knL=-(6 + 34 * max(0, -c)), hipR=-26 * s, knR=-(6 + 34 * max(0, c)), bob=0.02 * abs(c)))(math.sin(2 * math.pi * ph), math.cos(2 * math.pi * ph)),
}
JOINTS = ["lean", "twist", "head", "shL", "elL", "shR", "elR", "hipL", "knL", "hipR", "knR"]
TH, SHN, HIPZ = 0.46, 0.50, 0.96   # thigh, shin (+foot), hip height when standing straight

def lerp(a, b, u): return a + (b - a) * u
def smooth(u): return u * u * (3 - 2 * u)
def keyed(keys, t, field, default=0.0):
    ks = [k for k in keys if field in k]
    if not ks: return default
    if t <= ks[0]["t"]: return ks[0][field]
    for a, b in zip(ks, ks[1:]):
        if t <= b["t"]:
            u = (t - a["t"]) / max(1e-6, b["t"] - a["t"]); e = b.get("ease", "smooth")
            u = u if e == "linear" else 0.0 if e == "hold" else u * u if e == "in" else 1 - (1 - u) ** 2 if e == "out" else smooth(u)
            A, B = a[field], b[field]
            return [lerp(x, y, u) for x, y in zip(A, B)] if isinstance(A, list) else lerp(A, B, u)
    return ks[-1][field]

class Person:
    def __init__(s, a):
        s.a = a; nm = a["name"]; hero = a.get("colour", "hero") == "hero"; col = None if hero else M(nm + "Col", tuple(a["colour"])); k = a.get("scale", 1.0)
        mk = (lambda o: facing(o)) if hero else (lambda o: o)
        s.root = empty(nm + "_root"); s.root.scale = (k, k, k); s.hips = empty(nm + "_hips", (0, 0, HIPZ), s.root); s.spine = empty(nm + "_spine", (0, 0, 0), s.hips)
        mat0 = M("heroGreen", GREEN) if hero else col
        mk(box(nm + "_torso", (0.38, 0.21, 0.56), (0, 0, 0.30), mat0, s.spine)); s.neck = empty(nm + "_neck", (0, 0, 0.58), s.spine); mk(box(nm + "_head", (0.21, 0.23, 0.25), (0, 0, 0.15), mat0, s.neck))
        s.j = {"lean": s.spine, "head": s.neck}
        for sd, x in (("L", -0.25), ("R", 0.25)):
            sh = empty(f"{nm}_sh{sd}", (x, 0, 0.52), s.spine); mk(box(f"{nm}_ua{sd}", (0.1, 0.1, 0.29), (0, 0, -0.145), mat0, sh)); el = empty(f"{nm}_el{sd}", (0, 0, -0.29), sh); mk(box(f"{nm}_fa{sd}", (0.09, 0.09, 0.3), (0, 0, -0.15), mat0, el))
            box(f"{nm}_hand{sd}", (0.12, 0.12, 0.12), (0, 0, -0.31), M("fist", (0.95, 0.85, 0.2)) if hero else mat0, el)
            hp = empty(f"{nm}_hip{sd}", (x * 0.44, 0, 0), s.hips); mk(box(f"{nm}_th{sd}", (0.14, 0.14, TH), (0, 0, -TH / 2), mat0, hp)); kn = empty(f"{nm}_kn{sd}", (0, 0, -TH), hp); mk(box(f"{nm}_shin{sd}", (0.12, 0.12, SHN - 0.06), (0, 0, -(SHN - 0.06) / 2), mat0, kn))
            box(f"{nm}_foot{sd}", (0.13, 0.27, 0.07), (0, 0.07, -SHN + 0.035), M("shoe", (0.1, 0.1, 0.1)), kn)
            s.j.update({"sh" + sd: sh, "el" + sd: el, "hip" + sd: hp, "kn" + sd: kn})
        sh_ = box(nm + "_shadow", (0.9, 0.9, 0.01), (0, 0, 0.012), M("shadow", (0.05, 0.05, 0.06), lo=1.0), None); s.shadow = sh_
        s.dist = 0.0; s.last = None
    def pose_at(s, t):
        ks = s.a.get("poses", [{"t": 0, "pose": "stand"}]); cur = ks[0]; nxt = None
        for i, k in enumerate(ks):
            if k["t"] <= t: cur = k; nxt = ks[i + 1] if i + 1 < len(ks) else None
        def val(k):
            p = k["pose"]
            if isinstance(p, dict): return {**POSES["stand"], **p}
            if p in CYCLES: return {**POSES["stand"], **CYCLES[p]((s.dist * k.get("rate", 0.42)) % 1.0)}
            return POSES[p]
        A = val(cur)
        if nxt is None: return A
        blend = nxt.get("blend", 0.18); u = (t - (nxt["t"] - blend)) / blend
        if u <= 0: return A
        B = val(nxt); u = smooth(min(1, u)); return {j: lerp(A.get(j, 0), B.get(j, 0), u) for j in set(A) | set(B)}
    def set_frame(s, f, t):
        p = keyed(s.a["path"], t, "p", [0, 0]); yaw = keyed(s.a["path"], t, "yaw", 0.0); air = keyed(s.a["path"], t, "air", 0.0)
        if s.last is not None: s.dist += math.hypot(p[0] - s.last[0], p[1] - s.last[1])
        s.last = p; P = s.pose_at(t); R = math.radians
        legs = [TH * math.cos(R(P["hip" + d])) + SHN * math.cos(R(P["hip" + d] + P["kn" + d])) for d in "LR"]
        s.root.location = (p[0], p[1], air); s.root.rotation_euler = (0, 0, R(yaw)); s.hips.location = (0, 0, max(legs))
        s.spine.rotation_euler = (R(P["lean"]), 0, R(P["twist"])); s.neck.rotation_euler = (R(P["head"]), 0, R(-P["twist"] * 0.6))
        for d in "LR":
            s.j["sh" + d].rotation_euler = (R(P["sh" + d]), 0, 0); s.j["el" + d].rotation_euler = (R(P["el" + d]), 0, 0); s.j["hip" + d].rotation_euler = (R(P["hip" + d]), 0, 0); s.j["kn" + d].rotation_euler = (R(P["kn" + d]), 0, 0)
        s.shadow.location = (p[0], p[1], 0.012); k = 1 / (1 + air * 0.8); s.shadow.scale = (0.9 * k, 0.9 * k, 0.01)
        for o in [s.root, s.hips, s.spine, s.neck, s.shadow] + [s.j[n] for n in s.j]:
            o.keyframe_insert("location", frame=f); o.keyframe_insert("rotation_euler", frame=f)
        s.shadow.keyframe_insert("scale", frame=f)
    def world(s, off): return s.root.matrix_world @ Vector(off)

class Box:
    def __init__(s, a):
        s.a = a; sz = a.get("size", [1, 1, 1.6]); s.root = empty(a["name"] + "_root"); s.sz = sz
        s.o = box(a["name"], tuple(sz), (0, 0, sz[2] / 2), M(a["name"] + "Col", tuple(a.get("colour", (0.45, 0.2, 0.7)))), s.root)
        if a.get("face"):  # a bright face panel on the -Y side so its front reads
            box(a["name"] + "_face", (sz[0] * 0.7, 0.04, sz[2] * 0.3), (0, -sz[1] / 2 - 0.02, sz[2] * 0.72), M(a["name"] + "Face", tuple(a["face"]), lo=0.9), s.root)
    def set_frame(s, f, t):
        p = keyed(s.a["path"], t, "p", [0, 0]); s.root.location = (p[0], p[1], keyed(s.a["path"], t, "air", 0.0))
        s.root.rotation_euler = (math.radians(keyed(s.a["path"], t, "pitch", 0.0)), 0, math.radians(keyed(s.a["path"], t, "yaw", 0.0)))
        s.root.keyframe_insert("location", frame=f); s.root.keyframe_insert("rotation_euler", frame=f)
    def world(s, off): return s.root.matrix_world @ Vector(off)

ACT = {a["name"]: (Person(a) if a.get("kind", "person") == "person" else Box(a)) for a in spec["actors"]}

# ---------- camera: baked per frame from the keys (so cuts are exact and nothing overshoots) ----------
cd = bpy.data.cameras.new("cam"); cd.lens = spec.get("lens", 28); cd.sensor_fit = "AUTO"; cd.clip_start = 0.05
cam = bpy.data.objects.new("cam", cd); sc.collection.objects.link(cam); sc.camera = cam
CK = spec["camera"]
def cam_at(t):
    seg0 = 0
    for i, k in enumerate(CK):
        if k.get("cut") and k["t"] <= t + 1e-6: seg0 = i
    nxt = next((i for i, k in enumerate(CK) if i > seg0 and k.get("cut")), len(CK)); ks = CK[seg0:nxt]   # keys of the current take only
    def res(k, field, default):
        v = Vector(k.get(field, default)); r = k.get("rel")
        if field == "look" and "at" in k: return ACT[k["at"]].world(k.get("off", [0, 0, 1.2]))
        return ACT[r].world(v) if r else v
    if t <= ks[0]["t"]: a = b = ks[0]; u = 0
    else:
        a = b = ks[-1]; u = 0
        for x, y in zip(ks, ks[1:]):
            if t <= y["t"]: a, b = x, y; u = (t - x["t"]) / max(1e-6, y["t"] - x["t"]); break
    e = b.get("ease", "smooth"); u = u if e == "linear" else u * u if e == "in" else 1 - (1 - u) ** 2 if e == "out" else smooth(u)
    P = res(a, "p", [0, -5, 1.5]).lerp(res(b, "p", [0, -5, 1.5]), u); L = res(a, "look", [0, 0, 1.2]).lerp(res(b, "look", [0, 0, 1.2]), u)
    return P, L, lerp(a.get("lens", cd.lens), b.get("lens", cd.lens), u), lerp(a.get("roll", 0), b.get("roll", 0), u)

for f in range(1, NF + 1):
    t = (f - 1) / FPS; sc.frame_set(f)
    for a in ACT.values(): a.set_frame(f, t)
    bpy.context.view_layer.update()
    P, L, lens, roll = cam_at(t); d = (L - P); q = d.to_track_quat("-Z", "Y"); cam.location = P; cam.rotation_euler = q.to_euler()
    if roll: cam.rotation_euler.rotate_axis("Z", math.radians(roll))
    cd.lens = lens; cam.keyframe_insert("location", frame=f); cam.keyframe_insert("rotation_euler", frame=f); cd.keyframe_insert("lens", frame=f)

# ---------- render ----------
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = int(opt.get("samples", 6)); sc.cycles.use_denoising = False; sc.cycles.max_bounces = 0
sc.cycles.use_adaptive_sampling = False; sc.render.film_transparent = False; sc.view_settings.view_transform = "Standard"
sc.render.image_settings.file_format = "PNG"
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, "blockout.blend"))
t0 = time.time()
if "still" in opt:
    for tt in opt["still"].split(","):
        f = int(round(F(float(tt)))); sc.frame_set(f); sc.render.filepath = os.path.join(out, f"still_{float(tt):05.2f}.png"); bpy.ops.render.render(write_still=True)
else:
    a, b = (int(x) for x in opt["frames"].split("-")) if "frames" in opt else (1, NF); sc.frame_start, sc.frame_end = a, b
    sc.render.filepath = os.path.join(out, "f_"); bpy.ops.render.render(animation=True)
print(f"BLOCKOUT {NF} frames, rendered in {time.time() - t0:.1f}s -> {out}", flush=True)
