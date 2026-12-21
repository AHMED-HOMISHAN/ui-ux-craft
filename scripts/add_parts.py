#!/usr/bin/env python3
"""Copy the ready parts for one framework into a project, in one flat folder where their imports work.

  python3 scripts/add_parts.py react         src/components/craft
  python3 scripts/add_parts.py react         src/components/craft --tailwind    also tailwind.css (Tailwind 4)
  python3 scripts/add_parts.py html          assets/craft                       no framework: classes and one script
  python3 scripts/add_parts.py react-native  src/ui/craft
  python3 scripts/add_parts.py flutter       lib/ui/craft
  python3 scripts/add_parts.py swiftui       App/Craft

Frameworks: html react vue svelte angular react-native flutter swiftui. Anything else that renders HTML takes html.
A file that already exists is never replaced: it is listed, and the exit code is 1. --moment adds the Lottie player.
"""
import argparse
import shutil
import sys
from pathlib import Path

ASSETS = Path(__file__).resolve().parent.parent / 'assets'
ICONS = ['drawn-icons.js', 'drawn-icons.d.ts', 'accent-icons.js', 'accent-icons.d.ts']
WEB = ['ui-craft.css', 'tokens.css', 'parts.css', 'field-attention.css', 'field-attention.js', 'field-attention.d.ts',
       'sheet.js', 'sheet.d.ts', *ICONS]
MOMENT = ['moment.js', 'moment.d.ts', 'lottie_light.min.js', 'lottie-web-LICENSE.txt']
FLUTTER = ['pressable', 'choice_tile', 'message_sheet', 'field_attention', 'drawn_icon', 'accent_icon', 'app_feedback']
WEB_FRAMEWORKS = ['html', 'react', 'vue', 'svelte', 'angular']


def files_for(framework: str, tailwind: bool, moment: bool) -> list[Path]:
    if framework == 'flutter':
        return [ASSETS / 'flutter' / f'{name}.dart' for name in FLUTTER]
    own = [] if framework == 'html' else sorted(f for f in (ASSETS / framework).iterdir() if f.is_file())
    if framework == 'swiftui':
        return own
    if framework == 'react-native':
        return own + [ASSETS / 'web' / name for name in ICONS]
    shared = WEB + (['tailwind.css'] if tailwind else []) + (MOMENT if moment else [])
    return own + [ASSETS / 'web' / name for name in shared]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('framework', choices=[*WEB_FRAMEWORKS, 'react-native', 'flutter', 'swiftui'])
    parser.add_argument('folder', type=Path)
    parser.add_argument('--tailwind', action='store_true')
    parser.add_argument('--moment', action='store_true')
    args = parser.parse_args()
    if args.framework not in WEB_FRAMEWORKS and (args.tailwind or args.moment):
        parser.error('--tailwind and --moment are for the web')

    args.folder.mkdir(parents=True, exist_ok=True)
    kept = []
    for source in files_for(args.framework, args.tailwind, args.moment):
        target = args.folder / source.name
        if target.exists():
            kept.append(target)
            continue
        shutil.copyfile(source, target)
        print(f'added  {target}')
    for target in kept:
        print(f'kept   {target}  (already there, not replaced)')
    return 1 if kept else 0


if __name__ == '__main__':
    sys.exit(main())
