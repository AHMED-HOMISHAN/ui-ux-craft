#!/usr/bin/env python3
"""Check the skill's own text: every link opens, every "§ n" beside a link exists there, and the description fits.

    python3 tests/check_docs.py

Exits 1 and names the line when something is wrong. Standard library only.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
LINK = re.compile(r'\]\(([^)#\s]+)(?:#[^)]*)?\)((?:,? ?(?:and |to |–)?§ ?\d+(?:[–-]\d+)?)*)')
DESCRIPTION_LIMIT = 1024


def sections(path):
    return set(re.findall(r'^## (\d+)\.', path.read_text(), re.M))


def without_code(text):
    """Blanks fenced code and inline code, keeping the line numbers."""
    text = re.sub(r'```.*?```', lambda match: '\n' * match.group().count('\n'), text, flags=re.S)
    return re.sub(r'`[^`\n]*`', '', text)


def faults():
    files = [ROOT / 'SKILL.md', ROOT / 'README.md', *sorted((ROOT / 'references').rglob('*.md')), ROOT / 'tests/README.md']
    for file in files:
        for number, line in enumerate(without_code(file.read_text()).split('\n'), 1):
            where = f'{file.relative_to(ROOT)}:{number}'
            for target, marks in LINK.findall(line):
                if re.match(r'[a-z]+:', target):
                    continue
                path = (file.parent / target).resolve()
                if not path.exists():
                    yield f'{where}: no file {target}'
                elif path.suffix == '.md':
                    for wanted in re.findall(r'\d+', marks):
                        if wanted not in sections(path):
                            yield f'{where}: {target} has no §{wanted}'
    head = (ROOT / 'SKILL.md').read_text().split('---')[1]
    words = re.search(r'description: >\n(.*?)\n\w+:', head, re.S)
    length = len(' '.join(words.group(1).split())) if words else 0
    if not 0 < length <= DESCRIPTION_LIMIT:
        yield f'SKILL.md: the description has {length} characters, the limit is {DESCRIPTION_LIMIT}'


if __name__ == '__main__':
    found = list(faults())
    print('\n'.join(found) or 'links, sections and description are fine')
    sys.exit(1 if found else 0)
