# Tests of the ready parts

For whoever changes this skill. A project that uses it doesn't need this folder.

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
