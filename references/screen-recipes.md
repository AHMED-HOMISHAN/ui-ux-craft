# Screen recipes: anatomy with measurements

How the good version is built, part by part. Use it with the product's own identity ([identity.md](identity.md)).
Sizes are dp, pt or px. Text sizes: [type-scale.md](type-scale.md). Change a number when the product's system says so.
**A recipe says what has to be there, not what it looks like.** The contents and the reasons hold; the order, the proportions and the shapes are a first suggestion, and the product's world decides them ([identity.md](identity.md) §8). Two products built from this file shouldn't be recognisable as cousins, and neither should look like [the showcase](../assets/web/showcase/index.html).

## 1. Parts

| Part | Anatomy |
| --- | --- |
| **Home header** | **The product is named here:** its mark 40 (radius 12, on the identity colour, drawn from its world) · its name 16 at 700 · under it the greeting with the person's name, 13 quiet. Both in the height of one row · at the far end one or two round buttons 40 with an icon of 22 to 24: notifications, search, support; 48 touched, radius 12, surface fill, no border · unread dot 7 with a ring of the surface colour. A symbol beside the **person's** name instead reads as their picture or as a button. The light and dark switch belongs in settings |
| **Identity card** | Surface, faint motif, padding 14 to 16, height 150 to 170 · small label 13 in the accent · main line 24 at 700 · one line 13 that says why it matters ("No moon, so the faintest stars show") · **one real button 44 in the accent, worded as the action** ("See the trips that night"), not a strip with a fact and a chevron |
| **An offer and a booking** | They never share one face, even in the same place on home. **Offer** ("Nearest free time"): the accent button, worded as booking it. **Booking** ("Your next visit"): a badge with a check and the word "Confirmed", what will happen in words ("Arriving between 4 and 6 pm"), the service, and a quiet button that opens it. Cover the dates with a finger: which one is booked must still be clear |
| **Section header** | Title 16 at 500 · "See all" 13 in the action colour at the far end, 44 touched · 14 to 20 above, 4 to 8 below |
| **Picture card** | Padding 8, picture 16:11 with radius 11 inside a card of 18 · tag on the picture over a dark wash · name 14 at 400 · quiet fact at one end, price 17 at 700 with a small currency at the other, or the fact that decides where there is no price (time, distance, places left) · **the cut is designed:** whole cards fill the screen (two of about 46%, or one of 80%), and the part of the next one that shows is narrower than the space before its text, 12 to 16. Then the edge crosses a picture, never a word or half a price |
| **Row group** | One card, rows 54–64, drawn icon 28–32 or picture 44 at the start, two lines, chevron 16 or value at the end, hairline inset to the text. Not one card per row |
| **Facts** | One card, three columns, caption over a 16 value at 500, hairlines between, padding 10 |
| **Timeline** | Time in tabular figures · node 10 with a ring · 2 px line · title and quiet line. The important moment has a larger, filled node in the accent |
| **Date tile** | At least 72 wide (under that the check touches the number: show fewer days, or scroll them), radius 14. **The number leads,** 16 to 18 at 400; the weekday 13 under it, then one hint 13. In that order the check in the corner covers neither, even on the longest weekday. The hint is something about that day which is **understood without a legend**: words or a number first ("2 times", "Full", a price). A symbol (a moon phase, a cloud) is an addition to the words ("No moon", "Half moon"), never instead of them. What is the same on every tile (the month) goes into the question. Selected like every other choice |
| **Time tile** | The choice tile at 48 high and 88 wide or more: the time, and "Booked" under it when it is taken. Grouped by morning and evening. Web: `.tiles.times` |
| **Choice tile** | One component for every option ([surfaces.md](surfaces.md) §4). Tile: at least 72 high, radius 14, icon 36 to 40, name 14, one quiet line. Row, when it needs explaining: 60 to 70 high, icon 32, name 14, consequence 13 ("With breakfast, +120"). No empty circles at rest |
| **Stepper** | A card: what is left at the start, − number + at the end, buttons 40 drawn, 48 touched, their signs 18 and as strong as the icons around them |
| **Progress of steps** | Bars with names. Three states told apart without comparing blues: **done** has a check and the success colour, **now** has the action colour and weight 500, **next** is grey |
| **Price breakdown** | Before the confirming button, whenever the total has more than one part: each part with its quantity ("Trip, 2 people · 360", "Tent, 2 people · 240"), a hairline, the total and when it is paid. A short form of it stands over the total in the action bar ("Trip 360 + tent 240"), so nobody has to scroll to learn why it is 600. **After booking it is still one tap away:** the total on the receipt and in the details is a button in the action colour with a small chevron, and opens a short sheet with the same parts ("180 × 2 people"), the total, and how it is paid. The receipt itself stays short |
| **Price before commitment** | Known **where the service is chosen,** before a date or an address is asked for, in the most exact form **the owner gave**: fixed ("120"), a start ("from 120"), a range with what moves it ("120 to 180, by engine size"). **No number from the owner, no number on the screen,** "from" and "about" included: people hold a business to what they read. Then the first step says who sets the price, when, and that work waits for a yes, with the visit's own cost only if it is known. A demo that needs numbers marks each one "Sample price" in words, beside it, until the owner approves it. A time or a duration doesn't replace a price |
| **Arrival window** | A sentence: "Expected between 4 and 6 pm", with how long the work takes as a separate fact. Never a vehicle and a house joined by a line with a time at each end: that reads as a two-hour drive. A route is drawn only when it is live |
| **Saved things** | What someone owns and uses again (car, address, passenger, pet, card) is picked, not retyped: saved ones as choice tiles with name and one telling detail ("Camry 2021", "plate ends 482"), the last used selected, "Add a car" as the last tile. Details: [components-more.md](components-more.md) §3 |
| **Action bar** | Fixed, surface, no line on top, padding 10/16 · caption over price 17 at 700, or what is left to answer ("3 to go") · button 48 high, radius 14, about half the width |
| **Tab bar** | 58–62 high in all. Three to five destinations; **with only two, add the main action as a filled button in the same bar.** On a screen that shows its own main button it goes quiet: a neutral grey fill with the main text colour, not the tint, which means "you are here" in this bar. Icon 24 (one-colour set: 22) over label 11.5 · unselected: outline state · selected: filled state, label at 500, a tinted shape behind · floating (radius 20, the one shadow) or attached. **Under a floating bar the page fades into its background** (a gradient about 110 high), so no row looks cut, and the list ends with room for the whole bar, which grows with the text size. In dark it rises a step over the cards: the inset colour |
| **Ticket, or its equivalent** | A plain card that reads as a receipt: name 16 and date, facts as label and value, reference number easy to copy. **Everything the person will look for on the day:** where and when to meet, when it begins, when and how they return, which option they chose, how many, what is left to pay. Two times that differ (meeting, arrival) are never shown as one. **One** small trait of what the paper version would be in this trade (a perforation, an eyelet, a stamp, a torn edge) in the neutral colours. No scene and no colour field |
| **Field** | Label 13 above in the second colour, 8 apart · box 48, radius 14, filled, no border · focus: 2 px in the action colour · 16 between groups, 6 to 8 between a question and its answers: the gap between groups is twice the gap inside, not four times |
| **Address** | Two ready ways first: **"Use my location"** and **"Pick on the map"**, side by side. Then a map preview about 120 high with the pin and the address found, "Change" on it, and one field for what a map can't know (building, floor, landmark). Saved addresses come before all of it ([components-more.md](components-more.md), Address) |
| **Sheet** | Radius 24 on top, handle 36×4, title 16, content, its own action bar |
| **Message sheet** | Every confirmation and alert: a floating card at the bottom, drawing 64, title, one or two lines, two equal buttons ([components.md](components.md) §4). No centred dialogs |

