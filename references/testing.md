# Writing the tests and screenshots

Examples in Flutter first, then the equivalents on the web, iOS and Android. The principles are the same
everywhere: target the right element, assert before/after/opposite, capture light and dark in each
direction, and know why a golden changed before updating it.

## 1. Finding the right element (Flutter)

```dart
// Wrong: the first filled heart may be the tab-bar icon; the test passes and proves nothing.
await t.tap(find.byIcon(Icons.favorite).first);

// Right: by type and state.
final saved = find.byWidgetPredicate((w) => w is FavoriteButton && w.on);
await t.tap(saved.first);

// Inside a specific region.
find.descendant(of: find.byType(FeatureGrid), matching: find.text('Offers'));
```

- **Start from a known state:** if the test data starts empty, create the state in the test (save, then remove) or pass seed data.
- **Assert both sides:** `expect(saved, findsOneWidget)` before the action, `findsNothing` after, then the opposite.
- **An element under a floating bar:** `Scrollable.ensureVisible(t.element(f), alignment: 0.5)`, settle, then tap. Never a fixed `drag`.
- **Double submit:** `await t.tap(btn); await t.tap(btn);` then assert the repository received one request.
- **Timed toasts:** pump their full duration before the test ends, or it fails on a pending timer.
- **Both directions:** wrap in `Directionality(textDirection: TextDirection.rtl)` (or boot the app with the RTL locale) and run the behaviour test again.

## 2. Accessibility (Flutter)

```dart
final handle = tester.ensureSemantics();
expect(tester.getSemantics(find.byType(SwipeToConfirm)).label, 'Mark as delivered');
tester.semantics.tap(find.semantics.byLabel('Mark as delivered')); // the screen reader can activate a swipe
handle.dispose();
```

- `Semantics(button: true, label: ...)` on every icon button, `liveRegion: true` on transient messages.
- `MediaQuery.disableAnimationsOf(context)` drives reduced motion: zero duration, no springs.
- `MediaQuery.withClampedTextScaling` at the root if the app clamps; test at the maximum.
- `meetsGuideline(androidTapTargetGuideline)`, `iOSTapTargetGuideline`, `textContrastGuideline` and `labeledTapTargetGuideline` in widget tests. The contrast one fails falsely on a row cut in half by a fixed bar: give that test a viewport tall enough for the whole page.

## 3. Goldens (screenshots)

- **Light and dark for every changed screen,** and RTL/LTR for each shipped direction, at a fixed phone size, fonts loaded, motion reduced, images precached before capture.
- **No device is needed to see a screen.** Copy [screen_shots.dart](../assets/flutter/screen_shots.dart) into `test/`: it loads the app's fonts (or every letter is a box and every size is wrong), sets a phone with its notch and text size, waits for images, and writes what is on screen to a PNG with real shadows.

  ```dart
  for (final (size, scale) in const [(Size(390, 844), 1.0), (Size(360, 640), 1.0), (Size(390, 844), 2.0)]) {
    testWidgets('home $size $scale', (tester) async {
      tester.usePhone(size: size, textScale: scale);
      await tester.pumpWidget(const App());
      await tester.pumpAndSettle();
      await tester.shoot('shots/home_${size.width.toInt()}_$scale.png');
    });
  }
  ```
