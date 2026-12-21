# Interface icons

**Applies by itself** whenever a mobile, web or desktop interface is designed, built, changed or
reviewed, in new and existing projects. The launcher icon is a different thing: [patterns.md](patterns.md).

## 1. Look at every icon in scope

- Review the icons on the screens the task touches, including tabs, notifications, invitations, account and support where they exist.
- **Building or changing:** add the missing icons where they make something easier to understand, and improve the vague or mismatched ones, without waiting for a separate request. Stay within the task's screens.
- **Review only:** change nothing. List the problems, each with its suggested icon.
- Icons are added for understanding. A label that is already clear, or every heading in a list, does not need one.

## 2. Two kinds, two treatments

| Kind | Examples | Treatment |
| --- | --- | --- |
| **The product's things** | Home, bell, people, support, wallet, invitation, order, and whatever its world holds | **A family drawn for the product** (§3): this is where an app stops looking like every other app |
| **Utility marks** | Chevron, back, close, plus, minus, check, share, filter, eye | One ready-made set (§4), single colour, unnoticed |

A new product or a redesign gets the drawn family. An existing product keeps its icons, and a missing one is drawn in their hand. When there is no time to draw, use the ready-made set for both, and say so.

### Style comes from the product

- Take it from the app's identity, audience, colours and shapes. If an icon family is already in use, extend that family.
- **Preferred character when the brand allows it: gentle and soft.** Rounded ends and corners, and pastel tones derived from the brand's own colours.
- **A playful touch where the moment suits it,** such as a smiling bell on an empty notifications screen. How far it may go is in §3.
- **Serious symbols stay plain and familiar:** warnings, security, payment, deletion, errors. No smiles, no pastel that weakens them.
- A field tool, a bank or a medical app gets the soft shapes without the playfulness.
- **Ink with pastel fills is the default, not the only hand.** A precious or sharp brand may take a fine line, solid shapes or one colour ([identity.md](identity.md) §8): the same objects and the same two states, with the fill roles set to none or to the ink.

## 3. The drawn family

Choose one family for the product's objects. Follow the existing brand and the user's reference.

### Accented outlines

Use the [55 line icons](accent-icons.md) for neutral outlines with one contrasting detail.
The shortcuts keep their centres transparent.
The 11 tab designs have a filled shape for selection. Follow the sizes, stroke widths and palette in that guide, then check §§4–8 below.

### Pastel illustrations

Small illustrations that share one hand: **a dark ink outline with soft pastel fills.** They say what the product is like before a word is read. Ready code with 34 drawings: `assets/web/drawn-icons.js` and `assets/flutter/drawn_icon.dart`. See them in use in [the interface example](../assets/web/showcase/index.html).

| Rule | Value |
| --- | --- |
| Grid | 40 × 40, about 3 clear at the edges, every end and corner round |
| Ink | One colour: the brand's darkest shade, never black. Width 2.15 filled, 3.1 outline (an empty shape in a grey line looks thinner than a filled one, so it gets more) |
| Fills | Roles, not colours: brand pastel, warm accent, light wash, counter hue, paper, soft danger. Two or three per drawing |
| Two states, one drawing | **Selected or featured:** filled. **Unselected:** the same shapes, empty, in the quiet text colour, without the face |
| Opposites | The same object with a badge in the corner: a check on the brand colour, a cross on soft danger. Invitation accepted and declined, shield safe and unsafe |
| Sizes | Tab and top bar 24 · row 28 to 32 · choice tile 36 to 40 · shortcut grid 36, the largest outside an illustration. It carries its own colour, so it needs **no tinted tile behind it** |

**Make it this product's, not the kit's:**

1. Put the three families of the colour plan ([identity.md](identity.md) §6) in the six fill roles, so some roles share a hue, and the brand's darkest shade in the ink. The whole family changes at once.
2. **Draw five or six from the product's own world** ([identity.md](identity.md) §2): a tent and a mountain for night trips, a tooth and a brush for a dentist, a sack and a scoop for a roaster. Those are what people remember.
3. Delete the drawings the product doesn't use, the whole kit if it uses none. The tests that come with the kit don't depend on any of them.

**A face** is two short eyes and a small smile. It belongs on people, the bell, support, the moon, a star, a shopping bag. **Never** on a lock, a shield, money, a warning, deletion, health or law. One or two faces in view at a time. A bank, a clinic or a field tool takes `face: false` and keeps the soft shapes.

**Dark mode:** the fills stay, the ink goes darker than the card, and the shapes hold by their colour. A line with **nothing behind it** (a handle, a ribbon, a slider) would vanish: give it the `free` colour, which is the ink in light mode and the brand pastel in dark. Look at every drawing on the dark card; this is the fault that always hides. The same happens **in light mode on the dark identity surface**: icons there take the dark set.

