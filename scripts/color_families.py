#!/usr/bin/env python3
"""Count the colour families on each captured screen, and over the whole app.

    python3 color_families.py shots/*.png             flags more than 3 on a screen, and two large ones that fight
    python3 color_families.py --max 5 shots/*.png     another limit

A family is everything within about 20 degrees of one hue: a deep plum, its button and its pale tint are one. Greys,
black and white are none. A clear colour counts from 0.5% of the screen, a faint one (a tinted page) from 15%. Two
families fight when each covers 20% or more and they are over 90 degrees apart on the colour circle.

It can't tell a photo, a map or a red error from decoration: capture the normal state, and judge those yourself. Exits 1
when a screen is flagged, 2 when one can't be read. Standard library only: 8-bit PNG, not interlaced.
"""
import argparse
import collections
import math
import struct
import sys
import zlib

from empty_space import read_rows

CLEAR, FAINT = 0.045, 0.016           # OKLCH chroma
CLEAR_SHARE, FAINT_SHARE = 0.005, 0.15
STEP, REACH = 5, 4                    # degrees in one slot, slots on each side of a family's middle
NAMES = [(12, 'pink-red'), (38, 'red'), (62, 'orange'), (88, 'amber'), (112, 'yellow'), (135, 'lime'), (165, 'green'),
         (205, 'teal'), (245, 'sky'), (278, 'blue'), (310, 'violet'), (340, 'purple'), (361, 'pink')]


def oklch(rgb):
    r, g, b = (c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in (v / 255 for v in rgb))
    long = math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
    medium = math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
    short = math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
    across = 1.9779984951 * long - 2.4285922050 * medium + 0.4505937099 * short
    along = 0.0259040371 * long + 0.7827717662 * medium - 0.8086757660 * short
    return math.hypot(across, along), math.degrees(math.atan2(along, across)) % 360


def slots(path):
    """Share of the screen in each slot of the hue circle: (clear, faint)."""
    colours = collections.Counter()
    for index, (channels, row) in enumerate(read_rows(path)):
        if index % 4 == 0:            # one pixel in sixteen is plenty
            for at in range(0, len(row), channels * 4):
                colours[tuple(row[at:at + 3]) if channels > 2 else (row[at],) * 3] += 1
    clear, faint = [0.0] * (360 // STEP), [0.0] * (360 // STEP)
    total = sum(colours.values())
    for rgb, count in colours.items():
        chroma, hue = oklch(rgb)
        if chroma >= FAINT:
            (clear if chroma >= CLEAR else faint)[int(hue // STEP) % len(clear)] += count / total
    return clear, faint


def families(clear, faint):
    clear, faint, found = clear[:], faint[:], []
    around = lambda middle: [(middle + step) % len(clear) for step in range(-REACH, REACH + 1)]
    while True:
        best = max(range(len(clear)), key=lambda m: sum(clear[i] + faint[i] for i in around(m)))
        strong, weak = sum(clear[i] for i in around(best)), sum(faint[i] for i in around(best))
        if strong + weak < CLEAR_SHARE:
            return found
        if strong >= CLEAR_SHARE or weak >= FAINT_SHARE:
            found.append((best * STEP, strong + weak))
        for i in around(best):
            clear[i] = faint[i] = 0


def name(hue):
    return next(word for end, word in NAMES if hue < end)


def fight(found):
    large = [hue for hue, share in found if share >= 0.2]
    return any(min(abs(a - b), 360 - abs(a - b)) > 90 for a in large for b in large)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('screens', nargs='+')
    parser.add_argument('--max', type=int, default=3, help='families allowed on one screen')
    options = parser.parse_args()
    flagged, everything = False, []
    for path in options.screens:
        try:
            shares = slots(path)
        except (OSError, ValueError, IndexError, struct.error, zlib.error) as error:
            print(f'{path}: {error}', file=sys.stderr)
            sys.exit(2)
        everything.append(shares)
        found = families(*shares)
        why = [f'more than {options.max}'] * (len(found) > options.max) + ['two large ones fight'] * fight(found)
        flagged = flagged or bool(why)
        listed = ', '.join(f'{name(hue)} {share:.0%}' if share >= 0.01 else f'{name(hue)} <1%' for hue, share in found)
        print(f"{'LOOK' if why else 'ok':5}{len(found)}  {path}  {listed or 'no colour'}{'  <- ' + '; '.join(why) if why else ''}")
    if len(everything) > 1:
        # The screen that has most of a colour speaks for it, so one that lives on a single screen is counted too.
        most = [[max(screen[kind][i] for screen in everything) for i in range(360 // STEP)] for kind in (0, 1)]
        found = families(*most)
        print(f'\nAll the screens together: {len(found)} ({", ".join(name(hue) for hue, _ in found)})')
    sys.exit(1 if flagged else 0)


if __name__ == '__main__':
    main()
