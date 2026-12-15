# Identity: what makes a screen somebody's

Read before designing any screen. Rules about spacing and contrast produce a screen that is **correct**. This
file is what makes it worth looking at. A correct, bare screen is a failed design, not a minimal one: fields
on a flat background with a button under them could belong to anybody.

**See the level expected:** open [preview.png](../assets/web/showcase/preview.png), and the code beside it
(`assets/web/showcase/`). It is one invented product. Match its completeness, **never its night sky, its
colours or its arcs**: those belong to that product.

## 1. Existing product or new one?

- **Existing:** the identity is already there. Find it (theme, logo, its best screen, its painters and illustrations) and write down the seven parts in §3 as they are. Use them on the new screen. Invent only a part that is missing, in the same hand.
- **New, or the user asked for a redesign:** make the seven parts first, then the screens. This is an hour of work that every later screen lives on.
- **A bug fix:** none of this. Keep the look.

## 2. Find the world

Answer from the product, concretely. Vague answers give template screens.

1. **Who opens it, when, and in what mood?** A parent with a child asleep on one arm; a driver at a red light.
2. **What can you see and touch there?** List ten physical things: materials, tools, marks, light, movement. Not abstract nouns such as "trust".
3. **Which one has a shape that repeats?** That becomes the motif.
4. **What is the moment they came for?** That gets the identity surface.
5. **What would the paper version have been?** A ticket, a passbook, a label, a prescription, a logbook page. That is often the signature.

## 3. The seven parts

| Part | What it is | Measure |
| --- | --- | --- |
| **1. Identity surface** | One deep, saturated field of the brand's own colour, carrying the most important thing on the screen: the balance, the next date, the active order | One per screen. Radius 20–24, padding 16–18, height 150–200. Nearly the same in light and dark, with a 1 px lighter edge in dark |
| **2. Motif** | A line drawing from the product's world, inside that surface | §4 |
| **3. Accent** | A second hue, warm against cool or the reverse, that lives **on** the identity surface: the small label, the number, the dot | At most three places on a screen. On white it is decoration only, unless its contrast passes |
| **4. Quiet ground** | A neutral page, grey in light and black in dark, and plain cards ([surfaces.md](surfaces.md) §1). The brand's hue may tint the text, never the page | It is what lets one coloured surface matter |
| **5. Pictures** | Real photos; or one drawn scene; or illustrated objects, all in one hand | §5. One leads on home and on detail, at most a quarter of the height on home, 30% on detail. Lists, forms and confirmations use icons and thumbnails |
| **6. Signature component** | One object only this product has: a pass with a torn edge, a moon on each date, a ring that counts to the day | Useful, not only pretty: it shows real information |
| **7. Its own icons** | A drawn family: dark ink of the brand, pastel fills, round ends, two states of one drawing, five or six objects from this product's world. Recolour the ready kit, then add those ([icons.md](icons.md) §3) | Tab 24, row 28–32, choice card 32. Where a plain one-colour icon is kept instead: 18–20 in a tinted 34–36 tile |

Then the quiet decisions that hold it together: **one radius family** (chip full, badge 8, tile 11–13, field and button 14, card 16–18, surface 22, sheet 24), **three weights with one job each** ([surfaces.md](surfaces.md) §3), and **one press** (0.97 with a small spring).

## 4. The motif

Derive it; don't pick it from this table. The table shows the kind of step to take.

| World | Physical thing | Motif |
| --- | --- | --- |
| Bookshop | The edges of stacked pages | Close parallel lines, a few of them longer |
| Clinic | A pulse, a folded file | One long calm line that rises once |
| Delivery | Streets seen from above | A route with a start and an end |
| Coffee roaster | Rings left by a cup, contour lines of a farm | Uneven contour lines |
| Tailor | Stitches, a paper pattern | Dashed pattern curves with notches |
| Farm, garden | Ploughed rows | Rows that converge on the horizon |
| School | Ruled paper, a margin | Ruled lines and one red margin |

Drawing it so that it looks made, not generated:

- **Thin and many:** strokes 1 to 1.5, twelve to thirty of them, following one rule (same centre, same spacing), with a little irregularity.
- **Faint and fading:** 10 to 60% of a light tint of the surface, weaker towards the text.
- **Cropped:** it starts or ends outside the surface. A motif that fits entirely inside looks like clip art.
- **One bright point** in the accent, with a ring around it, on the side away from the text.
- **Text stays readable:** measure contrast against the surface and keep dense lines from crossing small text.
- **Name what you see.** Squint, or show it to someone cold. Strokes that radiate or pair up along a line turn into a feather, a fern or a fish bone without warning. If the name isn't the one you meant, change the rule, not the colour.
- **Static,** or drawn once on arrival. Never looping.
- **Dark mode is a second drawing to judge,** not a recolour to trust. A shape filled with the page's colour (a torn edge, a row of teeth, hills) changes meaning when the page turns dark. Look at the silhouette alone and ask again what it is.
- **Large text:** words come first. From about 150%, a drawing that shares a row with text moves under it, shrinks or goes; only pictures that carry information stay.
- **Under the status bar:** the surface runs to the top edge, its content starts below the safe area, and the clock takes light icons. If the page scrolls under the clock, keep a strip of the surface's colour behind it until the page background arrives, then switch the icons.
- It appears on the home's identity surface and the launch screen. Not on other screens, lists, fields or cards: the second time it is wallpaper.

