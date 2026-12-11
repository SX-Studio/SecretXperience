#!/usr/bin/env python3
"""Social Ripple <-> YouTube, through Google's official APIs. Standard library only.

  plan [queue.json ...]     check queue files and print what would be uploaded (no network)
  upload [queue.json ...]   upload each new item as PRIVATE with its scheduled publish time
  comments                  post the saved question on videos that have gone public
  stats                     write stats/latest.json and stats/latest.md
  whoami                    print the channel the saved sign-in belongs to

With no file given, plan and upload read every queue/*.json.
The sign-in comes from the environment only: YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN.
Nothing here deletes or edits a video that is already on the channel.
"""
import datetime as dt
import json
import os
import pathlib
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent  # research/meta-muse/social-ripple
LEDGER = HERE / "published.json"
API = os.environ.get("YT_API_BASE", "https://www.googleapis.com/youtube/v3")
UPLOAD = os.environ.get("YT_UPLOAD_BASE", "https://www.googleapis.com/upload/youtube/v3")
ANALYTICS = os.environ.get("YT_ANALYTICS_BASE", "https://youtubeanalytics.googleapis.com/v2")
TOKEN_URL = os.environ.get("YT_TOKEN_URL", "https://oauth2.googleapis.com/token")
MIN_LEAD_MIN = 20        # an item must be scheduled at least this far ahead
COMMENT_WINDOW_H = 48    # stop trying to post a question this long after the publish time
RETRY = (500, 502, 503, 504)
UTC = dt.timezone.utc
_tok = {}


class ApiError(Exception):
    def __init__(self, code, text):
        super().__init__(f"{code}: {text}")
        self.code, self.text = code, text


def die(msg):
    print("ERROR:", msg)
    sys.exit(1)


def now():
    return dt.datetime.now(UTC)


def parse_time(s):
    t = dt.datetime.fromisoformat(s.replace("Z", "+00:00"))
    if t.tzinfo is None:
        raise ValueError(f"'{s}' has no time zone; write it like 2026-12-12T13:00:00+01:00")
    return t.astimezone(UTC)


def iso(t):
    return t.astimezone(UTC).strftime("%Y-%m-%dT%H:%M:%SZ")


# ---------- sign-in and HTTP ----------
def token():
    if _tok.get("exp", 0) > time.time() + 60:
        return _tok["v"]
    need = ["YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN"]
    miss = [k for k in need if not os.environ.get(k)]
    if miss:
        die("missing sign-in values: " + ", ".join(miss) + " (see youtube/README.md)")
    body = urllib.parse.urlencode({
        "client_id": os.environ["YT_CLIENT_ID"], "client_secret": os.environ["YT_CLIENT_SECRET"],
        "refresh_token": os.environ["YT_REFRESH_TOKEN"], "grant_type": "refresh_token"}).encode()
    try:
        with urllib.request.urlopen(urllib.request.Request(TOKEN_URL, data=body), timeout=60) as r:
            j = json.load(r)
    except urllib.error.HTTPError as e:
        die(f"Google refused the saved sign-in ({e.code}: {e.read().decode('utf-8', 'replace')[:300]}). "
            "The refresh token may have expired or been revoked: make a new one (youtube/README.md, step 4).")
    _tok.update(v=j["access_token"], exp=time.time() + int(j.get("expires_in", 3600)))
    return _tok["v"]


def call(method, url, params=None, body=None, raw=None, headers=None, want_headers=False, retry=True):
    if params:
        url += ("&" if "?" in url else "?") + urllib.parse.urlencode(params)
    h = {"Authorization": "Bearer " + token()}
    data = None
    if body is not None:
        data = json.dumps(body).encode("utf-8")
        h["Content-Type"] = "application/json; charset=UTF-8"
    if raw is not None:
        data = raw
    h.update(headers or {})
    tries = 4 if retry else 1
    for i in range(tries):
        req = urllib.request.Request(url, data=data, method=method, headers=h)
        try:
            with urllib.request.urlopen(req, timeout=600) as r:
                txt = r.read()
                out = json.loads(txt) if txt.strip() else {}
                return (out, r.headers) if want_headers else out
        except urllib.error.HTTPError as e:
            if e.code in RETRY and i < tries - 1:
                time.sleep(3 * 2 ** i)
                continue
            raise ApiError(e.code, e.read().decode("utf-8", "replace")[:600])
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            if i < tries - 1:
                time.sleep(3 * 2 ** i)
                continue
            raise ApiError(0, f"network problem: {e}")


