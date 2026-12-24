#!/usr/bin/env python3
"""Run this after changing or adding files:  python3 tools/update.py
It writes core/files.json (the list used by "Save everything on this device") and
checks that no folder is too big for one upload on github.com (100 files, 25 MB each)."""
import json, os, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
skip = {".git", "tools"}
files = []
for d, dirs, names in os.walk(root):
    dirs[:] = sorted(x for x in dirs if x not in skip and not x.startswith("."))
    for n in sorted(names):
        if not n.startswith("."): files.append(os.path.relpath(os.path.join(d, n), root).replace(os.sep, "/"))
need = [f for f in files if not f.endswith((".md", ".txt")) and f != "core/files.json"]
with open(os.path.join(root, "core", "files.json"), "w") as f: json.dump(need, f, indent=0)
count, bad = {}, 0
for f in set(files) | {"core/files.json"}:
    top = f.split("/")[0] if "/" in f else "(loose files)"; count[top] = count.get(top, 0) + 1
    if os.path.getsize(os.path.join(root, f)) > 25e6: print("Too big for the website upload:", f); bad = 1
for k in sorted(count): print(f"{count[k]:4d}  {k}" + ("   more than 100: split it" if count[k] > 100 else "")); bad |= count[k] > 100
print(sum(count.values()), "files,", round(sum(os.path.getsize(os.path.join(root, f)) for f in files) / 1e6, 1), "MB"); sys.exit(bad)
