# UI craft baseline (Apple design principles)

How an interface should behave under the hand, on any platform. Distilled from Apple's WWDC design talks: *Designing
Fluid Interfaces* (2018), *Designing Audio-Haptic Experiences* (2019) and the Human Interface Guidelines. If the
`apple-design` skill is installed, it holds the spring maths; this file is the part that is verified on every screen.
Type is in [type-scale.md](type-scale.md), timing and smoothness in [motion.md](motion.md), access in
[accessibility.md](accessibility.md).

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

- **Respond on press, not on release.** The pressed state appears the instant the finger lands: a scale near 0.97 or a surface step, held at least about 110 ms so a quick tap is still seen. The visual shrinks, the touch area doesn't. The action commits on release, and sliding away cancels it.
- **Audit every delay on the input path:** debounces, artificial timers, waiting for a transition to finish, double-tap detection where no double tap exists.
- **Feedback is continuous during a gesture,** not only at its end.
- **Verify:** a screen recording ([measure.md](measure.md) §2) shows the pressed state in the first frame after touch-down.

## 3. Direct manipulation and interruptible motion

- **Touch and content move together,** 1:1. A dragged element stays under the finger at the point where it was grabbed; it doesn't snap its centre to the finger.
- **Every animation can be interrupted.** The user can grab a sheet that is closing and pull it back. Input is never locked during a transition.
- **Animate from the current on-screen value,** never from the target, so an interruption doesn't jump.
- **Prefer springs to fixed-duration curves** for anything the user touches. Default to critically damped (no overshoot); add a little bounce only after a gesture that carried momentum. A menu that fades in doesn't bounce.
- **Hand off the finger's velocity** when a drag ends, and **project momentum**: a flick lands where it was heading, not at the nearest snap point to the release.
- **Rubber-band at edges** instead of stopping hard.
- **Gestures:** a small movement threshold (about 10pt) before committing to a direction.
- **Verify:** grab every sheet, drawer and carousel mid-animation and reverse it on a real device; nothing jumps.

## 4. Spatial consistency

- **Enter and exit along the same path.** A panel that slides in from the trailing edge leaves to the trailing edge.
- **Anchor to the source.** A menu or popover grows from the control that opened it.
- **Hint the destination:** intermediate frames point toward where things are going.
- **In RTL the geometry mirrors:** "forward" slides in from the left, back gestures start from the right edge, and progress, sliders and carousels run right to left ([i18n.md](i18n.md)).

## 5. Materials and depth

- **Hierarchy comes from layers:** floating chrome (bars, sheets) sits above content, with content scrolling underneath. Translucent where the platform supports it and the setting allows; otherwise solid. Never one light translucent surface on another.
- **Dim to focus, separate to keep flow:** a modal task gets a scrim; a parallel panel doesn't.
- **Text over translucent or changing backgrounds** gets higher contrast and slightly heavier weight, never flat grey.
- **Scroll edge effects instead of hard dividers** where floating chrome meets content.
- A brand that uses borders instead of shadows (or the reverse) follows its design system; depth must express hierarchy consistently.

## 6. Wayfinding, grouping and labels

- **Every screen answers:** where am I, where can I go, what is here, how do I get out. No dead ends; back always works.
- **Proximity implies relationship:** a control sits next to what it affects, arranged like the thing it changes.
- **Direct, specific labels beat safe generic ones:** "Bookings", "Wallet", not "Home" for everything; "Delete booking", not "Yes".
- **Four kinds of feedback:** status (ongoing), completion, warning (before a problem), error. Which signal each one gets: [feedback.md](feedback.md) §5.

## Checklist

- [ ] The eight questions asked of the screen
- [ ] Pressed state on touch-down; no avoidable delay on the input path
- [ ] Every gesture tracks the finger, and every animation can be grabbed and reversed
- [ ] Enter and exit on the same path, anchored to the source, mirrored in RTL
- [ ] Every screen says where you are and how to leave
