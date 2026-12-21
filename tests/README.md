# Tests of the ready parts

For whoever changes this skill. A project that uses it doesn't need this folder.

**The text.** `python3 tests/check_docs.py`: every link opens, every "§ n" exists, and the description fits its limit.

**A rule has one home.** Before writing one, look here, put it there, and link from everywhere else:

| Rule | Home |
| --- | --- |
| Contrast, targets, names, focus, system settings | `accessibility.md` |
| Page, steps, borders, weights, the look of "selected", pictures | `surfaces.md` |
| What a product may change, and the floor | `identity.md` §7, §8 |
| How many colours, and which has which job | `identity.md` §6 |
| Text sizes and line heights | `type-scale.md` |
| Required, rejected, shake or pulse, sent once | `validation.md` |
| Questions from the bottom, every control | `components.md` |
| Press, gestures, interruption, depth | `ui-craft.md` |
| Times, entrances, reduced motion, smoothness | `motion.md` |
| Haptics, sound, states and their icons | `feedback.md` |
| Price before commitment, receipts, what each screen holds | `screen-recipes.md` |

`SKILL.md` and `design-review.md` may name a rule in a line, because they are read alone.

**Accented line icons.** The web suite first checks the 55 names and 11 tab states against Flutter and TypeScript. Run `node icons.mjs` in `tests/web-parts/` for just the icon checks. Chrome renders both palettes, muted and high-contrast icons, and both tab shapes. The cancellation sheet exercises each framework component.

**The web frameworks and React Native.** One form, written once in each framework from the parts in `assets/`, built for
production and put through the same checks in Chrome: the required marks, an empty submit, one signal on the first error,
fixing it, choosing by mouse and by keyboard, the message sheet and every way to leave it, reduced motion, light and dark,
Arabic at 360 px, and axe.

```bash
cd tests/web-parts
npm install            # about 600 MB, removed again with: git clean -fdX .
npm test               # or: npm test react vue
npm run types          # after a full npm test, which copies the parts in
```

It needs Node 22, Python 3 and Google Chrome. Then **look at `shots/`**: a green run doesn't see an ugly screen.
React Native is drawn by `react-native-web` and type-checked against the real package; that says nothing about a phone's
keyboard, haptics or speed.

**SwiftUI.** With Xcode:

```bash
xcrun swiftc -typecheck -parse-as-library -swift-version 6 -sdk "$(xcrun --sdk iphonesimulator --show-sdk-path)" \
  -target arm64-apple-ios17.0-simulator assets/swiftui/CraftParts.swift tests/swiftui/Example.swift
```

**Flutter.** The tests beside the parts in `assets/flutter/` run inside any Flutter project.
