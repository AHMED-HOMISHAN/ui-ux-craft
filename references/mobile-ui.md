# Mobile UI: structure, colour, depth, layout

Read before designing or changing a phone or tablet screen, on any framework. [ui-craft.md](ui-craft.md) is how it behaves
under the finger; this file turns the rest into decisions. Arabic and other RTL apps add [arabic-ui.md](arabic-ui.md),
which wins where the two differ.

## 1. Order of work

1. **Identity** ([identity.md](identity.md)), then **tokens** exist, or are created first: colour, type, spacing, radius, shadow, motion. No raw value in a screen.
2. **Components** before screens. A pattern that appears twice becomes a component.
3. **Layout** with real content, the longest name and the empty case.
4. **States**: skeleton, data, empty, error ([feedback.md](feedback.md)).
5. **Motion** ([motion.md](motion.md)), then the review ([design-review.md](design-review.md)).

Polishing a screen whose layout is still wrong wastes the polish.

## 2. Colour

- **The project's brand comes first.** Look for tokens, a theme file, a logo. With none, ask for the brand colour; if nobody can answer, choose one from the product's world and say so.
- **One brand colour, one neutral ramp, three semantic colours** (success, danger, info). Waiting and "in review" take a quiet tint of the brand, not a fourth colour.
- **Roughly 60 / 30 / 10:** background and neutrals, then surfaces and text, then action and accent at no more than a tenth.
- **Derive, don't add.** From the brand colour: a pressed shade about 15% darker, a tint at 8 to 12% for selected backgrounds, and a darker "ink" shade when the original fails as text.
- **Golds, yellows, oranges and light greens usually fail as text on white:** keep the original for decoration and take the passing shade for words and buttons (`python3 scripts/contrast.py <text> <background> --suggest 4.5`). The limits are in [accessibility.md](accessibility.md) §1.
- **Names say the role:** `surface`, `textSecondary`, `onPrimary`, not `grey200`. Each has a light and a dark value.
- **Status colours from a server** go through one converter with a neutral fallback for unknown values. They are never typed into a screen.
- **Badges:** the semantic colour as text over the same colour at 12% (light) or 16% (dark), no border. Check the text's contrast on that tint.

**Dark mode** is designed with the light one, not inverted from it: its grounds and steps are in [surfaces.md](surfaces.md) §1. Besides those, accents usually get lighter and the text on them may have to turn dark; photos keep their colours; floating buttons over photos become dark translucent; the status and navigation bar icons follow the mode.

## 3. Type

Sizes for every role and widget: [type-scale.md](type-scale.md). Weights: [surfaces.md](surfaces.md) §3. Family: [typography.md](typography.md). In a price, the number leads and the currency is smaller and quieter.

## 4. Spacing, radius, size

- Spacing: **4 8 12 16 20 24 32 40 48**. One side margin for every screen (16). Cards: 12 to 16 inside. Space inside a group is smaller than space between groups.
- Radius grows with the element: badge 8, tile 11–13, field and button 14, card 16–18, identity surface 22, sheet 24 on top only, chip full. Change the whole family together, never one part of it. Nested: inner = outer − padding.
- **Compact by default.** Heights: button and field 48, round button 40, row 54 to 64, chip 34, compact button 36.
- **The touch area is what must be large, not the drawing:** a 40 button gets 4 invisible around it. The sizes: [accessibility.md](accessibility.md) §3.

## 5. Depth

- **Fill shows it, not lines:** a plain card on the page, no border and no shadow ([surfaces.md](surfaces.md) §2). **One shadow, for what truly floats:** the tab bar, the sticky action bar, a sheet, a toast.
- Overlap is depth too: a detail sheet that rises over the bottom of its photo.
- Gradients only when they work for a living, such as darkening the foot of a photo under text. None for decoration; a drawn night sky or sunset is a picture, and its light is allowed.

## 6. Layout that draws people in

Five rules the user never notices, only feels:

1. **One focal point** in the first glance. Everything around it is a step quieter.
2. **Uneven rhythm:** large, then small, then a strip. An even grid from top to bottom reads as a template.
3. **The picture leads** when the product is visual. Fixed ratios (16:11 hero, 1:1 strip), never whatever the server sent.
4. **Show a little, invite the rest:** three or four options, the last card deliberately cut by the edge.
5. **One primary action in thumb reach,** in a bottom bar beside the price or total. The secondary one is quieter.

Quiet persuasion: at most one fact on a screen, small, and true ("4.9 · 32 reviews", "Available on your date"). No countdowns, "last one!", or banners that push.

Every screen type from top to bottom, with measurements: [screen-recipes.md](screen-recipes.md).

## 7. Navigation and system

- Three to five tabs, icon **and** label. Two destinations: two tabs and the main action as a button in the same bar. One: no bar. An icon-only bar is acceptable only when the brand already ships it, every symbol is unmistakable, and each has a screen-reader name.
- A floating tab bar needs bottom padding on every scroll view so the last item clears it.
- Safe areas at the top, bottom and in landscape. The system back gesture always works.
- Respect the platform's idiom for pickers, share sheets, alerts and back. Brand lives in colour, type, pictures and wording.
- Tablets get two panes or a capped width, not a stretched phone.

Illustration that moves, for the few moments that carry meaning: [lottie.md](lottie.md).

## Checklist

- [ ] No raw colour, size or spacing in the screen; every value has a role name
- [ ] One focal point, one primary action in thumb reach, uneven rhythm
- [ ] Small phone (360 wide), large phone, tablet, landscape, largest text size
- [ ] Safe areas and bottom padding: the last item is reachable
