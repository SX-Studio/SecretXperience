#!/usr/bin/env python3
"""Transcript of a public YouTube video through the Gemini API (Gemini reads the link itself).
Usage: yt_transcript.py VIDEO_ID OUTDIR [--chunk 300]"""
import argparse, json, os, re, sys, time, urllib.request
ap = argparse.ArgumentParser(); ap.add_argument("vid"); ap.add_argument("out"); ap.add_argument("--chunk", type=int, default=300); ap.add_argument("--dur", type=float)
A = ap.parse_args(); os.makedirs(A.out, exist_ok=True)
MODELS = ["gemini-3-flash-preview", "gemini-3.5-flash", "gemini-3.6-flash"]
def ask(parts, tries=6):
    body = {"contents": [{"parts": parts}], "generationConfig": {"thinkingConfig": {"thinkingLevel": "low"}, "mediaResolution": "MEDIA_RESOLUTION_LOW"}}
    for k in range(tries):
        mdl = MODELS[k % len(MODELS)]
        try:
            req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{mdl}:generateContent", json.dumps(body).encode(), {"Content-Type": "application/json"})
            j = json.load(urllib.request.urlopen(req, timeout=900)); t = "".join(p.get("text", "") for p in j["candidates"][0]["content"]["parts"] if not p.get("thought"))
            u = j.get("usageMetadata", {}); print("usage", mdl, u.get("promptTokenCount"), u.get("candidatesTokenCount"), file=sys.stderr)
            if len(t) > 3: return t
        except Exception as e: print("retry", mdl, str(e)[:160], file=sys.stderr); time.sleep(15 + 10 * k)
    return ""
yt = {"file_data": {"file_uri": f"https://www.youtube.com/watch?v={A.vid}"}}
dur = A.dur
if not dur:
    t = ask([dict(yt, video_metadata={"fps": 0.1}), {"text": "Reply with ONLY the total duration of this video in seconds as a number."}])
    dur = float(re.findall(r"[\d.]+", t)[0]) if re.findall(r"[\d.]+", t) else 600
print("duration", dur)
P = """This is the segment {a}-{b} s of a longer video. Write a VERBATIM transcript of everything spoken in this segment: every sentence, nothing summarised, nothing skipped. One line per sentence or two, each starting with the ABSOLUTE timestamp of the full video as [mm:ss]. Mark the speaker when it changes (Narrator / Guest / clip of another person). After the transcript add a short section "ON SCREEN" listing any important text, numbers, charts or titles shown on screen with their timestamps."""
a = 0; segs = []
while a < dur:
    b = min(dur, a + A.chunk); out = os.path.join(A.out, f"t_{int(a):05d}.md")
    if not (os.path.exists(out) and os.path.getsize(out) > 300):
        t = ask([dict(yt, video_metadata={"start_offset": f"{int(a)}s", "end_offset": f"{int(b)}s", "fps": 0.2}), {"text": P.format(a=int(a), b=int(b))}])
        open(out, "w").write(f"## Segment {int(a)}-{int(b)} s\n\n{t}\n"); print("segment", int(a), len(t), "chars", flush=True); time.sleep(5)
    segs.append(out); a = b
open(os.path.join(A.out, "transcript.md"), "w").write("\n\n".join(open(s).read() for s in segs)); print("OK")
