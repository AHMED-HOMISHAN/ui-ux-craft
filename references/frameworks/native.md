# SwiftUI and Jetpack Compose

The platform does much of the work here: use its controls, text styles and navigation, and spend the effort on identity,
states and wording. [mobile-ui.md](../mobile-ui.md) applies. What every framework shares is in
[frameworks.md](../frameworks.md).

## SwiftUI

Parts: `assets/swiftui/CraftParts.swift`, one file for iOS 17 and later: tokens, press, button, field and group, choice,
message sheet.

```swift
private enum Part: Hashable { case phone, time }
@State private var rejected: Set<Part> = []
@State private var sending = false
@State private var asks: [Part: Int] = [:]       // one counter each: a shared one would shake the field that was left behind
@FocusState private var focus: Part?

CraftField(label: "Mobile", isRequired: true, error: rejected.contains(.phone) ? "Enter your number" : nil,
           isAnswered: isValid(phone), attention: asks[.phone, default: 0]) {
    TextField("", text: $phone).keyboardType(.phonePad).textContentType(.telephoneNumber).focused($focus, equals: .phone)
}
.id(Part.phone)

private func submit(_ page: ScrollViewProxy) {   // inside a ScrollViewReader
    guard !sending else { return }               // also called by .onSubmit, which doesn't care that the button is busy
    let wrong = check()                          // in reading order
    rejected = Set(wrong)
    guard let first = wrong.first else { return send() }
    withAnimation(reduceMotion ? nil : .easeOut(duration: 0.3)) {
        page.scrollTo(first, anchor: UnitPoint(x: 0.5, y: 0.25))
    } completion: {
        focus = first
        asks[first, default: 0] += 1             // one shake or pulse, with the haptic
    }
}
```

`onChange(of: phone)` removes `.phone` from `rejected` once it is right. `tests/swiftui/Example.swift` is the whole screen.

- `.messageSheet(isPresented:…)` instead of `.alert`, which sits in the middle. Keep `.confirmationDialog` where the app uses it.
- Text styles (`.subheadline`, `.footnote`) or `.custom(_:size:relativeTo:)`, so Dynamic Type works. Never a fixed `.system(size:)`, never a fixed height around text.
- `.leading` and `.trailing`. Directional SF Symbols turn by themselves; a custom arrow needs `.flipsForRightToLeftLayoutDirection(true)`.
- `List`, `Form` and `NavigationStack` bring swipe, back and large titles: restyle them (`scrollContentBackground(.hidden)`, `listRowBackground`) instead of rebuilding them.
- `.sensoryFeedback` for haptics, `matchedGeometryEffect` or `.navigationTransition(.zoom)` for a picture that grows, `.contentTransition(.numericText())` for a total that changes.
- `@Environment(\.accessibilityReduceMotion)`; `.accessibilityElement(children: .combine)` on a card.
- UIKit screens: the same tokens as `UIColor`, `UIFontMetrics` for sizes, `UISheetPresentationController` for the sheet.

## Jetpack Compose

There are no ready parts yet; this is where each rule lives. Build them once, in the project's design-system module.

| The rule | In Compose |
| --- | --- |
| Tokens | `MaterialTheme(colorScheme, typography, shapes)`, light and dark; roles Material lacks go in a `CompositionLocal`. Dynamic colour off when the brand has its own |
| Press | `Modifier.clickable` with an `interactionSource`; scale through `graphicsLayer` from `collectIsPressedAsState()` |
| Field | `TextField` with `isError`, `supportingText` and transparent indicator colours: filled, no outline at rest. `semantics { error("…") }` on a control of your own |
| Sent once | One `submit()` behind the button and `KeyboardActions(onDone = …)`; it returns while sending |
| Required mark | In the label, `contentDescription` with the word |
| Go to the first error | `BringIntoViewRequester.bringIntoView()`, then `FocusRequester.requestFocus()`. A `Column` with `verticalScroll`, not a `LazyColumn` |
| Shake | `Animatable` with `keyframes`, read in `Modifier.offset { }` or `graphicsLayer`, so only the drawing repeats |
| Choice | `Modifier.selectable(role = Role.RadioButton)` in a `selectableGroup()`; `toggleable` for several |
| Message sheet | `ModalBottomSheet`, not `AlertDialog` |
| Haptic | `LocalHapticFeedback`, from one place |
| Numbers and pictures that move | `AnimatedContent`, `SharedTransitionLayout` |
| Edge to edge | `enableEdgeToEdge()`, `Scaffold` padding, `imePadding()` |
| Right to left | `start` and `end`; `Icons.AutoMirrored` |
| Text | `sp`, `heightIn(min = …)`, never a fixed height |
| Reduced motion | The system's animator scale already shortens Compose animations; skip loops and shakes when it is 0 |
| See it | `@Preview` with night mode, `locale = "ar"` and `fontScale = 2f`; Paparazzi or Roborazzi for pictures |

State stays above the component, events go up. `collectAsStateWithLifecycle()`, stable keys in lazy lists, and release
builds for any judgement about speed. Screens in XML views: the same roles in `themes.xml` and `values-night`.

## Checklist

- [ ] The system's control was kept unless the design truly needs another
- [ ] Largest text size and right to left opened in a preview **and** on a device or simulator
- [ ] VoiceOver or TalkBack through the main task
- [ ] Smallest supported system version opened, not only the newest