**How much must fit** on a 390 × 844 phone, or the parts are too big: home shows the header, the whole identity card, the whole first picture card and the start of the next section; a booking form of four short questions, each one row of tiles or one field, shows all four above the action bar. Where an answer takes two rows or the identity surface stands above, the first two questions show whole, and the rest takes no more than one more screen.

**And how empty it may be.** White space separates groups; a band that takes a third of the screen while the facts crowd at the top says the screen is unfinished. `python3 scripts/empty_space.py shots/*.png` points at bands over **15% of the height**, on 390 × 844 in the state people see longest (filled, not only untouched). **It is a question, not a fault:** a short answer, an empty list, a sign-in or a game may be right with more air, and then it stays and the report says so. Never fill a band only to pass the number. When the screen really is unfinished, cure it in this order:

1. **Merge.** A step with two short questions is not a step. Split a form only when it doesn't fit one screen and a little scroll.
2. **Add what the person needs there,** from the table. Every line is true and useful that minute; if it could be cut without anyone asking for it, it is filler. An ending has something to say too: under a cancelled booking, the nearest free times.
3. **Give back size and air** where compactness went too far: the second line on options, 24 to 28 between groups.
4. **Put the last button at the thumb,** at the bottom, so what is left sits above it and not under it.

Not cures: stretched cards, items pushed apart to the edges, a large picture, tips nobody asked for, the same facts twice.

