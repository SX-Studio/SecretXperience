"""Ink-test mix: narration + synthesized pencil/paper foley (from the page's own draw events) + a soft synthesized
lo-fi keys bed that drops out for the poster card. Writes assets/mix_raw.wav (loudnorm afterwards)."""
import json, os, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
ROOT = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.getcwd(); SR = 48000; rng = np.random.default_rng(8)
EV = json.load(open(os.path.join(ROOT, "tools/events.json"))); D = EV["D"]; N = int(D * SR) + SR
src = open(os.path.join(ROOT, "assets/t.js")).read(); DT = json.loads(src.split("window.DT = ")[1].split("; window.DUR")[0])
db = lambda x: 10 ** (x / 20); LOOP = bool(EV.get("loop"))
bp = lambda x, lo, hi: sosfilt(butter(2, [lo, hi], "band", fs=SR, output="sos"), x)
lp = lambda x, f: sosfilt(butter(2, f, "low", fs=SR, output="sos"), x)
def put(buf, x, at, g=0.0, pan=0.0):
    i = int(at * SR); j = min(len(buf), i + len(x))
    if j <= i or i < 0: return
    x = x[: j - i] * db(g); buf[i:j, 0] += x * np.sqrt(1 - pan) / 1.414 * 1.414; buf[i:j, 1] += x * np.sqrt(1 + pan) / 1.414 * 1.414
def env(n, a=0.01, r=0.05):
    e = np.ones(n); na, nr = int(a * SR), int(r * SR); e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
def scribble(dur, loud=1.0):
    n = max(int(dur * SR), 2000); x = bp(rng.standard_normal(n), 1800, 7000)
    t = np.arange(n) / SR; am = 0.55 + 0.45 * np.sin(2 * np.pi * (9 + 5 * rng.random()) * t + rng.random() * 6) ** 2
    am *= 0.7 + 0.3 * np.abs(np.sin(2 * np.pi * 3.1 * t)); return x * am * env(n, 0.015, 0.04) * 0.25 * loud
def pop():
    n = int(0.09 * SR); t = np.arange(n) / SR; f = 520 + 600 * t / t[-1]; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 40) * 0.5
def swish():
    n = int(0.22 * SR); x = bp(rng.standard_normal(n), 2500, 9000); return x * np.hanning(n) * 0.35
def slap():
    n = int(0.12 * SR); x = lp(rng.standard_normal(n), 3000); t = np.arange(n) / SR; return x * np.exp(-t * 45) * 0.9
def whoosh():
    n = int(0.75 * SR); x = rng.standard_normal(n); out = np.zeros(n)
    for k in range(6): seg = slice(k * n // 6, (k + 1) * n // 6); out[seg] = bp(x, 300 + 500 * k, 1200 + 900 * k)[seg]
    return out * np.hanning(n) * 0.5
def slam(big=False):
    n = int((1.4 if big else 0.5) * SR); t = np.arange(n) / SR; f = 70 * np.exp(-t * 6) + 42
    thump = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * (3.5 if big else 9)); clap = lp(rng.standard_normal(n), 5000) * np.exp(-t * 30) * 0.5
    return (thump * 1.1 + clap) * (1.0 if big else 0.7)
