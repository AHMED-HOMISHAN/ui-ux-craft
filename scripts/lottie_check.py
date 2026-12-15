#!/usr/bin/env python3
"""Is this Lottie light enough to ship, and does it belong to this product?

    python3 scripts/lottie_check.py assets/lottie/*.json              size, length, cost, colours, verdict
    python3 scripts/lottie_check.py in.json --slim out.json           same picture, fewer bytes
    python3 scripts/lottie_check.py in.json --map '#ff0000=#1d4677' --slim out.json     recolour as well

Exit code 1 when a file has something to fix, so it can run in CI. Reads .json and .lottie. No dependencies.
"""
import argparse
import glob
import gzip
import json
import os
import re
import sys
import zipfile

GOOD, MOST = 60, 150  # KB of JSON once the spaces are gone: what the player really has to parse


def read(path):
    if path.endswith(".lottie"):
        with zipfile.ZipFile(path) as pack:
            name = next(n for n in pack.namelist() if re.match(r"(animations|a)/.+\.json$", n))
            return json.loads(pack.read(name)), os.path.getsize(path)
    with open(path, encoding="utf-8") as file:
        return json.load(file), os.path.getsize(path)


def walk(node):
    if isinstance(node, dict):
        yield node
        for value in node.values():
            yield from walk(value)
    elif isinstance(node, list):
        for value in node:
            yield from walk(value)


def as_hex(color):
    return "#" + "".join(f"{round(min(1, max(0, c)) * 255):02x}" for c in color[:3])


def colors(data):
    """Solid fills and strokes, including animated ones. Yields the lists themselves, so they can be changed."""
    for node in walk(data):
        if node.get("ty") in ("fl", "st") and isinstance(node.get("c"), dict):
            k = node["c"].get("k")
            if k and isinstance(k[0], (int, float)):
                yield k
            elif k:
                for frame in k:
                    for side in ("s", "e"):
                        if isinstance(frame.get(side), list) and len(frame[side]) >= 3:
                            yield frame[side]


def seams(layers, start, end):
    """Layers whose last value differs from the first: the loop would jump there."""
    jumps = set()
    for layer in layers:
        for node in walk(layer):
            k = node.get("k")
            if isinstance(k, list) and len(k) > 1 and isinstance(k[0], dict) and "t" in k[0]:
                last = k[-1].get("s") or k[-2].get("e")
                if last and k[0].get("s") and k[-1]["t"] <= end and json.dumps(last) != json.dumps(k[0]["s"]):
                    jumps.add(layer.get("nm") or f"layer {layer.get('ind', '?')}")
    return jumps