| Screen that goes empty | What belongs there |
| --- | --- |
| Choosing a service, a car | Saved cars as tiles and "Add a car" · what the service includes, how long it takes, the price or how it is set |
| Choosing a time | The time in the same step as the day · how the arrival works ("We call 30 minutes before") · what is booked so far as a summary: service, car, price |
| Confirmation | The receipt · place with directions · what to prepare for the visit ("Leave the car where it can be reached") · calendar |
| List with one booking | The next one large with its actions · how to prepare for it · past ones, with "Book again" |
| Empty list | The message under the screen's own title, then how it works in three lines or two real options |

## 2. Screens, top to bottom

**Home.** Answers "what now?" in the first screenful, then shows what else there is. What leads is the thing this product is about, and only one of these: the next date, the balance, a large picture of one thing, the search, the map, the board of a game. The usual form: header · identity card about the person's next or best thing · what they can order: a strip of 3 to 5 cards **when there are real photos**, otherwise a grid of compact tiles with a distinct icon, name, time and price · a row group or tiles in a different shape · tab bar. The first screenful holds the header, the whole identity card and the start of the strip.

**No tab bar** when there is one place to be: a game, a single tool, a product of one page, a kiosk. Home is then the thing itself, the rest opens over it, and the way back is always in the same corner.

**Detail** of something being chosen. Picture to the edges, 220–250 on a 390 × 844 phone and never over 30% of the height, floating round buttons · sheet overlapping it by about 26 · name 20 with one status pill · one quiet line · facts · description, 3 lines at most · what will happen, as a timeline · action bar.

**Booking, checkout, any form.** Back and title · named steps as bars with labels · **the chosen thing as a row with its picture and "Change"** · then one question per group, worded as a person would ask it ("Which night?"), each with the control that suits it, answered by options that repeat the answer ("Yes, in a tent", "No, I go back the same night") · help that reacts to the answer ("No moon tonight: best for faint stars") · action bar with the running total. The price, or how it is set, is there from the first step. Plain inputs come last, and only where typing is unavoidable. **A long form** is first grouped under two to four section titles on one page ([surfaces.md](surfaces.md) §3). It is split into named steps only when an answer decides what comes next, or when the groups together take more than about two screens; an answered group may also fold into one row with "Change". What was answered last time (car, address, phone) comes back as a ready choice, never again as an empty field.