# ---- action foley (all synthesised): matched to anime action beats
def _t(d): n = int(d * SR); return n, np.arange(n) / SR
def sfx_dash(d=0.45):  # ninja run / dash: a fast air whoosh that sweeps up
    n, t = _t(d); x = rng.standard_normal(n); out = np.zeros(n)
    for k in range(8): sg = slice(k * n // 8, (k + 1) * n // 8); out[sg] = bp(x, 500 + 600 * k, 1500 + 1200 * k)[sg]
    return out * np.sin(np.pi * t / d) ** 1.5 * 0.8
def sfx_zip(d=0.32):  # ODM wire firing: a metallic zip and a clack when the anchor bites
    n, t = _t(d); f = 1400 + 3200 * (t / d) ** 0.6; tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.25 + np.sin(2 * np.pi * np.cumsum(f * 1.51) / SR) * 0.12
    hiss = bp(rng.standard_normal(n), 3000, 11000) * 0.5; e = np.minimum(1, t / 0.01) * np.exp(-t * 5)
    cl = np.zeros(n); i = int(0.85 * n); m = n - i; cl[i:] = lp(rng.standard_normal(m), 4000) * np.exp(-np.arange(m) / SR * 60) * 1.2
    return (tone + hiss) * e + cl
def sfx_shing(d=0.9):  # blade drawn / blade ring
    n, t = _t(d); parts = [(2950, 1.0, 5), (4410, 0.6, 7), (6120, 0.45, 9), (7930, 0.3, 11), (3380, 0.4, 6)]
    x = sum(a * np.sin(2 * np.pi * f * t * (1 + 0.002 * np.sin(2 * np.pi * 6 * t))) * np.exp(-t * dc) for f, a, dc in parts)
    sc = bp(rng.standard_normal(n), 4000, 12000) * np.exp(-t * 40) * 1.2; return (x * 0.25 + sc * 0.5) * np.minimum(1, t / 0.004)
def sfx_slash(d=0.3):  # blade swing: a sharp air cut
    n, t = _t(d); x = bp(rng.standard_normal(n), 2500, 12000); return x * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 3 * 1.1
def sfx_hit(d=0.45):  # heavy impact (impact frames): low thump + crack
    n, t = _t(d); f = 95 * np.exp(-t * 9) + 45; th = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) * 1.3
    cr = lp(rng.standard_normal(n), 6000) * np.exp(-t * 55) * 0.9; return th + cr
def sfx_stretch(d=0.42):  # rubber stretch (Luffy): a bending, wobbling rubbery tone
    n, t = _t(d); f = 180 + 420 * (t / d) ** 1.2 + 25 * np.sin(2 * np.pi * 19 * t); x = np.sin(2 * np.pi * np.cumsum(f) / SR); x = np.tanh(2.2 * x) * 0.5 + 0.2 * np.sin(2 * np.pi * np.cumsum(f * 2) / SR)
    return x * np.sin(np.pi * t / d) ** 0.6 * 0.7
def sfx_snap(d=0.22):  # rubber snapping back
    n, t = _t(d); f = 900 * np.exp(-t * 18) + 110; x = np.tanh(3 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-t * 14) * 0.6; return x + slap()[:n] * 0.6 if n <= len(slap()) else x
def sfx_powerup(d=1.6):  # transformation charge: rising rumble + whine, getting louder
    n, t = _t(d); u = t / d; sub = np.sin(2 * np.pi * np.cumsum(38 + 30 * u) / SR) * 0.9; x0 = rng.standard_normal(n); rum = np.zeros(n)
    for k in range(10): sg = slice(k * n // 10, (k + 1) * n // 10); rum[sg] = lp(x0, 220 + 90 * k)[sg]
    rum *= 1.4
    wh = np.sin(2 * np.pi * np.cumsum(220 + 900 * u ** 1.5) / SR) * 0.18 * (1 + 0.5 * np.sin(2 * np.pi * 14 * t)); cr = bp(rng.standard_normal(n), 2500, 9000) * (np.sin(2 * np.pi * 9 * t) > 0.6) * 0.25 * u
    return (sub + rum + wh + cr) * (0.15 + 0.85 * u ** 1.6)
def sfx_burst(d=1.4):  # aura burst / explosion: roar that decays
    n, t = _t(d); x = lp(rng.standard_normal(n), 2600) * np.exp(-t * 2.6) * 1.2; th = np.sin(2 * np.pi * np.cumsum(60 * np.exp(-t * 3) + 32) / SR) * np.exp(-t * 3) * 1.4
    return (x + th) * np.minimum(1, t / 0.008)
def sfx_aura(d=2.0):  # steady aura hum with crackle
    n, t = _t(d); x = np.sin(2 * np.pi * 110 * t) * 0.3 + np.sin(2 * np.pi * 220.7 * t) * 0.12 + lp(rng.standard_normal(n), 400) * 0.6
    cr = bp(rng.standard_normal(n), 3000, 9000) * (rng.random(n) > 0.985) * 3.0; return (x + lp(cr, 9000) * 0.4) * env(n, 0.15, 0.3)
def sfx_crack(d=0.5):  # ground cracking under power
    n, t = _t(d); out = np.zeros(n)
    for k in range(9): i = int(rng.uniform(0, 0.7) * n); m = min(n - i, int(0.05 * SR)); out[i:i + m] += lp(rng.standard_normal(m), 5000) * np.exp(-np.arange(m) / SR * 80)
    return out * 1.2
def sfx_land(d=0.4):  # landing: thud + dust
    n, t = _t(d); th = np.sin(2 * np.pi * np.cumsum(80 * np.exp(-t * 12) + 40) / SR) * np.exp(-t * 14); du = bp(rng.standard_normal(n), 600, 4000) * np.exp(-t * 9) * 0.6; return th + du
def sfx_blip(d=0.18):  # soft hospital-monitor blip (never a flatline)
    n, t = _t(d); return np.sin(2 * np.pi * 980 * t) * np.exp(-t * 28) * 0.5 * np.minimum(1, t / 0.003)
def sfx_glass(d=0.9):  # window smash: crack + many tinkling shards
    n, t = _t(d); cr = lp(rng.standard_normal(n), 7000) * np.exp(-t * 30) * 1.3; sh = np.zeros(n)
    for k in range(26): i = int(min(0.75, rng.exponential(0.12)) * n); f = rng.uniform(3000, 9000); m = min(n - i, int(0.12 * SR)); tt = np.arange(m) / SR; sh[i:i + m] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 40) * rng.uniform(0.1, 0.35)
    return cr + sh
