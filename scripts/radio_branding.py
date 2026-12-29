#!/usr/bin/env python3
"""Push/pull the AzuraCast station branding (custom CSS + JS) via the admin API.

Usage:
    AZURACAST_URL=https://dublincalling.duckdns.org AZURACAST_API_KEY=<key> \
        python3 scripts/radio_branding.py pull|push|diff|backup <shortcode>
    python3 scripts/radio_branding.py restore <backup.json | shortcode>

Source of truth in this repo: css/main.css + js/main.js.
Backups are written to backups/<date>-station-<shortcode>[-N].{json,css,js} (gitignored).

How to get a key: AzuraCast -> user profile -> API Keys (a super admin key is required,
because the station profile is fetched/updated through /api/station/{id}/profile/edit).
Never commit the key; pass it in the environment.
"""
import datetime
import glob
import json
import os
import re
import sys
import urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
CSS = os.path.join(ROOT, "css", "main.css")
JS = os.path.join(ROOT, "js", "main.js")
BACKUP = os.path.join(ROOT, "backups")
URL = os.environ.get("AZURACAST_URL", "https://dublincalling.duckdns.org").rstrip("/")


def api_key():
    key = os.environ.get("AZURACAST_API_KEY")
    if not key:
        raise SystemExit("AZURACAST_API_KEY is not set")
    return key


def api(method, path, body=None):
    req = urllib.request.Request(
        URL + "/api" + path, method=method,
        headers={"X-API-Key": api_key(), "Content-Type": "application/json"},
        data=json.dumps(body).encode() if body is not None else None)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def station_id(code):
    for s in api("GET", "/admin/stations"):
        if s["short_name"] == code:
            return s["id"]
    raise SystemExit("station not found: " + code)


def branding(sid):
    return api("GET", "/station/%d/profile/edit" % sid)["branding_config"]


def write_backup(code, cfg):
    os.makedirs(BACKUP, exist_ok=True)
    d = datetime.date.today().isoformat()
    p = os.path.join(BACKUP, "%s-station-%s" % (d, code))
    n = 1
    while os.path.exists(p + ".json"):
        p, n = os.path.join(BACKUP, "%s-station-%s-%d" % (d, code, n)), n + 1
    json.dump(cfg, open(p + ".json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    open(p + ".css", "w", encoding="utf-8").write(cfg.get("public_custom_css") or "")
    open(p + ".js", "w", encoding="utf-8").write(cfg.get("public_custom_js") or "")
    print("backup:", p + ".{json,css,js}")
    return p


def put_branding(sid, cfg):
    # the API stores text without the trailing newline -> normalise both sides
    for k in ("public_custom_css", "public_custom_js"):
        cfg[k] = (cfg.get(k) or "").rstrip("\n")
    js = cfg.get("public_custom_js") or ""
    assert "</script" not in js.lower(), "abort: '</script' inside the JS breaks the inline <script>"
    api("PUT", "/station/%d/profile/edit" % sid, {"branding_config": cfg})
    now = branding(sid)
    for k in ("public_custom_css", "public_custom_js"):
        if (now.get(k) or "").rstrip("\n") != (cfg.get(k) or "").rstrip("\n"):
            raise SystemExit("PUT did not confirm " + k)
    return now


def main():
    if len(sys.argv) < 3:
        raise SystemExit(sys.argv[0] + " pull|push|diff|backup <shortcode> | restore <backup.json>")
    cmd, arg = sys.argv[1], sys.argv[2]

    if cmd == "restore":
        f = arg if os.path.exists(arg) else os.path.join(BACKUP, arg)
        if not os.path.exists(f):
            cands = sorted(glob.glob(os.path.join(BACKUP, "*station-%s.json" % arg)))
            if not cands:
                raise SystemExit("backup not found: " + arg)
            f = cands[-1]
        cfg = json.load(open(f, encoding="utf-8"))
        m = re.search(r"station-([a-z0-9_]+?)(?:-\d+)?\.json$", f)
        code = m.group(1) if m else "dublincalling"
        sid = station_id(code)
        write_backup(code, branding(sid))
        put_branding(sid, cfg)
        print("restored:", f, "-> station", sid)
        return

    sid = station_id(arg)
    cur = branding(sid)

    if cmd == "pull":
        write_backup(arg, cur)
        open(CSS, "w", encoding="utf-8").write(cur.get("public_custom_css") or "")
        open(JS, "w", encoding="utf-8").write(cur.get("public_custom_js") or "")
        print("pulled", sid, len(cur.get("public_custom_css") or ""), len(cur.get("public_custom_js") or ""))
    elif cmd == "backup":
        write_backup(arg, cur)
    elif cmd == "diff":
        css = open(CSS, encoding="utf-8").read() if os.path.exists(CSS) else ""
        js = open(JS, encoding="utf-8").read() if os.path.exists(JS) else ""
        print("css equal:", css.rstrip("\n") == (cur.get("public_custom_css") or "").rstrip("\n"),
              "js equal:", js.rstrip("\n") == (cur.get("public_custom_js") or "").rstrip("\n"),
              len(css), len(js), "| remote", len(cur.get("public_custom_css") or ""), len(cur.get("public_custom_js") or ""))
    elif cmd == "push":
        write_backup(arg, cur)
        cfg = dict(cur)
        cfg["public_custom_css"] = open(CSS, encoding="utf-8").read()
        cfg["public_custom_js"] = open(JS, encoding="utf-8").read()
        put_branding(sid, cfg)
        print("pushed+verified", sid, len(cfg["public_custom_css"].rstrip("\n")), len(cfg["public_custom_js"]))
    else:
        raise SystemExit("unknown command: " + cmd)


main()
