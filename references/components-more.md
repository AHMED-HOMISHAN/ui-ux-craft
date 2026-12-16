# More widgets: data, menus, capture, trust

Continues [components.md](components.md), with the same shared rules (targets, states, direction, reduced
motion). Each entry says what it must do and the case that usually breaks.

## 1. Data

### Table
- Numbers align to the end with tabular figures, text to the start. The header stays while scrolling, and so does the first column when columns scroll.
- Sorting shows its direction (`aria-sort`) and survives a reload. Row actions are visible or in a "more" button, not only on hover.
- **On a phone** it becomes cards or a list with the two or three columns that matter, not a shrunken table.
- **Breaks:** an empty result after a filter, one very long cell, 10,000 rows.

### Bulk selection
- A bar says how many are selected, with the actions and "Clear". "Select all" says whether it means this page or every result. The result is reversible or confirmed with the number: "Delete 12 orders".
- **Breaks:** the selection after changing page or filter; some items failing.

### Accordion
- The whole header is tappable, the chevron turns, opening doesn't jump the page. Several can be open unless space forbids it.
- **Breaks:** an error inside a closed section ([validation.md](validation.md) §4); browser search.

### Chart
- A title that states the conclusion, values on tap as well as hover, direct labels when there are few. Loading, empty and failed states. Text summary for the screen reader.
- **Breaks:** one data point, all zeros, red against green.

### Timeline and status tracker
- Past, current and next differ by shape as well as colour. The current one says what is happening and when it ends.
- **Breaks:** cancelled half-way, a delay.

## 2. Menus and helpers

### Context and overflow menu
- Opens from its button and returns focus to it. Destructive items are last and apart. Long press is a shortcut for something also reachable by a button.

### Tooltip
- Names an icon or explains a word, never holds anything essential or tappable. Appears on focus too, stays while pointed at, and Esc closes it. On touch, use a small "i" that opens a popover.

### Popover
- Anchored to its control, flips at the screen's edge, closes outside and with Esc. On a phone it is usually a sheet.

### Command palette and shortcuts (web, desktop)
- Finds actions and pages by everyday words, shows the shortcut beside each. Everything in it exists elsewhere too.

### Sidebar and breadcrumb
- The current page is marked by more than colour. A collapsed sidebar keeps names in tooltips. Breadcrumbs from the third level down; in RTL their separators mirror.

### Coach marks
- One idea at a time, at the moment it helps, skippable, never shown twice. If a screen needs four, fix the screen.

## 3. Capture

### Camera and QR scanner
- Explain before asking for the camera. A frame, a torch button, and **a manual way in** (type the code, choose a picture). Success gives one haptic and moves on.
- **Breaks:** permission denied, a wrong kind of code, darkness.

### Signature
- A large pad with a baseline, "Clear", works with a finger, and locks page scrolling only while drawing. Offers typing the name where the law accepts it.

### Address and map point
- **Three ways in, in this order:** a saved address; **"Use my location"**, asked for on the tap with the reason; **"Pick on the map"**, full screen. Typing the whole address is the last resort, never the only way.
- On the map the pin stays in the centre and the map moves. A search box on top, a "my location" button at the thumb, the address found at the bottom with "Confirm this place".
- Back on the form: a still map preview with the pin, the address in words, "Change", and one optional field for the building, floor or landmark.
- **Location refused or off:** no dead end. The map opens on the city, with search; one line offers the settings.
- **What is sent** is the coordinates and the words, so a driver isn't left with "near the mosque".
- Flutter: `geolocator` with `google_maps_flutter` or `flutter_map`. Web: the Geolocation API with the product's map provider. Without a map key yet, build the flow with a plain placeholder marked as one, and say so in the report.
- **Breaks:** outside the service area: say so at once, not at payment.

### Saved cars, people and other things
- **First time:** asked inside the booking, and kept without a separate form ("Saved for next time", with a way to say no). **After that:** tiles to pick from, the last used one selected, and "Add" at the end. One saved item still shows as a choice, not as hidden text.
- **Adding is mostly choosing:** make, then model, then year from searchable lists, with "Not in the list" opening one text field. One free field for all three gives "camry", "كامري 21" and "Toyota" for the same car, and nobody can price or prepare from it.
- Each has a name people use and one detail that tells two alike apart. Edited and removed from the account, and from a quiet "Edit" beside the group.
- **Breaks:** a guest with nothing saved; a removed car that an upcoming booking still uses (the booking keeps its copy); two of the same model.

### Payment card
- Number grouping, card type recognised, focus moves on when a part is complete, autofill and scanning on. The wrong part turns red, not the whole card. Say what is stored.

### Rating and review
- Stars in full-size targets, changeable, and one tap sends a rating; words are optional. Ask after the benefit, once.

### Voice and recording
- Shows time, level and a way to cancel. Asks before discarding. An interrupted recording is kept.

### Product options
- Each group says whether it is required and how many to pick: "Choose a size", "Up to 3 extras". A default follows the one rule of choice tiles ([components.md](components.md)). The extra cost sits beside the option and the total changes at once.
- An unavailable option stays visible, struck through, with its reason. At the limit, the rest say why they can't be added.
- **Breaks:** a chosen size that rules out the colour already picked; the price on the button lagging behind.

## 4. Conversation

### Chat
- The message appears at once as "sending", then sent, delivered or failed **with retry on the message itself**. The draft survives leaving. New messages don't pull the reader away from older ones: show "3 new".
- The composer grows to about five lines and stays above the keyboard. Mixed Arabic and Latin messages take their own direction.
- Says when nobody is available, and when an answer is expected.

### Answers from AI
- Say it is AI. Stream the text without moving the page, with Stop. Let people edit, retry and report. Anything that acts on their behalf is shown before it is done.

## 5. Trust

### Biometrics
- Offered after a successful sign-in, with its benefit. Always a fallback (PIN, password). A failure says what to do, and doesn't loop.

### Consent and cookies
- Accept and Refuse have equal weight, and the page works before answering. Choices can be changed later. No pre-ticked options.

### Account deletion, sign-out
- Findable, says what is lost and what stays, confirmed with the action's name. Sign-out clears drafts and cached private data.

### Timer and countdown
- Only for real limits (a held seat, a code). Shows what happens at zero, and offers more time when possible.

### Price and totals
- The same amount on the summary, the button and the receipt, from one source. Every fee appears before the last step. A change of price is said, not slipped in.
- **One saved booking, read by every screen.** Home, the list, the ticket, the cancel sheet and the message show the date, people, option, total and **reference number** of the same stored object. None keeps its own copy, none reads the open form, none makes up a number.
- **A change that isn't saved changes nothing outside the form.** Going back leaves the ticket as it was, and opening the form again starts from the booking, not from the abandoned answers.
- **Verify** by walking one booking: book, read the five places; change and go back without saving, read them again; change and save, read them again; cancel.
- An estimate the owner approved looks like one: "about", "from" or a range, and what can change it. It is never repeated later as if it were the final price. An estimate of your own is never shown ([screen-recipes.md](screen-recipes.md) §1, Price before commitment).

## 6. Also taking an answer

Easy to forget in validation: option groups on a product page, quantity against stock, a coupon field, "choose a branch", recurring-day pickers, a captcha, a crop frame, drag-to-order lists, and rows added by the user. Each needs the required mark, the red border and its signal ([validation.md](validation.md) §4).