**High contrast** setting: the outline gets thicker. **Right to left:** objects are not mirrored.

A pastel is a fill, never a line on white: a pastel stroke on a light background fails contrast. The ink is what carries 3:1; in dark mode the fill does.

## 4. The utility set

- **One set per app.** Candidates with soft shapes: Phosphor, Solar, Lucide, Tabler, Material Symbols Rounded, SF Symbols (Apple platforms only, by its licence). Check the licence.
- One stroke (1.5 or 2), one corner character, one level of detail. Sizes are tokens: 14 in a badge, 16 beside small text and for a chevron, 18 in a row or field, 20 in a round button, 22 in a tab. 32 and up is an illustration.
- **Optical size, not only the box:** a circle and a square of the same 24 look different. Adjust until they look equal and centred.
- Icon weight matches the text beside it. The gap to the label is fixed (8), and labels line up in a column.
- Vector files tinted by the theme. **No emoji as interface icons:** they change between systems and ignore the theme.
- Brand logos are official files, never redrawn or recoloured.

## 5. Meaning

- **Use the symbol people already know:** magnifier, bell, cart, trash, gear. Familiar beats original.
- **The word decides the symbol, not the product's world.** "Appointments" is a calendar, even where the app hands out workshop tags; a tag beside that word reads as a price. World objects are for what only this product has.
- **An action is drawn as the action.** Cancelling shows the thing with an ×, a finished one with a check (`calendarNo`, `calendarYes`, and the `n` and `y` badges for any drawing). **A question and its outcome differ too:** before cancelling, the × is on the danger colour (`calendarNo`); once cancelled, the thing is pale and its × warm (`ticketNo`). The same ticket in full colour over "Cancelled" reads as "booked". A plain calendar over "Cancel your booking?" says nothing.
- **Name what you drew, aloud.** A nebula that a stranger calls a flower is wrong, however pretty: give it what only a nebula has (no symmetry, torn edges, stars around it).
- **Small signs are as strong as the drawings beside them:** a hairline + next to a 2 px family looks broken. Thicken the sign, or draw it.
- **Nothing symbolic beside a person's name,** and no sun or moon where it could be taken for the theme switch.
- **Siblings must differ in outline.** Sedan, SUV and pickup, or three kinds of pipe: fill each with black at the size it ships. If two blots look alike, exaggerate the one part that differs (a long low boot, a tall square back, an open bed), drop what they share, and draw them larger, 36 to 40. The same goes for a list of things of one kind (three constellations, three pipes): dots and lines at 44 are one picture three times, so draw what each is known for, in its own outline **and** its own main colour. If they still need a second look, use photos or words alone.
- One symbol, one meaning across the app. A heart is not "favourite" here and "health" there.
- Uncertain? Show the icon alone to someone, or ask what it means without its label. If the answer varies, add a label or change it.
- **The selected tab differs by shape too:** filled against outlined, not colour alone.
- **Opposite actions differ by shape:** lock and open lock, eye and crossed eye, bell and crossed bell, plus and minus. Not green against red.
- Avoid symbols that do not travel: hand gestures, animals, piggy banks, and letters, unless letters are the subject.

## 6. Drawing one that is missing

1. Search the family first, under synonyms.
2. Draw on its grid (40 for the drawn family, usually 24 for a utility set), with its stroke, ends and corners. In the drawn family: the object behind first, then in front, then small marks; shapes people know, simplified.
3. One idea per icon. Remove parts until it stops being recognisable, then put the last one back.
4. Test at the size it ships, beside its neighbours. If it stands out, it is wrong.
5. Save it in the shared icon set with a name for its meaning (`ic_invite_friend`), not its look.

## 7. Access and direction

- Every icon button has the full target ([accessibility.md](accessibility.md) §3) and a clear name for the screen reader: the action, "Delete address", not "bin".
- An icon beside text that says the same thing is hidden from the screen reader, so nothing is read twice.
- Contrast 3:1 for icons that carry meaning, in both modes.
- **Mirror only what changes meaning with reading direction:** back, forward, chevrons, send, reply, undo, a list's indent. Not clocks, check marks, play, search, logos or real objects.

## 8. Before delivery

- [ ] Opened **at real size** in the interface or a preview, light and dark. Not judged from an enlarged drawing
- [ ] Contrast, meaning, selected and disabled states checked; siblings told apart as black shapes; selected and unselected tabs look like one family, neither thinner
- [ ] Each icon fills 55 to 65% of the box it sits in: 24 in a 40 button, 28 in a 44 thumbnail, 36 to 40 in a tile 72 high
- [ ] One drawn family and one utility set, each with one stroke and optical size; aligned with the text
- [ ] Drawn family: recoloured for this brand, five or six drawings from its world, no face on anything serious, no line lost in dark
- [ ] Names read by the screen reader once, decoration silent
- [ ] RTL: only directional icons mirrored
