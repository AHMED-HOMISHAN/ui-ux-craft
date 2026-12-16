# Surfaces, hierarchy and selection

Read before styling any screen. [identity.md](identity.md) gives a product its character; this file keeps that
character from becoming noise. Its looks are **defaults**: [identity.md](identity.md) §8 says which of them a product may
change, for what reason, and what holds anyway. An existing product keeps its own background and card style.

## 1. The page: grey in light, black in dark

By default the light page is neutral and the dark one is black or as good as black. The brand's hue lives in the action colour, the selected tint and **one** identity
surface, not in the background, the cards and the text at the same time.

| Role | Light | Dark | For |
| --- | --- | --- | --- |
| Page | `#F2F2F2` | `#000000` | Behind everything |
| Surface | `#FFFFFF` | `#1C1C1E` | Cards, fields, bars, sheets |
| Inset | `#F2F2F2` | `#2C2C2E` | A quiet part **inside** a card; a field or option inside a card |
| Line | `#E4E4E6` | `#38383A` | Hairlines between the rows of one card |
| Text | near black, may carry the brand's hue | `#F5F5F7` | |
| Second text | `#5A626E` | `#B4B8C0` | 4.5:1 in light, **7:1 in dark**: grey on black looks weaker than its number |

**Dark mode is checked as its own design:**

- **The steps must be visible.** In dark, surface against page at least 1.2:1 and inset against surface at least 1.2:1; in light 1.1:1 is enough, because white on grey is easier to see. Compute them: `contrast.py --list` takes a minimum at the end of each line (`card on page, dark  #1C1C1E  #000000  1.2`). Two dark blues a shade apart look like one on a phone in daylight.
- **Two grounds, choose one.** *Neutral:* the table above, for most products. *Tinted:* when the product's world has a colour of its own (a night sky, the sea) and grey cards make it feel like another app, keep the page almost black with a trace of that hue and give the cards the hue at low strength, with the same steps: `#04070D`, `#131F33`, `#21304B`. If the action is that hue too, it needs a clearly lighter tint, or everything is one colour.
- **A coloured page** (identity §8) keeps every number here, measured on its own colour: cards a visible step from it, second text 4.5:1 on the page **and** on the card, the line that means selected 3:1 on both. A strong page wants white or near-white cards and a dark ink rather than tinted cards. The page and the identity surface are both large, so their hues are neighbours or the page is so pale that it is nearly grey ([identity.md](identity.md) §6). The action keeps the main hue. **Danger, success and links stand on the page too:** compute them there, not only on a card; a red that passes on white can be 3.5:1 on a green page. Use one shade that passes on both. In dark it becomes the tinted ground above, not the same bright page.
- **The identity surface still stands out:** at least 1.5:1 against a card and against the page. On a tinted ground it has to be brighter and richer than in light mode, and the accent does the rest.
- A sheet or a floating tab bar over a card rises one more step (the inset colour), because a shadow does not show on black.

## 2. Space and fill before borders

A screen where every part has an outline reads as a data-entry form. Separate things in this order, and stop at the
first that works:

1. **Space:** 8 inside a group, 20 to 24 between groups.
2. **Fill:** a white card on the grey page; an inset fill inside a card.
3. **A hairline,** only between rows that share one card.
4. **A border,** only to say something: **focused, selected, rejected.** At rest, nothing has one.

- Cards, tiles, options, fields, round buttons and bars carry **no border at rest**. Depth is the fill; the one shadow belongs to what floats.
- **No box inside a box.** A field in a card is an inset fill, not a second outline. Facts in a card are text in columns, not small cards.
- **Fields without an outline** keep a visible label above, a fill that differs from what is behind it, and a hint inside. When the product has to pass a formal accessibility audit, or the system asks for increased contrast, give them a 3:1 border: a fill alone does not reach it.
- Count them: on a finished screen at rest, zero or one outlined element.

## 3. Four levels, three weights

A screen where titles, questions, names and buttons are all bold is tiring, and nothing leads. Forms suffer most.
**Regular is the default.** A heavier weight has to be earned:

