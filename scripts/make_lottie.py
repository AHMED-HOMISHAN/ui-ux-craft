#!/usr/bin/env python3
"""Small Lottie files for a product's key moments, made from its own drawn icons and colours.

The object comes from the drawn icon family (assets/web/drawn-icons.js, where the product's own drawings are
added), so the animation belongs to the app instead of looking borrowed. Files are 3 to 12 KB, vector only:
no images, masks, effects or expressions.

    python3 scripts/make_lottie.py success --object ticket --palette palette.json --out assets/lottie
    python3 scripts/make_lottie.py all --object tent --out assets/lottie
    python3 scripts/make_lottie.py empty --object bag --icons lib/ui/drawn_icon.dart --palette lib/theme/colors.dart

Moments
    welcome   the object arrives, sparks, blinks                    once, 1.2 s
    success   the object arrives and a check lands on it            once, 1.1 s
    empty     the object sways and blinks                           loop, 4 s
    waiting   the object bobs over three dots                       loop, 1.6 s
    offline   a signal searches, then gets a cross                  loop, 3 s
    server    a server with a blinking light and a cross            loop, 3 s

Writes <moment>_light.json and <moment>_dark.json. The palette file holds two sets of the eight icon colours:
{"light": {"ink": "#17325a", "free": ..., "brand": ..., "accent": ..., "wash": ..., "counter": ...,
"paper": ..., "danger": ...}, "dark": {...}}. In Flutter, pass the Dart file that holds the two
DrawnIconColors(...) instead, so the colours live in one place. No dependencies.
"""
import argparse
import json
import math
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ICONS = os.path.join(HERE, "..", "assets", "web", "drawn-icons.js")
PASTELS = {"brand": "#8ec2f7", "accent": "#ffb98a", "wash": "#d7e9fd", "counter": "#c9c2f8", "paper": "#fff3e6", "danger": "#ff9f96"}
PALETTE = {"light": {"ink": "#17325a", "free": "#17325a", **PASTELS}, "dark": {"ink": "#0b1c33", "free": "#8ec2f7", **PASTELS}}
ROLES = {"a": "brand", "b": "accent", "c": "wash", "e": "counter", "n": "paper", "x": "danger"}

FPS = 60
SIZE = 240  # the canvas; the 40-unit drawing takes 160 of it, so a burst has room
UNIT, EDGE = 4, 40
INK = 2.15

# What no icon covers. Same part strings as the icon family.
SIGNAL = [["l M6 17Q20 4.6 34 17|3.4|brand"], ["l M11.4 23.4Q20 15.8 28.6 23.4|3.4|brand"], ["o 20 30.4 3 accent"]]
SERVER = ["b 5 6 30 12.4 4 a", "b 5 21.6 30 12.4 4 c", "l M17 12.2L28.6 12.2|2.4", "l M17 27.8L28.6 27.8|2.4", "o 11.4 27.8 2 ink"]


# Values -----------------------------------------------------------------------------------------------------
def r(value):
    value = round(value, 2)
    return int(value) if value == int(value) else value


def still(value):
    return {"a": 0, "k": value}


# cubic-bezier handles, named after what they feel like
OUT, IN_OUT, BACK = (0.16, 1, 0.3, 1), (0.45, 0, 0.55, 1), (0.3, 1.6, 0.5, 1)


def moving(*frames, ease=IN_OUT):
    """frames: (seconds, value) or (seconds, value, ease of the move that starts here)."""
    out = []
    for index, frame in enumerate(frames):
        value = frame[1] if isinstance(frame[1], list) else [frame[1]]
        key = {"t": r(frame[0] * FPS), "s": [r(v) for v in value]}
        if index < len(frames) - 1:
            x1, y1, x2, y2 = frame[2] if len(frame) > 2 else ease
            size = len(value)
            key["o"] = {"x": [x1] * size, "y": [y1] * size}
            key["i"] = {"x": [x2] * size, "y": [y2] * size}
        out.append(key)
    return {"a": 1, "k": out}


def transform(anchor=(0, 0), position=None, scale=None, rotation=None, opacity=None):
    position = position if position is not None else list(anchor)
    return {
        "a": still([r(v) for v in anchor]),
        "p": position if isinstance(position, dict) else still([r(v) for v in position]),
        "s": scale or still([100, 100]),
        "r": rotation or still(0),
        "o": opacity or still(100),
    }


# Drawing ----------------------------------------------------------------------------------------------------
def at(x, y):
    return [r(float(x) * UNIT + EDGE), r(float(y) * UNIT + EDGE)]