def sfx_splash(d=0.6):  # liquid shadow pooling / rising
    n, t = _t(d); x = rng.standard_normal(n); out = np.zeros(n)
    for k in range(6): sg = slice(k * n // 6, (k + 1) * n // 6); out[sg] = bp(x, 200 + 150 * k, 900 + 300 * k)[sg]
    return out * np.sin(np.pi * t / d) * 0.9 + np.sin(2 * np.pi * np.cumsum(90 - 40 * t / d) / SR) * np.exp(-t * 4) * 0.4
def sfx_growl(d=0.9):  # low wolf growl
    n, t = _t(d); am = 0.6 + 0.4 * np.sin(2 * np.pi * 23 * t) ** 2; x = lp(rng.standard_normal(n), 500) * am * 1.6 + np.sin(2 * np.pi * np.cumsum(75 + 10 * np.sin(2 * np.pi * 3 * t)) / SR) * 0.3 * am
    return x * env(n, 0.08, 0.25)
def sfx_chime(d=1.2):  # bright chime on a payoff word
    n, t = _t(d); return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * dc) for f, a, dc in [(1568, 0.5, 3), (2349, 0.3, 4), (3136, 0.2, 5)]) * np.minimum(1, t / 0.004)
def sfx_clang(d=0.8):  # hammer hitting a concrete floor
    n, t = _t(d); x = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * dc) for f, a, dc in [(820, 0.5, 9), (1330, 0.4, 11), (2110, 0.3, 14), (3470, 0.2, 18)]); return x + lp(rng.standard_normal(n), 5000) * np.exp(-t * 60) * 0.8
def sfx_tink(d=0.35):  # nail tapped into the straw doll
    n, t = _t(d); return (np.sin(2 * np.pi * 4200 * t) * 0.5 + np.sin(2 * np.pi * 6300 * t) * 0.25) * np.exp(-t * 25)
def sfx_heart(d=0.6):  # one deep heartbeat (lub-dub)
    n, t = _t(d); b = lambda t0, a: np.sin(2 * np.pi * np.cumsum(np.where(t >= t0, 55 * np.exp(-(t - t0) * 8) + 35, 0)) / SR) * np.where(t >= t0, np.exp(-(t - t0) * 14), 0) * a
    return b(0, 1.4) + b(0.18, 1.0)
def sfx_creak(d=0.8):  # old building creak
    n, t = _t(d); f = 140 + 60 * np.sin(2 * np.pi * 0.9 * t); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.15; return bp(x, 300, 2500) * env(n, 0.1, 0.3)
def sfx_thud(d=0.4):  # soft but heavy plush thud
    n, t = _t(d); return np.sin(2 * np.pi * np.cumsum(70 * np.exp(-t * 10) + 40) / SR) * np.exp(-t * 12) * 1.1 + lp(rng.standard_normal(n), 900) * np.exp(-t * 25) * 0.5
