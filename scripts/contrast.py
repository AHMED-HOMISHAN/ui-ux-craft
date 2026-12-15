#!/usr/bin/env python3
"""Compute WCAG contrast instead of guessing it.

  contrast.py '#86651F' '#FFFFFF'            one pair
  contrast.py '#1E212B@60' '#FFFFFF'         foreground at 60% opacity over the background
  contrast.py --suggest 4.5 '#BC963F' '#FFF' nearest shade of the same hue that passes
  contrast.py --list pairs.txt               a whole palette, one pair a line:
                                                 button text, light   #FFFFFF  #1D4677
                                                 field border, light  #7A8AA0  #FFFFFF  3
                                             The last number is the minimum, 4.5 when it is missing.
                                             Exit code 1 if any pair fails.
"""
import colorsys
import re
import sys


def parse(value):
    match = re.fullmatch(r'#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})(?:@(\d{1,3}))?', value.strip())
    if not match:
        sys.exit(f'Not a colour: {value!r}. Use #RGB, #RRGGBB or #RRGGBB@opacity.')
    digits = match.group(1)
    if len(digits) == 3:
        digits = ''.join(c * 2 for c in digits)
    alpha = int(match.group(2) or 100) / 100
    if alpha > 1:
        sys.exit(f'Opacity is 0 to 100: {value!r}')
    return tuple(int(digits[i:i + 2], 16) for i in (0, 2, 4)), alpha


def luminance(rgb):
    channels = [c / 255 for c in rgb]
    linear = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]


def ratio(a, b):
    high, low = sorted((luminance(a), luminance(b)), reverse=True)
    return (high + 0.05) / (low + 0.05)


def over(foreground, alpha, background):
    return tuple(round(f * alpha + b * (1 - alpha)) for f, b in zip(foreground, background))


def to_hex(rgb):
    return '#' + ''.join(f'{c:02X}' for c in rgb)


def suggest(foreground, background, target):
    h, l, s = colorsys.rgb_to_hls(*(c / 255 for c in foreground))
    candidates = []
    for step in range(0, 1001):
        lightness = step / 1000
        rgb = tuple(round(c * 255) for c in colorsys.hls_to_rgb(h, lightness, s))
        if ratio(rgb, background) >= target:
            candidates.append((abs(lightness - l), rgb))
    return min(candidates)[1] if candidates else None


def check_list(path):
    failed = 0
    with open(path, encoding='utf-8') as file:
        for line in file:
            if not line.strip() or line.lstrip().startswith('//'):
                continue
            found = re.fullmatch(r'\s*(.*?)\s*(#[0-9a-fA-F]+(?:@\d+)?)\s+(#[0-9a-fA-F]+)(?:\s+([\d.]+))?\s*', line)
            if not found:
                sys.exit(f'Not a pair: {line.strip()!r}')
            name, front, back, minimum = found.groups()
            minimum = float(minimum or 4.5)
            (foreground, alpha), (background, _) = parse(front), parse(back)
            value = ratio(over(foreground, alpha, background), background)
            passed = value >= minimum
            failed += not passed
            shade = None if passed else suggest(foreground, background, minimum)
            advice = f'   nearest: {to_hex(shade)}' if shade else ''
            print(f"{'PASS' if passed else 'FAIL'}  {int(value * 100) / 100:5.2f}  (needs {minimum:g})  {name}{advice}")
    print(f'{failed} failed' if failed else 'All pass')
    sys.exit(1 if failed else 0)


def main(args):
    target = None
    if args[:1] == ['--list'] and len(args) == 2:
        check_list(args[1])
    if args[:1] == ['--suggest']:
        if len(args) < 2:
            sys.exit(__doc__)
        target, args = float(args[1]), args[2:]
    if len(args) != 2:
        sys.exit(__doc__)
    (foreground, alpha), (background, background_alpha) = parse(args[0]), parse(args[1])
    if background_alpha != 1:
        sys.exit('The background must be opaque: flatten it onto what is behind it first.')
    foreground = over(foreground, alpha, background)
    value = ratio(foreground, background)
    print(f'{to_hex(foreground)} on {to_hex(background)}: {int(value * 100) / 100:.2f}:1')
    for name, minimum in (('body text', 4.5), ('large text, icons, borders of controls', 3.0)):
        print(f"  {'PASS' if value >= minimum else 'FAIL'}  {name} ({minimum}:1)")
    if target:
        shade = suggest(foreground, background, target)
        print(f'  nearest passing shade for {target}:1: {to_hex(shade)} ({ratio(shade, background):.2f}:1)'
              if shade else f'  no shade of this hue reaches {target}:1 on this background')


if __name__ == '__main__':
    main(sys.argv[1:])
