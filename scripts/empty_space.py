#!/usr/bin/env python3
"""Measure the largest empty band of a screenshot: how much of the screen's height says nothing.

    python3 empty_space.py shots/*.png              prints each screen's largest band
    python3 empty_space.py --max 15 shots/*.png     exits 1 when a band is taller than 15% (the default)

Exits 2 when an image can't be read: a screen that was not measured has not passed.

A row is empty when every pixel in it has the page's one colour, and a band is a run of such rows. Space inside a card
is not counted, and neither is space inside a picture. Use phone captures at the normal
text size, of the visible screen (not the whole scrolled page). Standard library only: 8-bit PNG, not interlaced.
"""
import argparse
import struct
import sys
import zlib

TOLERANCE = 3


def read_rows(path):
    """Yields each row of an 8-bit PNG as bytes, with its channel count, and returns nothing else."""
    with open(path, 'rb') as file:
        data = file.read()
    if data[:8] != b'\x89PNG\r\n\x1a\n':
        raise ValueError('not a PNG')
    position, packed, header = 8, b'', None
    while position < len(data):
        length, kind = struct.unpack('>I4s', data[position:position + 8])
        body = data[position + 8:position + 8 + length]
        if kind == b'IHDR':
            header = struct.unpack('>IIBBBBB', body)
        elif kind == b'IDAT':
            packed += body
        position += 12 + length
    if header is None or not packed:
        raise ValueError('a damaged PNG')
    width, height, depth, colour, _, _, interlaced = header
    if depth != 8 or interlaced or colour not in (0, 2, 4, 6):
        raise ValueError('needs an 8-bit PNG without a palette or interlacing')
    channels = {0: 1, 2: 3, 4: 2, 6: 4}[colour]
    stride = width * channels
    raw = zlib.decompress(packed)
    previous = bytearray(stride)
    for index in range(height):
        start = index * (stride + 1)
        method, row = raw[start], bytearray(raw[start + 1:start + 1 + stride])
        if method == 2:
            row = bytearray((a + b) & 255 for a, b in zip(row, previous))
        elif method:
            for i in range(stride):
                left = row[i - channels] if i >= channels else 0
                up = previous[i]
                if method == 1:
                    row[i] = (row[i] + left) & 255
                elif method == 3:
                    row[i] = (row[i] + (left + up) // 2) & 255
                else:
                    corner = previous[i - channels] if i >= channels else 0
                    guess = left + up - corner
                    by_left, by_up, by_corner = abs(guess - left), abs(guess - up), abs(guess - corner)
                    near = left if by_left <= by_up and by_left <= by_corner else up if by_up <= by_corner else corner
                    row[i] = (row[i] + near) & 255
        yield channels, row
        previous = row


def largest_band(path):
    """(start, length, height) of the tallest run of empty rows."""
    best, start, colour, index = (0, 0), None, None, -1
    for index, (channels, row) in enumerate(read_rows(path)):
        parts = [row[c::channels] for c in range(min(channels, 3))]
        is_flat = all(max(part) - min(part) <= TOLERANCE for part in parts)
        here = tuple(part[0] for part in parts)
        is_same = colour is not None and all(abs(a - b) <= TOLERANCE for a, b in zip(here, colour))
        if not is_flat:
            start = colour = None
        elif start is None or not is_same:
            start, colour = index, here
        if start is not None and index - start + 1 > best[1]:
            best = (start, index - start + 1)
    return (*best, index + 1)


def main():
    parser = argparse.ArgumentParser(description='Largest empty band of each screenshot.')
    parser.add_argument('images', nargs='+')
    parser.add_argument('--max', type=float, default=15, help='percent of the height (default 15)')
    options = parser.parse_args()
    failed = unread = 0
    for path in options.images:
        try:
            start, length, height = largest_band(path)
        except (OSError, ValueError, IndexError, struct.error, zlib.error) as error:
            print(f'UNREAD {path}: {error}')
            unread += 1
            continue
        share = 100 * length / height
        is_bad = share > options.max
        failed += is_bad
        print(f"{'EMPTY' if is_bad else 'ok   '}  {share:4.0f}%  from {100 * start / height:3.0f}% down  {path}")
    sys.exit(2 if unread else 1 if failed else 0)


if __name__ == '__main__':
    main()