- **Photograph what passes too:** a toast, a button while it sends, a message sheet, a menu. They are on screen for a second, so nobody reviews them, and a toast is where a missing font shows as boxes.
- **`pumpAndSettle` waits for frames, not for time.** It returns while a fake repository is still in its `Future.delayed`, and the picture shows the skeleton. Pump the delay first: `await tester.pump(fakeDelay)`, then settle.
- **A small phone has small insets.** `usePhone` assumes a notch and a gesture bar; for 360 × 640 pass `safeArea: EdgeInsets.only(top: 24)`, or the screen is judged in less room than it has.
- **The pictures tell one story.** Take the confirmation, the list, the details and the cancel sheet from the same booking, walked through in one run, **before** the run changes its date: a ticket photographed before "Change the time" and a home screen after it show two dates. With separate sample data they show two numbers for what looks like one booking, and the reviewer reports a bug that isn't there, or misses one that is. Assert it as well: the number on the confirmation is the number in the details.
- **Web: measure overflow against the width you set** (`scrollWidth > 390`), not against `innerWidth`. A mobile viewport grows with what overflows, so the comparison with `innerWidth` is always fine. In RTL the page overflows at the left.
- **A picture is not a test.** It fails only on an overflow or an exception, so behaviour still needs its own assertions. To trust one, break the code on purpose and see it fail.
- **Open the image** after generating it and look at it.
- **Before `--update-goldens`, open `test/failures/<name>_maskedDiff.png`.** If the difference is in a screen you didn't touch, don't update it; report it.
- **Update only your files:** `flutter test --update-goldens test/<file>_test.dart`.
- **A golden's name matches its location.** A behaviour test that starts with a golden comparison uses that screen's own golden, or boots the app without comparing.
- **A flaky golden** (fails alone and passes with others, or the reverse): regenerate by running its file alone, then run it twice.
- **Clear the failures folder** (`test/failures/`) after fixing, so it doesn't linger among changed files.

## 4. Full run

```bash
df -h /                                            # disk space before a long run
dart analyze                                       # clean; infos count
dart format --output=none --set-exit-if-changed <your files>
flutter test --reporter expanded > log.txt 2>&1    # to a file: pipes through sort buffer until the end
grep -E "\[E\]$" log.txt | sort -u                 # failing tests by name
flutter build apk --config-only && (cd android && ./gradlew :app:processDebugMainManifest)   # if the platform was touched
```

- A failure in a file you didn't touch: check the diff image and the file's modification time (`git status`, `stat`) before attributing it to yourself or anyone else.
- `No space left on device` fails tests randomly: rerun after freeing space; don't change tests because of it.

## 5. Equivalents on other platforms

| Task | Web (Playwright / Testing Library) | iOS (XCTest / SwiftUI) | Android (Compose / Espresso) |
| --- | --- | --- | --- |
| Element by role and name | `getByRole('button', { name })` | `app.buttons["…"]` | `onNodeWithContentDescription`, `onNode(hasText(…) and hasClickAction())` |
| Inside a region | `within(region)` / `locator.getByRole` | `app.otherElements["…"].buttons` | `onNode(hasAnyAncestor(…))` |
| Scroll before tapping | `scrollIntoViewIfNeeded()` | `scrollTo` / swipe until `isHittable` | `performScrollTo()` |
| Screenshots | `toHaveScreenshot()` with `colorScheme` light/dark and `locale` | swift-snapshot-testing with traits (`.dark`, `.rightToLeft`) | Paparazzi or Roborazzi with night mode and `ar` locale |
| RTL | `page.emulateMedia` + `dir="rtl"` / locale | `.environment(\.layoutDirection, .rightToLeft)` | `CompositionLocalProvider(LocalLayoutDirection provides Rtl)` |
| Accessibility audit | `@axe-core/playwright` | `performAccessibilityAudit()` (Xcode 15+) | Accessibility Test Framework / `ComposeA11yChecks` |
| Reduced motion | `reducedMotion: 'reduce'` | `UIAccessibility.isReduceMotionEnabled` (launch argument in UI tests) | `Settings.Global.ANIMATOR_DURATION_SCALE = 0` |
| Large text | browser zoom 200% | `.environment(\.dynamicTypeSize, .accessibility3)` | `fontScale` in the test's `Density` |
| Pseudo-locale | a pseudo-locale message file | Xcode scheme: "Double-Length" and "Right-to-Left" pseudolanguages | `en-XA` (accented) and `ar-XB` (RTL) pseudolocales |
