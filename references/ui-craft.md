# UI craft baseline (Apple design principles)

The baseline every screen is checked against, distilled from Apple's WWDC design talks: *Designing
Fluid Interfaces* (2018), *Designing Audio-Haptic Experiences* (2019), *The Details of UI Typography*
(2020) and the Human Interface Guidelines. It applies on every platform, not only Apple's. If the
`apple-design` skill is installed, it holds the full motion detail (spring maths, velocity hand-off,
momentum projection); this file is the part that is verified on every screen.

## 1. The eight principles, as review questions

| Principle | Ask of the screen |
| --- | --- |
| **Purpose** | Does every element earn the user's time and attention? What could be removed? |
| **Agency** | Is the user in control? Is there an easy undo for slips, and a confirmation only for the truly destructive and irreversible? |
| **Responsibility** | Are permissions asked at the right moment, only for what is needed? Could this harm, mislead or leak? |
| **Familiarity** | Do things that look the same behave the same and live in the same place? Is any familiar pattern broken without proof it is better? |
| **Flexibility** | Does it work across devices, sizes, languages, directions and abilities? |
| **Simplicity** (not minimalism) | Is the common path first and the advanced one level deeper? Is the most important thing the most obvious? |
| **Craft** | Can every spacing, timing and alignment value be defended? Any jitter, misalignment or break on rotation? |
| **Delight** | Is it the result of the other seven, not confetti on top? What single emotion should the user feel here? |

## 2. Response: kill latency

- **Respond on press, not on release.** The pressed state appears the instant the finger lands (a slight scale to about 0.97, or a highlight); the action commits on release. Waiting for the release to show anything feels dead.
- **Audit every delay on the input path:** debounces, artificial timers, waiting for a transition to finish, double-tap detection where no double tap exists.
- **Feedback is continuous during a gesture,** not only at its end: a drag, slider or sheet follows the finger 1:1 the whole way.
- **Verify:** a screen recording (see [measure.md](measure.md) §2) shows the pressed state in the first frame after touch-down.

## 3. Direct manipulation and interruptible motion

- **Touch and content move together.** A dragged element stays under the finger at the point where it was grabbed; it doesn't snap its centre to the finger.
- **Every animation can be interrupted.** The user can grab a sheet that is closing and pull it back. Input is never locked during a transition.
- **Animate from the current on-screen value,** never from the target, so an interruption doesn't jump.
- **Prefer springs to fixed-duration curves** for anything the user touches. Default to critically damped (no overshoot); add a little bounce only after a gesture that carried momentum (a flick, a throw). A menu that fades in doesn't bounce.
- **Hand off the finger's velocity** when a drag ends, so there is no seam between dragging and animating, and **project momentum**: a flick lands where it was heading, not at the nearest snap point to the release.
- **Rubber-band at edges** instead of stopping hard.
- **Gestures:** a small movement threshold (about 10pt) before committing to a direction; tap cancels if the finger slides away.
- **Verify:** grab every sheet, drawer and carousel mid-animation and reverse it on a real device; nothing jumps.

## 4. Spatial consistency

- **Enter and exit along the same path.** A panel that slides in from the trailing edge leaves to the trailing edge.
- **Anchor to the source.** A menu or popover grows from the control that opened it.
- **Hint the destination:** intermediate frames point toward where things are going.
- **In RTL the geometry mirrors:** "forward" slides in from the left, back gestures start from the right edge, and anything spatial (progress, sliders, carousels) runs right to left. See [i18n.md](i18n.md).

## 5. Materials and depth

- **Hierarchy comes from layers:** floating chrome (bars, sheets) sits above content, with content scrolling underneath. Translucent materials where the platform supports them; otherwise a solid surface with a thin edge.
- **Heavier materials separate structure, lighter ones draw attention** to controls. Never stack a light translucent surface on another.
- **Dim to focus, separate to keep flow:** a modal task gets a scrim; a parallel panel doesn't.
- **Text over translucent or changing backgrounds** gets higher contrast and slightly heavier weight, never flat grey.
- **Scroll edge effects instead of hard dividers** where floating chrome meets content.
- A brand that uses borders instead of shadows (or the reverse) follows its design system; the rule here is that depth must express hierarchy consistently.

## 6. Typography

- **The user's text size setting is respected** (Dynamic Type, Android font scale, browser zoom). Layout scales with text; if the app clamps, the maximum is tested.
- **Hierarchy from weight, size and leading together,** not size alone. Emphasis by weight before size.
- **Tracking depends on size:** large display text tightened slightly, body near zero, small text slightly loosened. Never one letter-spacing for every size.
- **Leading inverse to size:** tight on large headings, comfortable on body. Arabic and other scripts with tall ascenders or descenders need more leading than Latin.
- **The system font is the default** unless the brand has a reason; a custom font must cover every language the app ships (Arabic and Latin glyphs, digits in both systems).
- **Tabular figures** for numbers that change or align (prices, counters, tables).

## 7. Wayfinding, grouping and labels

- **Every screen answers:** where am I, where can I go, what is here, how do I get out. No dead ends; back always works.
- **Proximity implies relationship:** a control sits next to what it affects, arranged like the thing it changes.
- **Direct, specific labels beat safe generic ones:** "Bookings", "Wallet", not "Home" for everything; "Delete booking", not "Yes".
- **Four kinds of feedback:** status (ongoing), completion, warning (before a problem), error. Validation is inline at the field (see [validation.md](validation.md)).

## 8. Multimodal feedback

- **Causality:** feedback fires on the event that caused it (the switch flipping, the item snapping into place), and its character matches the action.
- **Harmony:** the visual, the sound and the haptic fire **on the same frame**. A transition that lags the haptic breaks the illusion.
- **Utility:** only meaningful moments (success, error, commit, snap) get sound or haptics. The tables are in [feedback.md](feedback.md).

## 9. Accessibility signals

Three independent settings, each handled:

| Setting | What changes |
| --- | --- |
| Reduce motion | Slides, springs and parallax become short cross-fades or static changes; no overshoot, no shaking or pulsing widgets. Comprehension-aiding opacity and colour changes stay |
| Reduce transparency | Translucent surfaces become near-solid; blur is dropped |
| Increase contrast | Near-solid backgrounds, defined borders, stronger text colours |

Also: no full-screen moving backgrounds, no slow looping oscillations, no abrupt brightness jumps (ease light/dark switches), screen-reader labels and order, 44×44 pt targets (48×48 dp on Android), and nothing communicated by colour alone. The full rules: [accessibility.md](accessibility.md).

## 10. Frame-level smoothness

- Animate compositor-friendly properties only (transform, opacity); avoid animating layout.
- No frame over 16ms (8ms at 120Hz) while scrolling or transitioning, measured in a profile/release build on a mid-range device.
- Review motion in slow motion or frame by frame (see [measure.md](measure.md) §2).

## Checklist

- [ ] The eight principle questions asked of the screen
- [ ] Pressed state on touch-down; no avoidable delay on the input path
- [ ] Gestures track 1:1 from the grab point; every animation can be grabbed and reversed
- [ ] Springs from the current value; bounce only after momentum
- [ ] Enter and exit on the same path, anchored to the source, mirrored in RTL
- [ ] Depth expresses hierarchy consistently; text over translucent surfaces stays legible
- [ ] Text scales with the user's setting; hierarchy from weight, size and leading; tabular figures for numbers
- [ ] Wayfinding answered; specific labels; controls next to what they affect
- [ ] Visual, sound and haptic on the same frame
- [ ] Reduce motion, reduce transparency and increase contrast each handled
