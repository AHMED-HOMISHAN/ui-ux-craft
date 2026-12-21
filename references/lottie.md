# Lottie: choosing, adding, keeping it light

Read when a screen has one of the moments below, or when the project already has animation files.
Everything else moves with [motion.md](motion.md).

## 1. Only these moments

| Moment | Plays | Size on a phone | Object |
| --- | --- | --- | --- |
| Welcome | once, 1.2 s | 112–140 | The product's hero object |
| Success that matters (booked, paid, sent) | once, 1.1 s | 72–96 beside the title, 112 alone | What the user just got: the ticket, the parcel |
| Empty | 3 rounds, then rests | 112–130 | What will fill this place |
| A wait of more than 2 s with nothing to show yet | until it ends | 96–112 | What is being prepared |
| Offline, server down | 2 or 3 rounds, then rests | 96–112 | A signal, a server |

A file from `make_lottie.py` keeps a third of its canvas free for the movement, so its drawing shows at **two thirds of the box**. A still `DrawnIcon` of 64 therefore needs a box of 96, or the drawing changes size when the animation takes over.

One on a screen. Never in a list row, a button, a tab, an app bar, or over content. Not for a short wait: a
skeleton or the button's own spinner. Not for a small success (saved, copied, added): a check in the button and a
haptic. Never as a splash that has to finish.

## 2. Choose, in this order

1. **Make it from the product's own drawings.** It wins nearly every time: the same ink, shapes and colours as the
   icons beside it, in both modes, about 4 to 9 KB.

   ```bash
   python3 scripts/make_lottie.py success --object ticket --palette palette.json --out assets/lottie
   python3 scripts/make_lottie.py all --object tent --out assets/lottie
   ```

   `--object` takes a drawing from the 34 pastel illustrations ([icons.md](icons.md) §3). The accented line icons are static. Pick it from the product's world: a clinic
   takes the tooth, a shop the bag. If the right object isn't there, draw it first; it then serves as an icon too.
   `palette.json` holds the icon colours for light and dark, so it is the brand by construction. A Flutter project
   needs no JSON: give it the Dart files it already has.

   ```bash
   python3 scripts/make_lottie.py success --object tag --icons lib/ui/drawn_icon.dart --palette lib/theme/app_colors.dart --out assets/lottie
   ```
2. **A file the project already has,** if it passes §3 and looks like the product. Recolour it, don't replace it
   silently.
3. **A file from a library,** when the moment needs something the family can't draw (a person, a map). All of these:
   - the licence of that exact file allows the use; note its link and licence in the project
   - it is about this product's thing. A generic trophy, rocket or confetti says nothing
   - line and shape are close to the icons. A glossy 3D file beside flat icons looks borrowed
   - no text inside it, and nothing that reads wrongly in RTL (an arrow, a truck driving backwards)
   - recoloured: `python3 scripts/lottie_check.py in.json --map '#ff0000=#1d4677' --slim out.json`

## 3. Is it light enough?

```bash
python3 scripts/lottie_check.py assets/lottie/*.json
```

| | Good | Limit |
| --- | --- | --- |
| JSON without spaces | 60 KB | 150 KB |
| Images, expressions, effects, text layers | none | none |
| Masks and mattes | none | 2 |
| Length | 1.1 s once, 4 s loop | 1.5 s once |

`--slim` removes spaces and needless decimals. Compare the two before replacing a file: the result should look the
same. Images, effects and expressions can't be slimmed away. They draw slowly or not at all in some players, so
choose another file.

## 4. Add it

**Flutter:** `flutter pub add lottie` (say so in the report: it is a new dependency), list the folder under `assets:`,
copy [lottie_moment.dart](../assets/flutter/lottie_moment.dart) with its test.

```dart
LottieMoment.prepare('assets/lottie/success', isDark: isDark);   // on the step before, unawaited

LottieMoment(
  'assets/lottie/success',
  isDark: isDark,
  onPeak: AppFeedback.succeeded,                                  // lands with the check
  still: const DrawnIcon('ticket', size: 64),                     // until it loads, or if it can't
)
```

**Web:** [moment.js](../assets/web/moment.js) with `lottie_light.min.js` beside it (47 KB zipped, MIT). The still
drawing is in the page; the player is fetched for the first moment only.

```js
prepareMoment('lottie/success_light.json');                       // on the step before
playMoment(element, 'lottie/success_light.json', { peak: 0.33, onPeak: () => { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(15); } }); // Chrome warns before the first tap
```

Another framework has its own player. The rules stay: prepared early, space reserved, a still drawing first, stops
by itself.

## 5. It must never make the app feel slow

- **Title, text and button are there from the first frame** and work while it plays. It decorates the result; it does
  not deliver it.
- **Prepared on the step before.** If it isn't ready within 400 ms, the still drawing stays. Late is worse than never.
- **Its space is reserved,** so nothing jumps.
- **Never hold a finished result** so that a waiting animation can end.
- **Nothing at startup:** no player and no file is loaded before the first moment needs it.
- **It rests:** after its rounds, off screen, in the background. A loop nobody watches drains the battery.
- **Reduced motion:** one still frame, or just the still drawing.
- It is decoration to a screen reader: hidden, because the title says it.

## 6. Check

- [ ] `lottie_check.py` passes for every shipped file
- [ ] Looked at in light and dark, beside the icons, at real size
- [ ] The screen was used while it played: the button answered
- [ ] Missing file, slow network and reduced motion opened: still drawing, nothing moved
- [ ] Frames measured in a profile build with it and without it ([motion.md](motion.md) §8)
- [ ] The still frame alone makes sense