def beziers(data, point=at):
    """SVG path (absolute M L C Q Z) to Lottie shapes."""
    paths, now = [], None
    for command, rest in re.findall(r"([MLCQZ])([^MLCQZ]*)", data):
        n = [float(v) for v in re.findall(r"-?\d*\.?\d+", rest)]
        p = [point(n[i], n[i + 1]) for i in range(0, len(n), 2)]
        if command == "M":
            now = {"v": [p[0]], "i": [[0, 0]], "o": [[0, 0]], "c": False}
            paths.append(now)
            continue
        if command == "Z":
            now["c"] = True
            if len(now["v"]) > 1 and now["v"][0] == now["v"][-1]:
                now["i"][0] = now["i"].pop()
                now["v"].pop(), now["o"].pop()
            continue
        start, end = now["v"][-1], p[-1]
        if command == "L":
            one, two = start, end
        elif command == "C":
            one, two = p[0], p[1]
        else:
            one = [start[k] + (p[0][k] - start[k]) * 2 / 3 for k in (0, 1)]
            two = [end[k] + (p[0][k] - end[k]) * 2 / 3 for k in (0, 1)]
        now["o"][-1] = [r(one[k] - start[k]) for k in (0, 1)]
        now["v"].append(end)
        now["i"].append([r(two[k] - end[k]) for k in (0, 1)])
        now["o"].append([0, 0])
    return [{"ty": "sh", "ks": still(path)} for path in paths]


class Pen:
    def __init__(self, colors):
        self.colors = colors

    def color(self, role):
        value = self.colors[ROLES.get(role, role)].lstrip("#")
        return still([round(int(value[i:i + 2], 16) / 255, 3) for i in (0, 2, 4)] + [1])

    def fill(self, role):
        return {"ty": "fl", "c": self.color(role), "o": still(100), "r": 1}

    def stroke(self, role="ink", width=INK, scale=UNIT):
        return {"ty": "st", "c": self.color(role), "o": still(100), "w": still(r(width * scale)), "lc": 2, "lj": 2}

    @staticmethod
    def group(items, tr=None):
        return {"ty": "gr", "it": items + [{"ty": "tr", **(tr or transform())}]}

    def disc(self, x, y, radius):
        return {"ty": "el", "p": still(at(x, y)), "s": still([r(float(radius) * 2 * UNIT)] * 2)}

    def part(self, part, blink=None, draw=None):
        """One part string to groups, back to front. `blink` animates the eyes, `draw` trims a line."""
        kind, rest = part[0], part[2:]
        n = rest.split(" ")
        bar = rest.split("|") + ["", ""]
        if kind == "b":
            x, y, w, h, radius = map(float, n[:5])
            box = {"ty": "rc", "p": still(at(x + w / 2, y + h / 2)), "s": still([r(w * UNIT), r(h * UNIT)]), "r": still(r(min(radius, w / 2, h / 2) * UNIT))}
            return [self.group([box, self.stroke(), self.fill(n[5])])]
        if kind == "d":
            return [self.group([self.disc(*n[:3]), self.stroke(), self.fill(n[3])])]
        if kind == "o":
            return [self.group([self.disc(*n[:3]), self.fill(n[3])])]
        if kind == "p":
            return [self.group(beziers(bar[0]) + [self.stroke(), self.fill(bar[1])])]
        if kind == "g":
            return [self.group(beziers(bar[0]) + [self.fill(bar[1])])]
        if kind == "l":
            trim = [{"ty": "tm", "s": still(0), "e": draw, "o": still(0), "m": 1}] if draw else []
            return [self.group(beziers(bar[0]) + trim + [self.stroke(bar[2] or "ink", float(bar[1] or INK))])]
        if kind == "f":
            x, y, size = map(float, n)

            def near(a, b):
                return at(x + a * size, y + b * size)
            eyes = beziers("M-4.3 -1.3L-4.3 -.3M4.3 -1.3L4.3 -.3", near)
            middle = near(0, -0.8)
            return [
                self.group(eyes + [self.stroke(width=2.1 * size)], transform(middle, scale=blink)),
                self.group(beziers("M-2 1.3Q0 4.3 2 1.3", near) + [self.stroke(width=1.7 * size)]),
            ]
        if kind == "y":
            return self.part("d 30.6 29.4 7.8 a") + self.part("l M27.1 29.4L29.5 31.8L34.1 27|2.4", draw=draw)
        if kind == "n":
            return self.part("d 30.6 29.4 7.8 x") + self.part("l M28 26.8L33.2 32M33.2 26.8L28 32|2.4", draw=draw)
        raise SystemExit(f'Unknown part "{part}"')

    def parts(self, parts, **options):
        return [group for part in parts for group in self.part(part, **options)]


def layer(groups, seconds, **tr):
    return {"ty": 4, "ip": 0, "op": r(seconds * FPS), "st": 0, "ks": transform(**tr), "shapes": groups[::-1]}


