#!/usr/bin/env python3
"""Text sizes for one font, measured from the font file.

Two families at "14" are not the same size to the eye: the body of an Arabic letter takes 29% of the size
in one family and 51% in another. This measures the letters and scales the roles in references/type-scale.md
so that every family looks as large as the scale intends.

    python3 scripts/font_scale.py Cairo.ttf                  Arabic if the font has it, else Latin
    python3 scripts/font_scale.py Cairo.ttf --script latin
    python3 scripts/font_scale.py a.ttf b.ttf --compare      one line per font

Needs fonttools (pip install fonttools). Reads .ttf, .otf and the first face of a .ttc; .woff2 also needs brotli.
"""
import argparse
import os
import sys

try:
    from fontTools.pens.boundsPen import BoundsPen
    from fontTools.ttLib import TTFont, TTLibError
except ImportError:
    sys.exit("This script needs fonttools: pip install fonttools")

# role: (size, share of the correction it takes, smallest allowed, line height kind)
ROLES = {
    "display": (24, 1, 20, "heading"),
    "headline": (20, 1, 17, "heading"),
    "title": (16, 1, 14.5, "heading"),
    "body": (14, 1, 13, "body"),
    "body small": (13, 1, 12, "body"),
    "label": (13, 1, 12, "compact"),
    "caption": (11.5, 1, 11.5, "compact"),
}
# What the scale was tuned on: 0.6 x letter body + 0.4 x tall letters.
REFERENCE = {"arabic": 0.533, "latin": 0.594}


def measure(path, script):
    try:
        font = TTFont(path, fontNumber=0)  # the first face of a .ttc collection
    except ImportError:
        sys.exit(f"{path}: reading .woff2 also needs brotli: pip install brotli")
    except (OSError, TTLibError) as error:
        sys.exit(f"{path}: {error}")
    units, cmap = font["head"].unitsPerEm, font.getBestCmap()
    regular = {"wght": 400} if "fvar" in font else None
    glyphs = font.getGlyphSet(location=regular) if regular else font.getGlyphSet()

    def edge(char, index):
        if ord(char) not in cmap:
            return None
        pen = BoundsPen(glyphs)
        glyphs[cmap[ord(char)]].draw(pen)
        return pen.bounds[index] / units if pen.bounds else None

    script = script or ("arabic" if ord("و") in cmap else "latin")
    body, tall, high, low = ("وص", "ا", "أ", "جيع") if script == "arabic" else ("xo", "H", "Hl", "gpy")
    tops = [edge(c, 3) for c in body]
    if None in tops or edge(tall, 3) is None:
        sys.exit(f"{path}: no {script} letters in this font")
    letter = sum(tops) / len(tops)
    top = max(v for v in (edge(c, 3) for c in high + tall) if v is not None)
    bottom = min(v for v in (edge(c, 1) for c in low) if v is not None)
    seen = 0.6 * letter + 0.4 * edge(tall, 3)
    # 70% of the difference: the full correction overshoots, because wide and dark letters also look larger.
    factor = min(1.15, max(0.85, (REFERENCE[script] / seen) ** 0.7))
    reach = top - bottom  # the least line height at which two lines cannot touch

    def between(low_limit, value, high_limit):
        return round(min(high_limit, max(low_limit, value)), 2)

    if script == "arabic":
        lines = {"heading": between(1.25, reach, 1.5), "compact": between(1.35, reach + 0.1, 1.6), "body": between(1.5, reach + 0.28, 1.85)}
    else:
        lines = {"heading": between(1.1, reach + 0.2, 1.3), "compact": between(1.3, reach + 0.35, 1.45), "body": between(1.45, reach + 0.55, 1.65)}
    return script, letter, factor, lines


def size(role, factor):
    base, share, floor, _ = ROLES[role]
    return max(floor, round(base * (1 + (factor - 1) * share) * 2) / 2)


def main():
    args = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    args.add_argument("fonts", nargs="+")
    args.add_argument("--script", choices=["arabic", "latin"])
    args.add_argument("--compare", action="store_true", help="one line per font")
    args = args.parse_args()
    for path in args.fonts:
        script, letter, factor, lines = measure(path, args.script)
        name = os.path.splitext(os.path.basename(path))[0]
        if args.compare:
            sizes = " / ".join(f"{size(r, factor):g}" for r in ROLES)
            print(f"{name:24} {script:7} letter {letter:.2f}  x{factor:.2f}  {sizes}   lines {lines['heading']} / {lines['body']}")
            continue
        print(f"{name} ({script}): letter body {letter:.2f} of the size, so sizes x{factor:.2f}\n")
        print(f"{'role':12}{'size':>6}{'rem':>9}{'line height':>13}")
        for role in ROLES:
            value = size(role, factor)
            print(f"{role:12}{value:>6g}{value / 16:>9.4g}{lines[ROLES[role][3]]:>13}")
        print("\nCheck it with the product's own sentences: numbers get close, the eye decides.")


if __name__ == "__main__":
    main()