def sfx_tsuzumi(d=0.5):  # small hand drum "pon": the pitch scoops up as the cords are squeezed
    n, t = _t(d); f = 300 + 130 * (1 - np.exp(-t * 26)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11) + 0.35 * np.sin(2 * np.pi * np.cumsum(f * 1.59) / SR) * np.exp(-t * 18)
    ck = bp(rng.standard_normal(n), 1500, 6000) * np.exp(-t * 90) * 0.7; return (x * 1.1 + ck) * np.minimum(1, t / 0.002)
def sfx_water(d=0.9):  # water rushing along a blade: a swelling wash with a bubbling edge, then spray
    n, t = _t(d); u = t / d; x = rng.standard_normal(n); wash = bp(x, 250, 2200) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t + 1.0) ** 2); spray = bp(x, 3500, 11000) * u ** 2 * 0.6
    bub = np.sin(2 * np.pi * np.cumsum(180 + 240 * np.abs(np.sin(2 * np.pi * 5.5 * t))) / SR) * 0.22; return (wash * 0.9 + spray + bub) * np.sin(np.pi * np.clip(u, 0, 1)) ** 1.3
def sfx_flame(d=1.0):  # fire arc: a low roar that flutters, with crackle
    n, t = _t(d); u = t / d; x = rng.standard_normal(n); roar = lp(x, 700) * (0.55 + 0.45 * np.sin(2 * np.pi * 27 * t) ** 2) * 1.8; hiss = bp(x, 1800, 7000) * 0.35
    cr = bp(rng.standard_normal(n), 2500, 9000) * (rng.random(n) > 0.992) * 4.0; return (roar + hiss + lp(cr, 9000) * 0.5) * np.minimum(1, t / 0.03) * np.exp(-u * 1.6)
def sfx_twang(d=0.5):  # a taut thread pulled tight
    n, t = _t(d); f = 1250 * (1 + 0.04 * np.exp(-t * 30)); x = sum(a * np.sin(2 * np.pi * np.cumsum(f * m) / SR) * np.exp(-t * dc) for m, a, dc in [(1, 0.6, 9), (2.01, 0.3, 13), (3.03, 0.2, 18), (4.2, 0.1, 24)]); return x * np.minimum(1, t / 0.002)
def sfx_paper(d=0.5):  # loose pages fluttering
    n, t = _t(d); out = np.zeros(n)
    for k in range(7): i = int(rng.uniform(0, 0.8) * n); m = min(n - i, int(rng.uniform(0.03, 0.08) * SR)); out[i:i + m] += bp(rng.standard_normal(m), 2500, 9500) * np.hanning(m) * rng.uniform(0.4, 1.0)
    return out * 0.9
def sfx_drop(d=1.2):  # one water drop in a still room
    n, t = _t(d); f = 620 + 900 * np.exp(-t * 60); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 16) * 0.8; tail = np.zeros(n)
    for dl, g2 in [(0.11, 0.35), (0.23, 0.18), (0.37, 0.09)]: i = int(dl * SR); tail[i:] += x[: n - i] * g2
    return x + tail
def sfx_rumble(d=1.2):  # stone grinding before it splits
    n, t = _t(d); x = lp(rng.standard_normal(n), 220) * 2.4 * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * t) ** 2); return x * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.7
SFX = {"tsuzumi": (sfx_tsuzumi, -9), "water": (sfx_water, -13), "flame": (sfx_flame, -12), "twang": (sfx_twang, -16), "paper": (sfx_paper, -18), "drop": (sfx_drop, -16), "rumble": (sfx_rumble, -12),
       "blip": (sfx_blip, -22), "glass": (sfx_glass, -12), "splash": (sfx_splash, -14), "growl": (sfx_growl, -16), "chime": (sfx_chime, -20), "clang": (sfx_clang, -14), "tink": (sfx_tink, -18), "heart": (sfx_heart, -10), "creak": (sfx_creak, -20), "thud": (sfx_thud, -12),
       "dash": (sfx_dash, -14), "zip": (sfx_zip, -13), "shing": (sfx_shing, -16), "slash": (sfx_slash, -12), "hit": (sfx_hit, -8), "stretch": (sfx_stretch, -12), "snap": (sfx_snap, -12),
       "powerup": (sfx_powerup, -9), "burst": (sfx_burst, -7), "aura": (sfx_aura, -14), "crack": (sfx_crack, -12), "land": (sfx_land, -10)}
