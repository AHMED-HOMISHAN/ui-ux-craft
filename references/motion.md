# Motion: principles, tokens and the web

Read before adding or changing any animation. Flutter code: [motion-flutter.md](motion-flutter.md). React, Vue, Svelte, Angular, React Native: the motion part of their file in [frameworks.md](frameworks.md). Lottie: [lottie.md](lottie.md).
Baseline on every screen: [ui-craft.md](ui-craft.md) §2–4.

## 1. Does it earn its place?

Motion answers one of three questions, or it is removed:

- **Where did this come from?** (a card grows into its page)
- **What did my action do?** (the item flies to the cart)
- **Did it work?** (the button becomes a check mark)

What happens a hundred times a day gets the least motion. The rare moment gets the most.

## 2. Light to run, big in effect, never slow

An animation that people wait for makes a fast app feel slow. Effect comes from timing and from where it happens, not from length or amount.

**Never slow**

- **The answer comes first.** The press shows at once, the page opens at once, and the content is readable and usable from its first frame. Motion goes on around it.
- **Nothing waits for motion:** no navigation, request, input or text held back until something finishes.
- **Data that is ready is shown.** No minimum time for a skeleton or a loader, no entrance delay on content that came from the cache.
- **A loader appears only after about 300 ms.** Before that it is a flash that makes a quick answer look like a wait.
- **Entrances run once.** Coming back, switching tabs and scrolling up show the content in place.
- **The whole entrance of a screen ends within 350 ms,** last item included.
- **No splash that plays to its end.** The app opens when it is ready.
- **The twentieth time decides.** If it would annoy someone who does this all day, shorten or remove it.

**Big effect, small cost.** Five moves carry most of the feeling. Build these before anything else:

| Move | Why it works |
| --- | --- |
| The press, on every control | Hundreds of times a day, 90 ms, free |
| The picture that grows from card to page | Explains where you are, and hides the loading of the rest |
| One hero moment in the product's main success | Remembered, because nothing else competes |
| The number that moves to its new value, 400 ms at most | Shows what the choice changed |
| One haptic exactly when the picture lands | Touch and sight together feel solid; 100 ms apart they feel broken |

## 3. Tokens

| Token | Value | For |
| --- | --- | --- |
| instant | 90 ms | Press, highlight |
| quick | 130 ms | Colour, small state changes |
| normal | 200 ms | Entering, crossfades |
| slow | 300 ms | Sheets, pages |
| stagger | 30 ms a step, 5 steps at most | Lists and sections, first appearance only |
| moment | 1.1 s | The one celebration, with the screen already usable |
| enter / exit | ease-out / ease-in | Exit takes about two thirds of enter |
| spring, default | damping 1.0, response 0.25–0.35 s | Anything a finger moves |
| spring, thrown | damping about 0.8, response 0.3–0.4 s | Only after a flick |

Screens use the names, never a number. If a value is missing, it joins the tokens.

## 4. Feels right under the finger

- **Answers on touch-down.** Scale near 0.97 or a surface step, held for at least about 110 ms so a quick tap is still seen. The visual shrinks, the touch area does not.
- **Follows 1:1** from the point that was grabbed.
- **Can be caught and reversed** at any moment, starting from where it is on screen.
- **Keeps the finger's speed** on release, and lands where the throw was heading.
- **Resists at the edge** instead of stopping dead.

## 5. The set worth building once

Press · skeleton to content crossfade (no skeleton if data arrives within about 300 ms) · picture that grows from card to page · sheet that follows the finger · numbers that count to their new value · button that becomes a spinner, then a check mark · staggered entrance on a screen's first appearance only · **rejected field: shake or pulse** ([validation.md](validation.md) §4).

They live inside shared components, so no screen writes its own version.

## 6. Restraint

- One authored moment per screen. Nothing else competes with it.
- No loops on things that are not live. Allowed: a skeleton's breathing, a waiting illustration, a live indicator, and an empty or offline drawing that rests after three rounds.
- No parallax, floating shapes, or sections that each fly in on scroll.
- No overshoot on things that only fade in.
- Nobody waits for an animation: input is never blocked.

## 7. Reduced motion

Drop slides, springs, shakes, pulses, parallax and autoplay. Keep short crossfades, colour changes and every piece of information. The app must be just as clear.

## 8. Smooth

- Animate transform and opacity. Width, height, margin and large blurs stutter.
- Budget: 16 ms a frame, 8 ms at 120 Hz, measured in a release or profile build on a mid-range phone. Debug builds prove nothing.
- Stop animations that are off screen. Dispose every controller.

## 9. On the web

```css
:root {
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --quick: 130ms;
  --normal: 200ms;
}
.button { transition: transform var(--quick) var(--ease-out), background-color var(--quick); }
.button:active { transform: scale(0.97); }

.card { transition: border-color var(--quick); }
@media (hover: hover) { .card:hover { border-color: var(--ink-muted); } }

@media (prefers-reduced-motion: reduce) {
  .button:active { transform: none; }
}
```

- CSS transitions for state changes. A spring library, or the Web Animations API from the current computed value, for anything dragged: keyframes cannot be caught half-way.
- Name the properties. `transition: all` animates things you did not mean.
- Menus and popovers grow from the control that opened them (`transform-origin`).
- `@starting-style` and View Transitions are fine as enhancements, with a page that works without them.

## Checklist

- [ ] Each animation answers one of the three questions
- [ ] Values come from tokens; nothing typed in a screen
- [ ] Caught and reversed half-way without a jump, on a device
- [ ] RTL: horizontal movement mirrored
- [ ] Reduced motion opened: calmer and just as clear
- [ ] Frames measured in a release or profile build
- [ ] Used fast, like someone who knows the app: nothing made you wait
- [ ] Recorded once and watched: content readable from the first frame, entrance over within 350 ms