| Level | Weight | What |
| --- | --- | --- |
| **1. Leads** | **700** | The screen's title 20 (16 beside a back button), the hero line 24, the price or total 17. Two or three on a screen, no more |
| **2. Heads a group** | **500** | Section titles and questions 16, card and sheet titles 16, the button 14, links, the **selected** option, a value that answers ("6:30") |
| **3. Read** | **400,** main text colour | Names of services, options and rows 14, typed text |
| **4. Supports** | **400,** second text colour | Help, dates, units, field labels 13, captions 11.5 |

- Size separates 2 from 3, colour separates 3 from 4. Neither needs more weight.
- 500 is a medium, not a second bold. If the family has no 500, or its 500 can't be told from 400, use 600. If the family is drawn heavy (Readex Pro, Cairo), never go over 500 at level 2. Load the three weights that are used: a missing one is faked or silently replaced.
- One filled button on a screen. The second action is a tint without a border, the third is text.
- Long form: group it under two to four section titles ("The car", "The visit", "Where and who"); the field labels inside are level 4. Seven equal questions in a row have no shape.
- **Count:** on the finished screen, 700 appears two or three times. Then blur it: first the hero or title, then the current choice or price, then the button.

## 4. One way to say "selected"

Every option in the product, whatever it holds (a car, a day, a time, a service, a payment method), uses the same
four signs together:

1. the fill turns to the tint of the action's own hue,
2. a 2 px line in the action colour,
3. the check, 18 to 20, in the action colour, **in the same place**: the top end corner of a tile, the end of a row,
4. the name goes from 400 to 500.

- Build it once ([choice_tile.dart](../assets/flutter/choice_tile.dart); `.choice` in [parts.css](../assets/web/parts.css), which the framework components use) and use it for all of them. No yellow ring for days and a check for cars.
- **At rest:** surface fill, no line, no empty circle. **Unavailable:** the same fill at 45%, so the tile sinks towards what is behind it, quiet text, one word that says why ("Full"). Not the inset colour: on the page that is the page's own grey in light, and the brightest tile in dark. **Rejected:** the group's red line ([validation.md](validation.md) §4).
- A tile doesn't change size when it is selected.
- A status pill is the same case: on the page it takes the surface colour or its status tint, never the inset grey, which can't be seen there.
- **Not answers, so no line:** tabs and segmented controls show where you are, always exactly one: tint and weight, no check. A filter chip is on or off beside others that may be on too, so it adds a small check or ×.

## 5. Pictures earn their space

- **One picture leads a screen,** at most a quarter of its height, 30% on the page of something being chosen (a trip, a product), **and a surface is as tall as what it says:** a card that holds one date and one fact is 150 to 170, not 190. The rest is information, with icons.
- **Information first.** If hiding the picture loses nothing the person needs to choose, it gets smaller or goes. A strip of services without real photos is better as compact tiles: a distinct icon 32, name, time, price.
- **Never the same object twice on a screen,** and never one scene with a different tool in front of it. Draw what differs: the battery, the tyre, the oil drop, not the car each time.
- **Lines behind text are felt, not read:** at most 35% strength, and the centre of the pattern stays clear of the words. If it has to be looked past, it is too strong.
- **The motif appears on one screen,** the home's identity surface, and on the launch screen. A product of one page has it at the top of that page, until the thing is done. Not again in lists, details and confirmations. The identity **colour** may return once more, behind the person on the account screen, without the motif.
- **A confirmation is a receipt when people come back for its facts** (a booking, an order, a payment): the check and one sentence, then the details on a plain card, then what can be done with it. No scene, no full-width colour field; its signature is one small physical trait ([screen-recipes.md](screen-recipes.md) §1). Where arriving is the reward (a level, a goal), it may be a scene: identity §8.

## Checklist

- [ ] The page is the default, or a coloured one with its reason; the steps between page, card and inset computed in light and dark
- [ ] At rest, no outlined boxes; no box inside a box
- [ ] Blurred, the screen has one first thing; 700 two or three times, everything explanatory at 400
- [ ] Every kind of option is selected the same way
- [ ] One leading picture; no object drawn twice; the motif, as a pattern, only on home
- [ ] In dark, second text reaches 7:1 and the brand's hue sits in one surface and the actions