def channel():
    r = call("GET", API + "/channels", {"part": "id,snippet,contentDetails", "mine": "true"})
    if not r.get("items"):
        die("the saved sign-in has no YouTube channel (was the right channel picked when signing in?)")
    it = r["items"][0]
    return {"id": it["id"], "title": it["snippet"]["title"], "created": it["snippet"]["publishedAt"][:10],
            "uploads": it["contentDetails"]["relatedPlaylists"]["uploads"]}


def uploads_list(playlist, limit=200):
    out, page = [], None
    while len(out) < limit:
        p = {"part": "snippet,contentDetails", "playlistId": playlist, "maxResults": 50}
        if page:
            p["pageToken"] = page
        r = call("GET", API + "/playlistItems", p)
        for it in r.get("items", []):
            out.append({"id": it["contentDetails"]["videoId"], "title": it["snippet"]["title"]})
        page = r.get("nextPageToken")
        if not page:
            break
    return out


# ---------- the record of what this tool uploaded ----------
def load_ledger():
    if LEDGER.exists():
        return json.loads(LEDGER.read_text(encoding="utf-8"))
    return {"videos": {}}


def save_ledger(led):
    LEDGER.write_text(json.dumps(led, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


# ---------- queue ----------
def queue_files(args):
    files = [pathlib.Path(a) for a in args] or sorted((HERE / "queue").glob("*.json"))
    return [f for f in files if f.exists()]


def read_queue(files, check_time=True):
    items, problems, seen = [], [], set()
    for f in files:
        try:
            q = json.loads(f.read_text(encoding="utf-8"))
        except ValueError as e:
            problems.append(f"{f.name}: not valid JSON ({e})")
            continue
        for n, it in enumerate(q.get("items", [])):
            tag = f"{f.name} item {n + 1} ({it.get('id', '?')})"
            bad = [k for k in ("id", "file", "title", "description", "publishAt") if not it.get(k)]
            if bad:
                problems.append(f"{tag}: missing {', '.join(bad)}")
                continue
            if it["id"] in seen:
                problems.append(f"{tag}: the id appears twice")
            seen.add(it["id"])
            path = ROOT / it["file"]
            if not path.is_file():
                problems.append(f"{tag}: video file not found: {it['file']}")
            if it.get("thumb") and not (ROOT / it["thumb"]).is_file():
                problems.append(f"{tag}: cover file not found: {it['thumb']}")
            if len(it["title"]) > 100:
                problems.append(f"{tag}: title is {len(it['title'])} characters (YouTube allows 100)")
            if "<" in it["title"] + it["description"] or ">" in it["title"] + it["description"]:
                problems.append(f"{tag}: title and description cannot contain < or >")
            if len(it["description"].encode("utf-8")) > 5000:
                problems.append(f"{tag}: description is over 5000 bytes")
            if sum(len(t) + 3 for t in it.get("tags", [])) > 500:
                problems.append(f"{tag}: tags are over 500 characters in total")
            try:
                when = parse_time(it["publishAt"])
                if check_time and when < now() + dt.timedelta(minutes=MIN_LEAD_MIN):
                    problems.append(f"{tag}: publish time {it['publishAt']} is not at least {MIN_LEAD_MIN} minutes ahead")
                it["_when"] = when
            except ValueError as e:
                problems.append(f"{tag}: {e}")
            it["_path"] = path
            items.append(it)
    return items, problems


def cmd_plan(args):
    files = queue_files(args)
    if not files:
        print("no queue files")
        return
    items, problems = read_queue(files)
    led = load_ledger()
    for it in items:
        state = "already uploaded" if it["id"] in led["videos"] else "would upload"
        size = it["_path"].stat().st_size / 1e6 if it["_path"].is_file() else 0
        when = iso(it["_when"]) if "_when" in it else "?"
        print(f"- {it['id']}: {state}; goes public {when} (written as {it['publishAt']}); {size:.1f} MB")
        print(f"    title: {it['title']}")
        print(f"    question to post: {it.get('comment', '(none)')}")
    for p in problems:
        print("PROBLEM:", p)
    if problems:
        sys.exit(1)
    print(f"{len(items)} item(s) checked, no problems")


# ---------- upload ----------
def upload_video(path, meta):
    size = path.stat().st_size
    _, hdr = call("POST", UPLOAD + "/videos", {"uploadType": "resumable", "part": "snippet,status"}, body=meta,
                  headers={"X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(size)}, want_headers=True)
    loc = hdr.get("Location")
    if not loc:
        die("YouTube did not open an upload session")
    data, sent = path.read_bytes(), 0
    for i in range(6):
        h = {"Authorization": "Bearer " + token(), "Content-Type": "video/mp4"}
        if sent:
            h["Content-Range"] = f"bytes {sent}-{size - 1}/{size}"
        try:
            with urllib.request.urlopen(urllib.request.Request(loc, data=data[sent:], method="PUT", headers=h), timeout=1800) as r:
                return json.loads(r.read())
        except urllib.error.HTTPError as e:
            if e.code not in RETRY:
                raise ApiError(e.code, e.read().decode("utf-8", "replace")[:600])
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            pass
        time.sleep(5 * (i + 1))
        # ask the session how many bytes arrived, then carry on from there
        q = urllib.request.Request(loc, data=b"", method="PUT",
                                   headers={"Authorization": "Bearer " + token(), "Content-Range": f"bytes */{size}"})
        try:
            with urllib.request.urlopen(q, timeout=120) as r:
                return json.loads(r.read())  # it had finished after all
        except urllib.error.HTTPError as e:
            if e.code == 308:
                rng = e.headers.get("Range")
                sent = int(rng.split("-")[1]) + 1 if rng else 0
            elif e.code not in RETRY:
                raise ApiError(e.code, e.read().decode("utf-8", "replace")[:600])
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            pass
    die(f"the upload of {path.name} kept failing; nothing was published")


def set_cover(video_id, path, wait_s=240):
    """Best effort: YouTube takes a Shorts cover only once the video has been processed."""
    end = time.time() + wait_s
    while True:
        try:
            ctype = "image/png" if path.suffix.lower() == ".png" else "image/jpeg"
            call("POST", UPLOAD + "/thumbnails/set", {"videoId": video_id, "uploadType": "media"},
                 raw=path.read_bytes(), headers={"Content-Type": ctype})
            return True
        except ApiError as e:
            if time.time() > end or e.code in (401, 403):
                print(f"  cover not set ({e.code}); pick the frame at 0:00 in the YouTube app instead")
                return False
            time.sleep(30)


def cmd_upload(args):
    files = queue_files(args)
    if not files:
        print("no queue files: nothing to do")
        return
    items, problems = read_queue(files, check_time=False)
    for p in problems:
        print("PROBLEM:", p)
    if problems:
        die("the queue has problems; nothing was uploaded")
    led = load_ledger()
    todo = [it for it in items if it["id"] not in led["videos"]]
    if not todo:
        print("everything in the queue is already uploaded")
        return
    ch = channel()
    print(f"channel: {ch['title']}")
    on_channel = {v["title"]: v["id"] for v in uploads_list(ch["uploads"], 100)}
    failed = 0
    for it in todo:
        if it["title"] in on_channel:
            print(f"- {it['id']}: a video with this exact title is already on the channel "
                  f"({on_channel[it['title']]}); skipped, recorded")
            led["videos"][it["id"]] = {"videoId": on_channel[it["title"]], "title": it["title"],
                                       "publishAt": iso(it["_when"]), "uploadedBy": "someone else"}
            save_ledger(led)
            continue
        if it["_when"] < now() + dt.timedelta(minutes=MIN_LEAD_MIN):
            print(f"- {it['id']}: its publish time ({it['publishAt']}) has passed or is too close; skipped. "
                  "Give it a new time in the queue file.")
            failed += 1
            continue
        s = it.get("settings", {})
        meta = {"snippet": {"title": it["title"], "description": it["description"], "tags": it.get("tags", []),
                            "categoryId": str(s.get("categoryId", "27")), "defaultLanguage": "en",
                            "defaultAudioLanguage": "en"},
                "status": {"privacyStatus": "private", "publishAt": iso(it["_when"]),
                           "selfDeclaredMadeForKids": bool(s.get("madeForKids", False)), "embeddable": True}}
        print(f"- {it['id']}: uploading {it['_path'].name} ({it['_path'].stat().st_size / 1e6:.1f} MB) ...")
        try:
            v = upload_video(it["_path"], meta)
        except ApiError as e:
            print(f"  upload failed: {e}")
            failed += 1
            continue
        vid = v["id"]
        led["videos"][it["id"]] = {"videoId": vid, "title": it["title"], "publishAt": iso(it["_when"]),
                                   "comment": it.get("comment", ""), "uploadedAt": iso(now())}
        save_ledger(led)  # saved before anything else can fail, so a re-run cannot upload it twice
        print(f"  uploaded as private: https://youtu.be/{vid}  goes public {iso(it['_when'])}")
        if it.get("thumb"):
            led["videos"][it["id"]]["coverSet"] = set_cover(vid, ROOT / it["thumb"])
            save_ledger(led)
    if failed:
        die(f"{failed} item(s) were not uploaded (see above)")


# ---------- the question under each video ----------
def cmd_comments(_args):
    led = load_ledger()
    due = [(k, v) for k, v in led["videos"].items()
           if v.get("comment") and not v.get("commentId") and not v.get("commentSkipped")
           and parse_time(v["publishAt"]) <= now()]
    if not due:
        print("no question is due")
        return
    ch = channel()
    for key, v in due:
        vid = v["videoId"]
        if now() - parse_time(v["publishAt"]) > dt.timedelta(hours=COMMENT_WINDOW_H):
            v["commentSkipped"] = "too late"
            print(f"- {key}: more than {COMMENT_WINDOW_H} h after its publish time; not posting")
            continue
        try:
            r = call("GET", API + "/videos", {"part": "status", "id": vid})
            if not r.get("items"):
                v["commentSkipped"] = "video not found"
                print(f"- {key}: the video is gone; skipped")
                continue
            if r["items"][0]["status"].get("privacyStatus") != "public":
                print(f"- {key}: not public yet; will try again")
                continue
            th = call("GET", API + "/commentThreads", {"part": "snippet", "videoId": vid, "maxResults": 50})
            mine = [t for t in th.get("items", [])
                    if t["snippet"]["topLevelComment"]["snippet"].get("authorChannelId", {}).get("value") == ch["id"]]
            if mine:
                v["commentId"] = mine[0]["id"]
                print(f"- {key}: the channel has already commented; left alone")
                continue
            c = call("POST", API + "/commentThreads", {"part": "snippet"}, retry=False, body={
                "snippet": {"videoId": vid, "topLevelComment": {"snippet": {"textOriginal": v["comment"]}}}})
            v["commentId"] = c["id"]
            v["commentAt"] = iso(now())
            print(f"- {key}: question posted on https://youtu.be/{vid} (pin it in the app)")
        except ApiError as e:
            print(f"- {key}: could not post ({e}); will try again")
    save_ledger(led)


# ---------- numbers ----------
def duration_s(s):
    m = re.fullmatch(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", s or "")
    return sum(int(x or 0) * k for x, k in zip(m.groups(), (3600, 60, 1))) if m else 0


def cmd_stats(_args):
    ch = channel()
    ups = uploads_list(ch["uploads"], 200)
    info = {}
    for i in range(0, len(ups), 50):
        r = call("GET", API + "/videos", {"part": "snippet,contentDetails,statistics,status",
                                          "id": ",".join(u["id"] for u in ups[i:i + 50])})
        for it in r.get("items", []):
            info[it["id"]] = {"id": it["id"], "title": it["snippet"]["title"], "published": it["snippet"]["publishedAt"],
                              "privacy": it["status"]["privacyStatus"], "seconds": duration_s(it["contentDetails"].get("duration")),
                              "views": int(it["statistics"].get("viewCount", 0)), "likes": int(it["statistics"].get("likeCount", 0)),
                              "comments": int(it["statistics"].get("commentCount", 0))}
    base = {"ids": "channel==MINE", "startDate": ch["created"], "endDate": now().strftime("%Y-%m-%d")}
    metrics = ["views", "engagedViews", "averageViewDuration", "averageViewPercentage", "shares"]
    try:
        rep = call("GET", ANALYTICS + "/reports", {**base, "dimensions": "video", "metrics": ",".join(metrics),
                                                   "sort": "-views", "maxResults": 200})
    except ApiError:
        metrics.remove("engagedViews")
        rep = call("GET", ANALYTICS + "/reports", {**base, "dimensions": "video", "metrics": ",".join(metrics),
                                                   "sort": "-views", "maxResults": 200})
    for row in rep.get("rows", []):
        if row[0] in info:
            info[row[0]]["analytics"] = dict(zip(metrics, row[1:]))
    latest = sorted((v for v in info.values() if v["privacy"] == "public"), key=lambda v: v["published"], reverse=True)
    for v in latest[:12]:  # the retention curve, for the newest twelve
        try:
            r = call("GET", ANALYTICS + "/reports", {**base, "dimensions": "elapsedVideoTimeRatio",
                                                     "metrics": "audienceWatchRatio", "filters": f"video=={v['id']}"})
            curve = [(float(a), float(b)) for a, b in r.get("rows", [])]
            if curve and v["seconds"]:
                def at(sec):
                    return round(100 * min(curve, key=lambda p: abs(p[0] * v["seconds"] - sec))[1], 1)
                v["watching"] = {"0:03": at(3), "0:06": at(6), "0:12": at(12), "end": round(100 * curve[-1][1], 1)}
        except ApiError as e:
            v["watching_error"] = str(e)[:120]
    out = HERE / "stats"
    out.mkdir(exist_ok=True)
    stamp = iso(now())
    (out / "latest.json").write_text(json.dumps({"channel": ch["title"], "fetched": stamp, "videos": latest},
                                                indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    lines = [f"# {ch['title']}: numbers fetched {stamp}", "",
             "Analytics figures lag about two days behind YouTube Studio. \"Engaged\" is engaged views divided by "
             "views: our stand-in for Studio's \"stayed to watch\", which the API does not give directly.", "",
             "| Published | Title | Views | Engaged | Avg viewed | Shares | At 0:03 | At 0:06 | At 0:12 | At end |",
             "|---|---|---|---|---|---|---|---|---|---|"]
    for v in latest[:40]:
        a, w = v.get("analytics", {}), v.get("watching", {})
        eng = f"{100 * a['engagedViews'] / a['views']:.1f}%" if a.get("engagedViews") is not None and a.get("views") else ""
        avg = f"{a['averageViewPercentage']:.1f}%" if "averageViewPercentage" in a else ""
        lines.append(f"| {v['published'][:10]} | {v['title'].replace('|', '/')} | {v['views']} | {eng} | {avg} | "
                     f"{a.get('shares', '')} | {w.get('0:03', '')} | {w.get('0:06', '')} | {w.get('0:12', '')} | {w.get('end', '')} |")
    (out / "latest.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"wrote numbers for {len(latest)} public videos")


def cmd_whoami(_args):
    ch = channel()
    print(f"signed in to the channel: {ch['title']} (created {ch['created']})")


if __name__ == "__main__":
    cmds = {"plan": cmd_plan, "upload": cmd_upload, "comments": cmd_comments, "stats": cmd_stats, "whoami": cmd_whoami}
    if len(sys.argv) < 2 or sys.argv[1] not in cmds:
        print(__doc__)
        sys.exit(2)
    try:
        cmds[sys.argv[1]](sys.argv[2:])
    except ApiError as e:
        die(f"YouTube answered {e}")