**Confirmation** (the receipt; for the scene see identity §8). The check finishing itself once (72 to 96), a title and one sentence · the receipt card · what can be done with it, as rows: add to calendar (through the system's own calendar screen, so no permission is asked; in Flutter that is a small package, so ask first, or leave the row out), directions, change the time, cancel · one button **named after where it goes** ("Go to my trips", "Back to home"), matching what it really opens, not "Done"; a product of one page has nowhere to go, so it has no such button. Everything above the fold on a 390 × 844 phone.

**Cancelled.** Its own screen state, never the empty one or the success one with other words:
- the thing with an ×, and drained of its colour: a pale ticket, the × small in the warm accent. Calm, not red: red belongs to the question before, not to the outcome. No celebration, no animation;
- "Your booking is cancelled" and the money in one line ("You paid nothing", "120 comes back within 5 days");
- **which one,** on a small card: name, people, date;
- the way on, in words that fit someone who just cancelled: "Explore other nights", not the invitation a newcomer gets;
- the next section close under it, 20 to 24. Said once: coming back later shows the ordinary list or empty screen.

**Details of a booking or an order.** No cover picture: it was chosen already, and the space belongs to the facts. A thumbnail 44 beside the name is enough. Status first, with what happens next in words · the facts · the place as a map preview with directions · **"Change time" as a tinted button and "Cancel booking" as text in the danger colour, both visible without opening a menu** · the rule beside them in one line ("Free until 6 hours before"). Cancelling asks once, in a message sheet, names **which** one (date, people, option) and says what it costs. Past the limit, the buttons give way to the reason and a way to call.

**Sign-in.** Header in the identity colour, 35–40% of the height: mark, welcome 24, one line, an illustration at the far end · card overlapping it by 24–48 with one or two fields · primary button · one quiet alternative.

**List of orders or bookings.** Title · tabs by state · the next one larger, on a plain card, with its **two actions on it** (directions or call, change) · the rest as rows: thumbnail or icon 44, name, date, and the **next step** as a coloured line. No motif and no second identity surface.

**Account, profile.** The screen that turns into a generic settings page first. What keeps it in the product:
- **the person on the identity surface,** one row high (90 to 100): picture 64, name, phone or email, "Edit" as a quiet button on it. No motif, at most a few faint specks of the product's world;
- **a picture from that world** until they add their own (a ringed planet, a boat, a key tag), in the hand of the icon family. It stands for the person, so it never appears beside their name elsewhere as a logo;
- what is theirs first (saved people, cars, addresses, reminders, payment), then the app (appearance, language), then sign-out;
- **appearance as three options with drawings:** sun, moon, device. Filled on the chosen one, outline on the others, like the tab bar. On a narrow phone the drawing stands over the word in all three;
- **sign-out** has its own icon (a door with an arrow, pointing out towards the end of the line) and red text, without a fill or a box.

**Game, or a child's screen.** One task on the screen, as large as it can be, and no tab bar.
- **Say it and show it.** Someone who can't read yet needs the instruction spoken, with a button to hear it again, and a hand or an example that does it once. Sound starts after the first tap, and everything works with it off.
- **Big and forgiving:** things to press or drag 64 or more, 16 apart. A drop near the target counts. Everything dragged can also be tapped, then tapped into place.
- **A wrong answer is part of playing:** the piece goes back by itself, the sound is soft, and after two misses the right place hints. No red, no ×, no lost points, no "wrong". The red border and the shake are for forms.
- **Progress is a thing that fills** (steps on a path, stars in a jar), and what was finished stays finished.
- **The end of a level is the reward:** a scene is right here (identity §8), under two seconds before "Next" can be pressed, and it can be skipped.
- **For the adult:** settings, buying, links out and anything about the child's data sit behind a question a small child can't answer. No ads, no streaks, no timers that push, no photos. A name only to tell children on one device apart: a first name or a nickname, kept on the device, and said so beside the field.

**Wallet.** Identity card with the balance as the one hero · two or three round actions · history grouped by day, additions in the success colour with a plus sign.

**Dashboard.** One sentence or number that answers the day's question, on the identity surface · what needs a decision, each with its button · one chart · the rest as a list.

**Empty.** Illustration 96–140 · title 16 · one sentence · one button, as one group a little above the middle. Under the same header. If it is the first visit and the screen still looks bare, add what helps them start: two or three real options as a row group, or how it works in three short lines.

**Settings.** The person on top · groups by meaning, each row with its drawn icon · current value at the end of each row · sign-out alone at the bottom.

## 3. Why it feels designed

- **Contrast of scale:** something at 24 beside something at 13. When everything is 16 the eye has nowhere to land.
- **Contrast of surface:** one deep field among white cards on grey. All white is empty; all coloured is loud, and in dark mode one hue everywhere is mud.
- **Contrast of shape:** a wide card, then narrow ones, then a list. Three identical blocks in a row is the limit.
- **Inner alignment:** text lines up with text down the screen, across different cards.
- **Information as decoration:** a moon phase, a ring of days left, a route. It is beautiful because it is true.
- **Every number has a neighbour** that gives it meaning: "85 km" beside "an hour and a quarter".

## 4. Common ways it goes bare

| Symptom | Cure |
| --- | --- |
| Title, inputs, button | Add the chosen thing, turn choices into tiles and cards, add the result bar |
| Grey on white everywhere | Add the identity surface and colour in the pictures; or ask whether this product's page should have a colour (identity §8) |
| Every part has an outline, like a form | Remove them all, then give back only what is selected ([surfaces.md](surfaces.md) §2) |
| Everything is semibold | Regular by default, 500 on what heads a group, 700 two or three times ([surfaces.md](surfaces.md) §3) |
| Browser or Material defaults showing | Style every control in the family: radio, checkbox, date, select, switch |
| Rows of text only | A lead picture, figure or drawn icon |
| Everything at the top, half the screen blank | Merge thin steps, then add what is needed there (§1, "how empty it may be") |
| Generic icons that say little about the product | The drawn family in the brand's colours, with five or six objects from its world |
| One text size | Four roles, with a jump between them |
| Big letters, big buttons, big icons, and little on the screen | Back to the sizes in §1. Emphasis comes from weight, colour and space, not from making everything larger |
| A large empty middle | Bring the action bar down and give the space to a picture or to the next useful thing |
| "Long content", "Item 1" | Real sentences, names and prices. Design with the truth |