# Motion -----------------------------------------------------------------------------------------------------
FOOT, MIDDLE, BADGE = at(20, 36), at(20, 20), at(30.6, 29.4)


def arrive(start=0.0):
    """Up from the ground, a touch too far, then home. Readable from the first frame: never starts from nothing."""
    return moving((start, [62, 55], OUT), (start + 0.2, [104, 107]), (start + 0.34, [99, 98]), (start + 0.46, [100, 100]))


def land(start):
    return moving((start, [0, 0], OUT), (start + 0.2, [116, 116]), (start + 0.34, [100, 100]))


def blink(*moments):
    frames = [(0, [100, 100])]
    for m in moments:
        frames += [(m, [100, 100]), (m + 0.07, [100, 12]), (m + 0.16, [100, 100])]
    return moving(*frames)


def burst(pen, seconds, start):
    """Eight short lines that leave the object and are gone. One trim per line, no particles."""
    groups = []
    for k in range(8):
        angle = math.radians(22.5 + 45 * k)
        ends = [[MIDDLE[0] + math.cos(angle) * d, MIDDLE[1] + math.sin(angle) * d] for d in (88, 112)]
        line = {"ty": "sh", "ks": still({"v": [[r(v) for v in e] for e in ends], "i": [[0, 0]] * 2, "o": [[0, 0]] * 2, "c": False})}
        trim = {"ty": "tm", "o": still(0), "m": 1,
                "e": moving((start, 0, OUT), (start + 0.26, 100)), "s": moving((start + 0.06, 0), (start + 0.36, 100))}
        groups.append(pen.group([line, trim, pen.stroke(("accent", "brand")[k % 2], 1.7)]))
    visible = moving((start, 0), (start + 0.02, 100), (start + 0.28, 100), (start + 0.36, 0))
    return layer(groups, seconds, opacity=visible)


def twinkle(pen, seconds, x, y, start):
    star = pen.part(f"g M{x} {y - 3.6}Q{x + .7} {y - .7} {x + 3.6} {y}Q{x + .7} {y + .7} {x} {y + 3.6}Q{x - .7} {y + .7} {x - 3.6} {y}Q{x - .7} {y - .7} {x} {y - 3.6}Z|accent")
    grow = moving((0, [0, 0]), (start, [0, 0]), (start + 0.5, [100, 100]), (start + 1.1, [0, 0]), (seconds, [0, 0]))
    return layer(star, seconds, anchor=at(x, y), scale=grow)


def welcome(pen, item):
    t = 1.2
    return t, [burst(pen, t, 0.16), layer(pen.parts(item, blink=blink(0.72)), t, anchor=FOOT, scale=arrive())]


def success(pen, item):
    t = 1.1
    tick = moving((0.34, 0, OUT), (0.6, 100))
    # The badge takes the colour the object uses less, and sits a little outside, so a face stays visible.
    area = " ".join(item)
    role = "b" if len(re.findall(r"[ |]a\b", area)) >= len(re.findall(r"[ |]b\b", area)) else "a"
    badge = pen.part(f"d 30.6 29.4 7.8 {role}") + pen.part("l M27.1 29.4L29.5 31.8L34.1 27|2.4", draw=tick)
    return t, [
        layer(badge, t, anchor=BADGE, position=[BADGE[0] + 14, BADGE[1] + 12], scale=land(0.2)),
        burst(pen, t, 0.3),
        layer(pen.parts(item), t, anchor=FOOT, scale=arrive()),
    ]


def empty(pen, item):
    t = 4
    sway = moving((0, -2.5), (2, 2.5), (4, -2.5))
    return t, [twinkle(pen, t, 37, 4, 0.5), twinkle(pen, t, 2, 10, 2.1),
               layer(pen.parts(item, blink=blink(1.2, 2.9)), t, anchor=FOOT, rotation=sway)]


def waiting(pen, item):
    t = 1.6
    bob = moving((0, [FOOT[0], FOOT[1] - 14]), (0.8, [FOOT[0], FOOT[1] - 22]), (1.6, [FOOT[0], FOOT[1] - 14]))
    dots = []
    for k in range(3):
        s = 0.2 + k * 0.2
        pulse = moving((0, 35), (s, 35), (s + 0.25, 100), (s + 0.6, 35), (t, 35))
        dots.append(layer(pen.part(f"o {13 + 7 * k} 43 2 brand"), t, opacity=pulse))
    return t, dots + [layer(pen.parts(item), t, anchor=FOOT, position=bob)]