FOL = np.zeros((N, 2)); ACT = np.zeros((N, 2))  # ACT = action effects, kept on their own track so they duck under the voice
for e in EV["events"]:
    ty = e["type"]; at = e["at"]; pan = float(rng.uniform(-0.25, 0.25))
    if ty == "draw": put(FOL, scribble(e.get("dur", 0.4), e.get("loud", 1.0)), at, -20, pan)
    elif ty == "pop": put(ACT, pop(), at, -22, pan)
    elif ty == "swish": put(ACT, swish(), at, -20, pan)
    elif ty == "slap": put(ACT, slap(), at, -16, 0.2)
    elif ty == "whoosh": put(ACT, whoosh(), at, -22)
    elif ty == "slam": put(ACT, slam(), at, -10)
    elif ty == "bigslam": put(ACT, slam(True), at, -7)
    elif ty in SFX:
        fn, gdb = SFX[ty]; x = fn(e["dur"]) if e.get("dur") else fn(); put(ACT, x, at, gdb - 3 + e.get("gain", 0), e.get("pan", pan * 0.5))
    elif ty == "riser":
        n = int(0.7 * SR); t = np.arange(n) / SR; x = rng.standard_normal(n); out_ = np.zeros(n)
        for k in range(7): seg = slice(k * n // 7, (k + 1) * n // 7); out_[seg] = bp(x, 400 + 700 * k, 1400 + 1100 * k)[seg]
        put(ACT, out_ * (t / t[-1]) ** 2 * 0.5, max(0, at - 0.7), -20)
# paper bed: soft room tone with faint paper rustle
room = lp(rng.standard_normal(N), 900) * 0.02; put(FOL, room, 0, -18)
# ---- music: soft lo-fi keys, Am F C G at 76 BPM ----
bpm = 76; beat = 60 / bpm
if LOOP: beat = D / (4 * 4 * max(1, round(D / (4 * 4 * 0.625))))  # whole 4-bar cycles at about 96 BPM so the bed restarts on the beat
MUS = np.zeros((N, 2))
def key(f, dur, vel=0.35):
    n = int(dur * SR); t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 3) + 0.12 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t * 5)
    trem = 1 + 0.08 * np.sin(2 * np.pi * 4.5 * t); return tone * trem * np.exp(-t * 1.6) * env(n, 0.006, 0.3) * vel
nt = lambda m: 440 * 2 ** ((m - 69) / 12)
prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]; bass = [45, 41, 36, 43]
t0 = 0.0; bar = 4 * beat; k = 0
while t0 < D - 1e-6:
    ch = prog[k % 4]
    for b in range(4):
        for i, m in enumerate(ch): put(MUS, key(nt(m + (12 if b % 2 else 0) * (i == 2)), beat * 1.8, 0.16 if b else 0.22), t0 + b * beat + i * 0.012, 0, (i - 1) * 0.3)
    put(MUS, key(nt(bass[k % 4]), bar * 0.95, 0.35), t0, 0)
    t0 += bar; k += 1
crackle = np.zeros(N); idx = rng.integers(0, N, int(D * 30)); crackle[idx] = rng.uniform(-1, 1, len(idx)); crackle = bp(crackle, 1500, 8000) * 0.6
MUS[:, 0] += crackle * 0.3; MUS[:, 1] += crackle * 0.3
# arrangement: in under the open, OUT for the poster card (silence + slams), back for the brain, a final chord on the title
g = np.ones(N); t_ = np.arange(N) / SR
if not LOOP: g *= np.clip(t_ / 1.0, 0, 1)
P = EV.get("posterOn") or []; P = [P] if P and not isinstance(P[0], list) else P
for p0, p1 in ([] if LOOP else P):
    g[(t_ >= p0 - 0.25) & (t_ < p1 + 0.3)] = 0; ramp = (t_ >= p1 + 0.3) & (t_ < p1 + 1.3); g[ramp] = np.minimum(g[ramp], t_[ramp] - p1 - 0.3)