**Worked examples:** `SwellMotif` in [identity_card.dart](../assets/flutter/identity_card.dart) for Flutter, with the surface around it ([picture](../assets/flutter/identity_card.png)), and `trails()` in `assets/web/showcase/art.js` as an inline SVG with `aria-hidden`. Take the construction; the geometry belongs to their products.

**Icons on the identity surface** take the dark mode's icon colours in both modes, because the surface is dark in both. Otherwise handles and other lines with nothing behind them disappear in light mode.

## 5. Pictures when there are no photos

Never leave a grey box, and never fill the hole with a gradient. In order of preference:

1. **The client's real photos,** cropped to one ratio. Ask for them.
2. **A drawn scene:** 3 or 4 flat layers from far to near, each a step darker, one light source, **one object in the accent colour**, one small detail that tells the story. About a hundred lines: `HarbourScene` in [identity_card.dart](../assets/flutter/identity_card.dart), or `scene()` in `art.js`. Draw on one fixed canvas that covers any box, so a hero, a card and a thumbnail share it.
3. **An illustrated object:** wallet, box, cup. Flat shapes, two tints and one shade of the same hue, a highlight in the accent, no outline or one consistent outline, sitting on a soft ellipse.
4. **A generated image,** only with the user's yes when it costs money, and in the same palette.

**A set of pictures** (services, categories) is one family, not one picture six times. Keep the light, palette and line; change the **distance** (a whole street, then one hand), the **subject** (the tool, the result, the place) and the **composition**. Two with the same background and a different object in front already look generated.

A placeholder for a missing photo is the brand's mark on its tint, at the same ratio, so the layout never changes. Never use another company's photos or logo.

## 6. Colours, step by step

1. **Surface colour:** the brand's hue, taken dark and rich (lightness 12–25%). If the brand is light or bright, deepen it until white text reaches 7:1.
2. **Action colour:** light mode, the brand at a lightness where white text passes 4.5:1. Dark mode, usually the accent or a light tint of the brand with dark text on it.
3. **Accent:** from the world (lamp light, brass, a fruit), across the colour wheel from the surface. It must pass 4.5:1 on the surface.
4. **Neutrals:** grey without a hue, from [surfaces.md](surfaces.md) §1. Text may be a very dark shade of the brand.
5. **Dark mode:** the page is black or almost black, and the cards are neutral or carry a little of the world's hue, at the steps in [surfaces.md](surfaces.md) §1. The identity surface is the only large coloured area.
6. Compute every pair: `python3 scripts/contrast.py`.

Colours that everyone reaches for without a reason: violet to blue, cream with terracotta, black with neon green. Use them only if the product's world really is that.

## 7. The floor

Below this, a screen isn't finished, however correct it is.

| Screen | At least |
| --- | --- |
| Home, dashboard | The product's mark and name in the header · the identity surface with its motif · one strip of real photos, or compact tiles with distinct icons · two different card shapes · the product's own icons, filled on the selected tab |
| Detail | A picture or scene to the edges · content that overlaps it · key facts as a group · the action bar with the price or result |
| Form | Named progress if it has steps · **what is being filled in for, with its picture** · groups with different controls (tiles, cards, stepper), not a column of identical boxes · an action bar that shows the result. **A short form with no steps, item or price** still has a subject: say in a header with a picture what it is for, and let the action bar show progress or the chosen answer |
| Sign-in | The identity surface as a header with the mark, motif or illustration · the form card overlapping it · one secondary way in |
| List | A thumbnail, figure or distinct icon on each row · a status that has a shape · the nearest one larger, with its actions on it |
| Success | A receipt: the check and one sentence · the real details on a plain card with one small trait of the product · add to calendar, change, cancel |
| Empty, error | An illustration in the family's hand, alive for a few seconds ([lottie.md](lottie.md)) · one kind sentence · one action |
| Settings | Groups, the product's own icons, the person or account at the top |

**Ask of the finished picture:** with the name and logo covered, could a stranger say what this product is about? If not, the motif, pictures or signature are missing or too weak.

And the ceiling, so the floor doesn't turn into noise: one identity surface, one motif, one signature per screen. Everything else is calm: plain cards without outlines, and plenty of space.

## Checklist

- [ ] The world written down in concrete things; the motif comes from one of them
- [ ] All seven parts exist as tokens or components, in light and dark
- [ ] Every screen passes its row in §7
- [ ] Motif on home and launch only; no object drawn twice on a screen
- [ ] Nothing copied from the showcase or from another product
- [ ] Text on the identity surface computed, with the motif behind it