def crossed(pen, t, start):
    """The cross lands, stays to be read, and leaves before the loop closes."""
    scale = moving((0, [0, 0]), (start, [0, 0], OUT), (start + 0.2, [116, 116]), (start + 0.34, [100, 100]), (t - 0.25, [100, 100]), (t, [0, 0]))
    return layer(pen.part("n"), t, anchor=BADGE, scale=scale)


def offline(pen, item):
    t, arcs = 3, []
    for k, part in enumerate(SIGNAL):
        s = 0.15 + (2 - k) * 0.22
        seek = moving((0, 25), (s, 25), (s + 0.2, 100), (s + 0.5, 45), (s + 0.75, 100), (t - 0.3, 100), (t, 25))
        arcs.append(layer(pen.parts(part), t, opacity=seek))
    return t, [crossed(pen, t, 1.3)] + arcs


def server(pen, item):
    t = 3
    alarm = moving((0, 100), (0.35, 20), (0.7, 100), (1.05, 20), (1.4, 100), (t, 100))
    return t, [crossed(pen, t, 1.1), layer(pen.part("o 11.4 12.2 2 danger"), t, opacity=alarm),
               layer(pen.parts(SERVER), t)]


MOMENTS = {"welcome": welcome, "success": success, "empty": empty, "waiting": waiting, "offline": offline, "server": server}


def load_icons(path):
    """The drawings of a drawn-icons.js or a drawn_icon.dart, formatted on one line or on many."""
    with open(path, encoding="utf-8") as file:
        source = file.read()
    found = re.search(r"\bdrawings = [^{]*\{(.*?)\n\};", source, re.S)
    if not found:
        raise SystemExit(f"No `drawings = {{ ... }};` in {path}")
    block = re.sub(r"^\s*//.*$", "", found.group(1), flags=re.M)
    text = r"(?:'[^']*'|\"[^\"]*\")"
    icons = {}
    for name, parts in re.findall(rf"['\"]?(\w+)['\"]?\s*:\s*\[((?:\s*{text}\s*,?)*)\s*\]", block):
        # Two strings with nothing between them are one string that Dart's formatter split.
        runs = re.findall(rf"{text}(?:\s+{text})*", parts)
        icons[name] = ["".join(piece[1:-1] for piece in re.findall(text, run)) for run in runs]
    return icons


def load_palette(path):
    with open(path, encoding="utf-8") as file:
        source = file.read()
    if not path.endswith(".dart"):
        return json.loads(source)
    sets = []
    for body in re.findall(r"DrawnIconColors\(((?:[^()]|\([^()]*\))*)\)", source):
        colors = {role: f"#{code}" for role, code in re.findall(r"(\w+):\s*(?:const\s+)?Color\(0x[fF]{2}([0-9a-fA-F]{6})\)", body)}
        if "surface" in colors:
            sets.append(colors)
    if len(sets) != 2:
        raise SystemExit(f"Expected two DrawnIconColors with Color(0xFF......) values in {path}, light and dark, and found "
                         f"{len(sets)}. Use a JSON palette if the colours are built another way.")
    dark, light = sorted(sets, key=lambda colors: sum(int(colors["surface"][i:i + 2], 16) for i in (1, 3, 5)))
    return {"light": light, "dark": dark}


def main():
    args = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    args.add_argument("moment", choices=[*MOMENTS, "all"])
    args.add_argument("--object", default="box", help="a drawing in the icon family; use the product's own")
    args.add_argument("--icons", default=ICONS, help="the drawn-icons.js or drawn_icon.dart to read")
    args.add_argument("--palette", help="JSON, or the Dart file with both DrawnIconColors")
    args.add_argument("--out", default=".")
    args = args.parse_args()

    icons = load_icons(args.icons)
    if args.object not in icons:
        raise SystemExit(f'No drawing called "{args.object}". There are: {", ".join(icons)}')
    palette = PALETTE
    if args.palette:
        given = load_palette(args.palette)
        palette = {mode: {**PALETTE[mode], **given.get(mode, {})} for mode in PALETTE}
    os.makedirs(args.out, exist_ok=True)
    for name in MOMENTS if args.moment == "all" else [args.moment]:
        for mode, colors in palette.items():
            seconds, layers = MOMENTS[name](Pen(colors), icons[args.object])
            file = {"v": "5.7.4", "fr": FPS, "ip": 0, "op": r(seconds * FPS), "w": SIZE, "h": SIZE, "ddd": 0, "assets": [],
                    "layers": [{"ind": i + 1, **one} for i, one in enumerate(layers)]}
            path = os.path.join(args.out, f"{name}_{mode}.json")
            with open(path, "w", encoding="utf-8") as out:
                json.dump(file, out, separators=(",", ":"))
            print(f"{path}  {os.path.getsize(path) / 1024:.1f} KB  {seconds:g} s")


if __name__ == "__main__":
    main()
