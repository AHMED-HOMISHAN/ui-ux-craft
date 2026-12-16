# Accessibility

Not a final pass: it decides how a component is built. The target is **WCAG 2.2 AA**, on mobile too.
It also serves the tired, the hurried, the one-handed and the person in sunlight.

## 1. Seeing

- Text 4.5:1. Large text (24 px, or about 19 px bold), icons with meaning, focus rings and the lines that mean selected or rejected 3:1. Computed with `scripts/contrast.py`, in both modes and in every state, including placeholder text and text over pictures. A field with a fill and no outline is easy to find by its label and hint, but doesn't reach 3:1 at its edge: with increased contrast on, or for a formal audit, give it a 3:1 border.
- **Colour never speaks alone.** Add a word, icon or shape: errors, required marks, charts, selected, online/offline.
- **Text grows to 200%** with nothing clipped or overlapping. Rows wrap into columns, buttons get taller, headings take more lines. Never block zoom; never clamp text below 200% without a reason written down.
- Web: at 320 CSS px wide the page reflows without sideways scrolling.
- Bold text and forced colours are honoured.

## 2. Screen readers

| Element | It must say |
| --- | --- |
| Icon button | The action: "Delete address" |
| Field | Label, value, "required", and the error when there is one |
| Choice | Name, its state, and its place: "Cairo, selected, 2 of 5" |
| Tab | Name, selected, and its badge: "Orders, 3 new" |
| Card that opens | One summary in a sensible order, not eight fragments |
| Picture | What matters in it; decoration is silent |
| Price | "1,250 riyals", and the old price said to be old |
| Rating | "4.5 of 5, 32 reviews" |
| Chart | One sentence with its conclusion, and a table |
| Loading, success, error | Announced once, politely. Urgent only when it blocks |

- Reading order follows the meaning. Headings are marked as headings.
- **Focus goes where the change is:** into an opened sheet, back to the button that opened it, to the title of a new page, to the first invalid field. It never goes to the start by accident.
- What is behind a sheet cannot be reached.
- Text in another language is marked with that language, so it is pronounced properly.
- Never put "button" in the label; the role says it.

## 3. Touch and movement

- 44×44 pt on iOS, 48×48 dp on Android, at least 24×24 CSS px on the web, 8 apart.
- **Every gesture has a visible alternative:** swipe, long press, drag to reorder, pinch, shake. Sliders and drag-and-drop also work by single taps.
- The action happens on release, so sliding away cancels it.
- Works in portrait and landscape.
- Primary actions in thumb reach. Dangerous ones away from frequent ones.

## 4. Keyboard, switch and voice

- Everything works without touch or mouse, in visual order, with no trap. Esc closes what opened.
- Focus is always visible, and not hidden behind a sticky bar or the keyboard.
- Compound widgets take one Tab stop, then arrows: tabs, radios, menus, grids. In RTL the left and right arrows follow the picture.
- Web pages start with "Skip to content".
- **The visible words are in the accessible name,** so voice control can say them.
- Single-letter shortcuts can be turned off.

## 5. Understanding

- Plain words, one idea per sentence. The same thing has the same name everywhere.
- **Time limits** are avoided, or can be extended. A message with a button does not vanish before it can be reached.
- Don't ask twice in one process for what was already given.
- **Signing in needs no puzzle or memory:** paste works in password and code fields, password managers work, biometrics are offered.
- Help is in the same place on every screen.
- Important submissions can be checked, corrected or undone.

## 6. Motion, light and sound

- **Three settings, each handled on its own:** *reduce motion*, per [motion.md](motion.md) §7; *reduce transparency*: translucent surfaces turn solid and blur goes; *increase contrast*: solid grounds, defined borders, stronger text.
- No moving full-screen backgrounds, no slow loops that sway, and the change between light and dark is eased, not a flash.
- **Nothing flashes more than three times a second.** The validation pulse beats three times in 1.8 seconds and stops.
- Anything that moves by itself for more than five seconds can be paused.
- Captions for speech, text for every sound, no sound by itself. Haptics can be switched off, and never carry information alone.

## 7. Errors

The full behaviour is in [validation.md](validation.md). In short: the border, the icon and the sentence say it to the eye; `invalid`, the description and the moved focus say it to the screen reader; the shake, pulse and haptic are extras that may all be off.

## 8. How, per platform

| Need | Flutter | Web | iOS | Android (Compose) |
| --- | --- | --- | --- | --- |
| Name | `Semantics(label:)`, `semanticsLabel`, `tooltip` | `<label>`, `aria-label` | `accessibilityLabel` | `contentDescription` |
| Group a card | `MergeSemantics` | one link, with its text | `accessibilityElement(children: .combine)` | `semantics(mergeDescendants = true)` |
| Hide decoration | `ExcludeSemantics` | `alt=""`, `aria-hidden="true"` | `accessibilityHidden` | `contentDescription = null` |
| Heading | `Semantics(header: true)` | `<h1>`–`<h6>` | `.isHeader` trait | `heading()` |
| Announce | `Semantics(liveRegion: true)` | `role="status"`, `role="alert"` | announcement notification | `liveRegion` |
| Error | error in the field's semantics, focus | `aria-invalid`, `aria-describedby` | value or hint, focus | `error("…")` |
| Custom gesture | `customSemanticsActions` | a button | `accessibilityAction` | `customActions` |
| Reduced motion | `MediaQuery.disableAnimationsOf` | `prefers-reduced-motion` | `accessibilityReduceMotion` | animator duration scale |
| Text size | `MediaQuery.textScalerOf` | `rem`, browser zoom | Dynamic Type | `sp`, `fontScale` |

On the web, use the real element first. ARIA only fills what HTML lacks, and a wrong role is worse than none.

## 9. Verify

Automatic tools catch only part of it, so both columns are needed.

| Automatic | By hand |
| --- | --- |
| Flutter `meetsGuideline(...)`: tap targets, labels, contrast | The main task with TalkBack or VoiceOver, screen not looked at |
| Web: axe in the tests, Lighthouse | The main task with the keyboard only |
| iOS `performAccessibilityAudit()`, Android Accessibility Scanner | Largest text, reduced motion, increased contrast |
| `contrast.py` for each new pair | The screen in greyscale: is anything lost? |

- [ ] Main task completed by screen reader and by keyboard
- [ ] 200% text opened; nothing clipped
- [ ] Greyscale: errors, selection and charts still readable
- [ ] Focus goes to the right place after opening, closing, navigating and failing
- [ ] Every gesture has a button
- [ ] What was not tested on a real device is stated