def inspect(path, loops):
    data, size = read(path)
    nodes = list(walk(data))
    layers = data["layers"] + [l for a in data.get("assets", []) for l in a.get("layers", [])]
    seconds = (data["op"] - data["ip"]) / data["fr"]
    real = len(json.dumps(data, separators=(",", ":"), ensure_ascii=False).encode())
    kb = min(size, real) / 1024
    count = {
        "images": sum(1 for a in data.get("assets", []) if "p" in a and "layers" not in a),
        "masks and mattes": sum(len(l.get("masksProperties", [])) + (1 if l.get("tt") else 0) for l in layers),
        "effects": sum(len(l.get("ef", [])) for l in layers),
        "expressions": sum(1 for n in nodes if isinstance(n.get("x"), str) and "k" in n),
        "text layers": sum(1 for l in layers if l.get("ty") == 5),
        "merge paths": sum(1 for n in nodes if n.get("ty") == "mm"),
    }
    fix, note = [], []
    if size > real * 1.2:
        note.append(f"{size / 1024:.0f} KB on disk, {kb:.0f} without its spaces: --slim")
    if kb > MOST:
        fix.append(f"{kb:.0f} KB: over {MOST}. Slim it, or choose another")
    elif kb > GOOD:
        note.append(f"{kb:.0f} KB: under {GOOD} is the aim")
    for what, why in (("images", "pixels inside a vector file: heavy, and they can't be recoloured"),
                      ("expressions", "most mobile players ignore them, so it plays wrong"),
                      ("effects", "blurs and shadows are slow or missing on phones"),
                      ("text layers", "Arabic breaks into separate letters; put the words in the interface")):
        if count[what]:
            fix.append(f"{count[what]} {what}: {why}")
    if count["masks and mattes"] > 2:
        fix.append(f"{count['masks and mattes']} masks and mattes: each one is drawn off screen first")
    if count["merge paths"]:
        note.append(f"{count['merge paths']} merge paths: off by default in some players, so compare on a phone")
    if len(layers) > 30:
        note.append(f"{len(layers)} layers: try it on a slow phone")
    if not loops and seconds > 1.6:
        note.append(f"{seconds:.1f} s: too long for something played once and waited on; fine as a loop")
    jumps = seams(data["layers"], data["ip"], data["op"]) if loops else set()
    if jumps:
        note.append(f"the loop may jump: first and last values differ in {len(jumps)} layers")
    with_player = len(gzip.compress(json.dumps(data, separators=(",", ":")).encode()))
    print(f"\n{path}\n  {kb:.1f} KB ({with_player / 1024:.1f} zipped) · {seconds:.2f} s · {data['fr']:g} fps · {data['w']}×{data['h']} · {len(layers)} layers")
    used = {}
    for color in colors(data):
        used[as_hex(color)] = used.get(as_hex(color), 0) + 1
    if used:
        print("  colours  " + "  ".join(f"{c}×{n}" for c, n in sorted(used.items(), key=lambda i: -i[1])[:12]))
    for line in fix:
        print(f"  FIX   {line}")
    for line in note:
        print(f"  note  {line}")
    print("  " + ("Not ready" if fix else "Light enough"))
    return not fix


def slim(data):
    """No spaces, shorter numbers, no editor bookkeeping. The picture stays the same."""
    def clean(node):
        if isinstance(node, float):
            value = round(node, 3 if abs(node) < 2 else 2)
            return int(value) if value == int(value) else value
        if isinstance(node, list):
            return [clean(v) for v in node]
        if isinstance(node, dict):
            return {k: clean(v) for k, v in node.items() if k not in ("mn", "cix", "np", "ix") and not (k in ("bm", "hd") and not v)}
        return node
    if any(isinstance(n.get("x"), str) and "k" in n for n in walk(data)):
        return data  # expressions look things up by name and index: only the spaces go
    data = clean(data)
    data.pop("meta", None)
    return data


def main():
    args = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    args.add_argument("files", nargs="+")
    args.add_argument("--loop", action="store_true", help="it will loop: check the seam instead of the length")
    args.add_argument("--slim", metavar="OUT", help="write a smaller copy")
    args.add_argument("--map", action="append", default=[], metavar="OLD=NEW", help="with --slim: replace a colour")
    args = args.parse_args()
    files = [f for pattern in args.files for f in (glob.glob(pattern) or [pattern])]
    if args.map and not args.slim:
        sys.exit("--map changes a copy: add --slim OUT")
    if not args.slim:
        sys.exit(0 if all([inspect(f, args.loop) for f in files]) else 1)
    if len(files) != 1:
        sys.exit("--slim takes one file")
    data, before = read(files[0])
    swap = {old.lower(): new.lstrip("#") for old, new in (m.split("=") for m in args.map)}
    found = set()
    for color in colors(data):
        old = as_hex(color)
        if old in swap:
            found.add(old)
            color[:3] = [int(swap[old][i:i + 2], 16) / 255 for i in (0, 2, 4)]
    for old in swap.keys() - found:
        print(f"not found: {old}")
    with open(args.slim, "w", encoding="utf-8") as out:
        json.dump(slim(data), out, separators=(",", ":"), ensure_ascii=False)
    print(f"{args.slim}  {before / 1024:.0f} KB to {os.path.getsize(args.slim) / 1024:.0f} KB")


if __name__ == "__main__":
    main()
