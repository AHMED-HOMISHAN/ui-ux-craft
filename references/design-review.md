# Design review: what to remove, what to add

The second pair of eyes. Run it after a screen is built, and whenever someone asks to improve, polish or
review one. It ends in **orders**, not opinions: remove this, add that, with the value. The goal is a
screen that does not annoy, that the eye enjoys, and that could only belong to this product.

## 1. Look first

Open the screen on a device, emulator or browser and look at the picture, light and dark. If it cannot
be run, review the code and say the review is of code only.

Then decide how much to change:

| What you see | Do |
| --- | --- |
| **Designed, a few slips** | Polish: fix only those. Palette, type and layout stay |
| **Bare:** correct, but below its row in [identity.md](identity.md) §7 | Not a polish. Build the missing parts (identity surface, motif, picture, signature) before touching spacing |
| **Generic or noisy in many places** | Redesign: write the five direction lines ([web-ui.md](web-ui.md) §2) and wait for a yes |
| **Good** | Say so. Two or three small suggestions at most, applied only if wanted |

A refactor or bug fix keeps the existing look. Never change a good screen to make it different.

## 2. Remove

| Sign | Order |
| --- | --- |
| Violet-blue gradients, gradient text, glows, colour blobs | One plain surface; the accent only where it means something |
| **Oversized:** 16 to 18 body text, 54 buttons, 40 icons, half a section per screen | Down to the sizes in [type-scale.md](type-scale.md) and [screen-recipes.md](screen-recipes.md) §1; keep the touch areas |
| Emoji as icons or in titles | An icon from the family, or nothing ([icons.md](icons.md)) |
| Everything in a card, cards in cards, equal grids | Space and dividers; vary sizes; one thing leads |
| A colour or shadow on every element | One accent, one or two uses; one depth system |
| Outlines on cards, options, fields and buttons at rest | None. Space and fill; a line only when focused, selected or rejected ([surfaces.md](surfaces.md) §2) |
| Bold or semibold on questions, names, buttons and links | 400 by default, 500 heads a group, 700 two or three times ([surfaces.md](surfaces.md) §3) |
| A symbol or logo beside the person's name | Their picture or initial, or nothing |
| A check here, a yellow ring there, a dot elsewhere | One look for selected ([surfaces.md](surfaces.md) §4) |
| The same drawing or motif again and again | Once. Distinct icons for the rest |
| A poster where people need the facts (a booking, a payment) | A receipt with actions |
| Dark cards that melt into a dark page | Cards a computed step up; the action a clearly lighter tint |
| Colours that don't belong together: a page, a button, a "selected" and a set of pictures from different sides of the circle | Three families at most, one job one colour ([identity.md](identity.md) §6). `scripts/color_families.py` finds them |
| A light and dark switch in the header | Settings |
| A home screen that never names the product | Its mark and name in the header |
| A carousel that cuts a price or a word in half | Two whole cards and a sliver of picture |
| "Required" in red beside an answered question | It leaves with the answer |
| A total with no explanation | Its parts before the button, and one tap away on the receipt |
| "Cancelled" under the same drawing as "Booked" or "Nothing yet" | Its own state: pale, with an ×, which one, the way on |
| An account page that could belong to any app | The person on the identity surface, a picture from the product's world, drawn options |
| Two dates or two numbers for one booking | One stored booking, read by every screen |
| A service with no price and no word about it | The owner's price or range, or who sets it and when, before the first question |
| A price nobody approved, shown as real | Take it off and say who sets the price; in a demo, "Sample price" beside it |
| The booked card and the offered one look alike | A "Confirmed" badge and a quiet button on one, the booking button on the other |
| A line from a van to a house with two times | "Expected between 4 and 6 pm" |
| Make, model and year typed on every booking | Saved cars to pick from, and "Add a car" |
| Half the screen blank under a crowded top | Merge thin steps, add the summary, saved things or preparation ([screen-recipes.md](screen-recipes.md) §1). `scripts/empty_space.py` finds them |
| A dialog in the middle of a phone screen | A message sheet at the bottom |
| A small label above every heading, capitals spaced apart | Delete it; the heading stands alone |
| Badges: "New ✨", "PRO", "Beta" | Delete, or one quiet word if it is true |
| Greeting headlines, hype, exclamation marks | The page's name, or what the product does |
| Unproven numbers, reviews, "trusted by" | Delete and ask for the source |
| Pulsing, floating, shimmering, all sections flying in | Still. Motion per [motion.md](motion.md) |
| Coloured stripe down the side of a card | A border or a tint of the state |
| Odd spacing: 13, 7, 31 | The scale |
| Several sizes and weights that almost match | Fewer roles, clearly apart |
| Mini charts and rings as filler | The number, its label, what it compares to |

## 3. Add

Removing is half the job, and on a bare screen it is the wrong half. First bring the screen up to the floor ([identity.md](identity.md) §7); those parts don't count against the limit. Then choose **at most three** more, only what it still lacks:

| Missing | Add |
| --- | --- |
| Nothing catches the eye | One focal point: a large picture, a hero number, one well-drawn chart |
| It could be any product | The signature detail: a route line, a ticket edge, a stamp. One, used consistently |
| Flat and lifeless | The product's real material: its photos, its colour in the neutrals, uneven rhythm |
| Cold | One gentle touch in an empty or success state: a soft icon, a kind sentence |
| Taps feel dead | Press response, a light haptic where it means something |
| Abrupt changes | A crossfade, or a number that counts to its value |
| Unclear next step | One primary action that says what will happen |
| Crowded | Space between groups, and less on the first screen |

**Budget: one bright element, one signature, one delight per screen.** If a fourth is tempting, one of the first three is weak.

## 4. Test it with four questions

1. **Swap test.** Put another product's name on the screen. If it still fits, the direction is too weak. Grey page, rounded white cards and one dark blue card fit anything: look at [identity.md](identity.md) §8.
2. **Squint test.** Blur it. The first thing seen must be the most important one.
3. **Bare test.** Cover the text. Is anything left worth looking at? If only boxes remain, it is not designed yet.
4. **Daily test.** Would this still be pleasant on the hundredth visit? If not, calm it.

## 5. The order of fixes

Floor → spacing → colour → icons → wording → type → layout → details → pictures → motion. Finish one across the whole screen before the next: rhythm changes how everything else looks, and wording decides how big a heading can be.

## 6. How to report

```markdown
## Design review: <screen>
**Verdict:** bare / polish / redesign / good as it is · reviewed on <device, modes, direction> or code only

| # | Order | Where | Why | Exact change |
| --- | --- | --- | --- | --- |
| 1 | Remove | Header | Gradient text carries no meaning | `textPrimary`, 20/700 |
| 2 | Add | Empty list | Dead end | Soft bell 96, one sentence, "Browse offers" |
| 3 | Fix | Price | 2.8:1 on white | `accentInk`, 5.4:1 |

**Keep:** what already works, so the fix does not break it
```

- Order by how much each one improves the screen. Ten good orders beat forty.
- Exact values from the project's tokens, never "make it nicer".
- If asked to build, carry out the orders, open the screen again and compare it with the list. Two rounds are normally enough.

## 7. Limits

- A default the product changed for a written reason ([identity.md](identity.md) §8) isn't a fault. Judge whether it works, not whether it is the default.
- The product's name, features, facts and order of sections stay unless the user asks.
- Removed decoration is not replaced by new decoration, and one trend is not swapped for another.
- Generated pictures that cost money need the user's yes, each time.