if not LOOP: g[t_ > D - 1.5] *= np.clip((D - t_[t_ > D - 1.5]) / 1.5, 0, 1)
MUS *= (g * db(EV.get("musicDb", -21)))[:, None]
if EV.get("noMusic"): MUS *= 0
if EV.get("titleOn"):
    ti = EV["titleOn"][0]
    for i, m in enumerate([45, 57, 60, 64, 69]): put(MUS, key(nt(m), 3.2, 0.45), ti + 0.7 + i * 0.03, -16, (i - 2) * 0.2)
# ---- narration ----
VO = np.zeros((N, 2))
for lid, (st, d) in DT.items():
    a, sr = sf.read(os.path.join(ROOT, "assets/vo", lid + ".wav")); a = a.mean(1) if a.ndim > 1 else a
    if sr != SR: a = resample_poly(a, SR, sr)
    if LOOP and st < 0.06: nz = np.where(np.abs(a) > 0.012)[0]; a = a[max(0, (nz[0] if len(nz) else 0) - 96):]; st = 0.0  # first word on frame one
    put(VO, a, st, -1)
for e in EV["events"]:  # character voice lines (tools/voice.sh) sit with the narration so the music ducks under them
    if e["type"] == "voice":
        a, sr = sf.read(os.path.join(ROOT, e["file"])); a = a.mean(1) if a.ndim > 1 else a
        if sr != SR: a = resample_poly(a, SR, sr)
        put(VO, a, e["at"], e.get("gain", -1), e.get("pan", 0.0))
v = np.abs(VO).mean(1); e = np.convolve(v, np.ones(int(0.12 * SR)) / int(0.12 * SR), "same"); ev_ = e[e > 1e-4]; e = e / (np.percentile(ev_, 90) + 1e-9) if len(ev_) else e * 0
duck = np.convolve(np.clip(e * 3, 0, 1), np.ones(int(0.3 * SR)) / int(0.3 * SR), "same"); MUS *= db(-7 * duck)[:, None]
# the script always wins: effects dip under the voice (action -12 dB, pencil foley -8 dB), then a soft limiter keeps effect peaks below the voice
ACT *= db(-12 * duck)[:, None]; FOL *= db(-8 * duck)[:, None]
vpk = np.percentile(np.abs(VO[np.abs(VO).mean(1) > 1e-3]), 99) if (np.abs(VO).mean(1) > 1e-3).any() else 0.5
lim = 0.8 * vpk; ACT = np.tanh(ACT / lim) * lim
sp = duck > 0.5
try:
    WDS = json.loads(src.split("window.WORDS = ")[1].rstrip().rstrip(";"))
    words = [(DT[i][0] + w["start"], DT[i][0] + w["end"], w["text"]) for i in WDS for w in WDS[i]]
    for e in EV["events"]:
        if e["type"] in ("hit", "burst", "slam", "bigslam", "powerup", "crack", "land", "shing", "glass", "clang", "heart", "thud", "tsuzumi"):
            on = [w for w in words if w[0] - 0.05 < e["at"] < w[1]]
            if on and e["at"] > 0.1: print("warning: %s at %.2f lands on the word '%s' (move it to a gap)" % (e["type"], e["at"], on[0][2]))
except Exception as ex: print("word check skipped:", ex)
if sp.any():
    rv = np.sqrt((VO[sp] ** 2).mean()); rf = np.sqrt(((ACT + FOL)[sp] ** 2).mean()) + 1e-9; rm = np.sqrt((MUS[sp] ** 2).mean()) + 1e-9
    print("balance: voice over effects %.1f dB, over music %.1f dB (targets: 12+ and 15+)" % (20 * np.log10(rv / rf), 20 * np.log10(rv / rm)))
full = VO + FOL + ACT + MUS; nD = int(D * SR)
if LOOP: tail = full[nD:]; full[: len(tail)] += tail  # ring-out of the last notes carries over the loop point
out = full[:nD]
sf.write(os.path.join(ROOT, "assets/mix_raw.wav"), out.astype(np.float32), SR, subtype="FLOAT"); print("ok peak", round(float(np.abs(out).max()), 3), "len", round(len(out) / SR, 2))
