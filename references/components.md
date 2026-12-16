# Component guide: how each widget behaves and how to verify it

Each component has five parts: **When** to use it, **Behaviour**, **States**, **Access** (accessibility),
**Verify**. What all components share is not repeated:

- Touch targets, names and focus: [accessibility.md](accessibility.md) §2 to §4.
- States for anything interactive: normal, pressed (shown on touch-down), focused (keyboard and web), disabled, loading, error. All in light and dark.
- Direction: leading/trailing, not left/right. Directional icons mirror in RTL; numbers and phone numbers stay LTR ([i18n.md](i18n.md)).
- Haptics and sound from one place ([feedback.md](feedback.md)).
- Craft baseline (response on press, interruptible motion, spatial consistency): [ui-craft.md](ui-craft.md).
- **Required and rejected:** every widget that takes an answer is marked when required, and gets the red border, message and shake or pulse when rejected ([validation.md](validation.md) §3–4).
- Patterns: [patterns.md](patterns.md). Tables, menus, uploads, chat and other larger widgets: [components-more.md](components-more.md).

---

## 1. Input

### Text field
- **Behaviour:** a visible label above the field at all times; the placeholder is an example, not the label. Keyboard by type (numeric, email, phone, URL). Keyboard action "Next" or "Done". A clear button when there is text. Autocorrect and auto-capitalisation off for emails, names and codes. Text alignment follows the content's direction.
- **States:** empty, typing, filled, error, disabled, read-only (copyable, looks different from disabled).
- **Access:** label and error attached to the field.
- **Verify:** keyboard type and action, label still visible after typing, clear works, RTL and LTR text both align correctly.

### Amount and number
- **Behaviour:** numeric keypad, thousands separators while typing in the locale's format, the currency fixed beside the number, the cursor doesn't jump when a separator is added. Native digits converted. No decimals if unused. The key amount in large type.
- **Verify:** insert and delete in the middle, paste "1,500", "١٥٠٠" and "1.500" (locales with dot separators), the sent value is a clean number.

### Phone
- **Behaviour:** a fixed or selectable country code, grouping with spaces, digits only in the sent value. A pasted number with a country code or leading zero is accepted and cleaned. The hint shows the shape (`XXX XXX XXX`).
- **In an RTL layout the box is one left-to-right island,** because a phone number is read as one piece: the code at the physical left, a hairline, then the number starting right beside it, cursor included. Label, help and error stay at the start, on the right. Two things go wrong otherwise: the number drifts to the far end from its code, and the cursor lands on the hint.

  ```
                        رقم الجوال *
  ┌──────────────────────────────────┐
  │ +967 │ 7XX XXX XXX               │
  └──────────────────────────────────┘
                 9 أرقام تبدأ بالرقم 7
  ```

- **Verify:** formatter unit tests and the sent value.

### Password
- **Behaviour:** hidden with a show button, rules ticked while typing, password managers enabled (`AutofillHints.password` / `newPassword`, `textContentType`, `autocomplete="current-password"`).
- **Verify:** show/hide, rules tick, autofill on a device.

### One-time code (OTP)
- **Behaviour:** looks like separate boxes but is one field underneath, so paste and autofill work (`oneTimeCode`, `autocomplete="one-time-code"`; on Android, SMS Retriever if the server supports it). Submits when complete. A wrong code shakes, clears and refocuses the first box. A "Resend in 0:45" countdown, then a button.
- **Verify:** paste, auto-submit, wrong code clears, the countdown.

### Search
- **Behaviour:** results while typing after a short pause (200–300ms). Normalisation per language (Arabic in [copy-ar.md](copy-ar.md); case and accents for Latin scripts: "cafe" finds "Café"). Clear button; recent searches on focus. An empty result suggests an alternative ("Try a shorter name", "Browse all"). The text survives going back.
- **Verify:** common misspellings find results, the empty state has a way out, the text persists.

### Long text (notes)
- **Behaviour:** grows with the text up to a limit, then scrolls. A counter only near the limit. Return doesn't submit.
- **Verify:** growth and the counter.

---

## 2. Selection

### Dropdown / select

**Choosing the control by number of options:**

| Options | Control | Why |
| --- | --- | --- |
| 2 | A switch or two visible options | No reason to hide them |
| 3–5 | Segmented control or visible radio options | Compare at a glance |
| 4–7 | A menu anchored to the field, or a short bottom sheet | Saves space |
| 8 or more | A bottom sheet with search | Scrolling a long list is tiring |
| A tree (city → district) | Two consecutive steps in the sheet | Not two independent dropdowns |

On phones, a long list is a bottom sheet, not a small popup menu: easier for the thumb, with room for search. A menu grows from the field that opened it ([ui-craft.md](ui-craft.md) §4).

**Behaviour:**
- The closed field shows **the selected value**, not only the label, with a chevron at the trailing edge.
- The placeholder ("Choose a city") is not a valid value and is never sent.
- **Single choice:** closes on tap and returns focus to the field. **Multiple:** a check on each selected option, a "Done (3)" button, and the field shows "3 selected" or the first two plus a count.
- The current selection is marked in the list, and a long list opens scrolled to it.
- **An unavailable option is shown disabled with its reason** ("Booked", "Not available on this date") instead of being hidden.
- **Optional fields have "None" or "Clear";** required ones don't.
- For long lists, the last or most used choice at the top.
- **Dependent selects:** changing the parent clears the child and says so ("Choose the district again"); never keep a value that is no longer valid.
- If the user can't find what they want: an "Add …" option at the end of search results, if the product allows it.
- Web: type-ahead by first letter, arrow keys, Esc to close.

**States:** empty, selected, options loading (skeleton inside the sheet), options failed (retry inside the sheet), no options ("No offices in this city yet"), no search results, disabled with a reason.

**Access:** announced as a button or combobox with its current value ("City, Cairo, button"). Options announced as selected or not.

**Verify:**
- The selection shows in the field and is sent as the correct value (the id, not the label).
- Changing the parent clears the child.
- Search normalises; the empty state has a way out.
- A disabled option can't be chosen and shows its reason.
- Multiple choice: "Done" saves; dismissing without "Done" follows one consistent, stated rule.
- Screenshot of the open sheet, light and dark, both directions; a long list never exceeds the screen.

### Radio options and choice tiles
- **Look:** one component for every option in the product: [surfaces.md](surfaces.md) §4.
- **When:** 2–5 mutually exclusive options, each needing a description or price.
- **Behaviour:** the whole card is tappable, not only the circle. Nothing is preselected, with validation, unless nearly everyone wants the same option **and** a wrong one costs nothing (the date "Today"). Never the dearest, and never a person, a consent or anything that can't be undone.
- **Verify:** tapping the text selects; only one selected.

### Checkbox
- **When:** an independent or multiple choice, or consent ("I've read the contract").
- **Behaviour:** the whole text is tappable. Legal consent is never pre-checked, and a link inside its text opens the document without toggling.
- **Verify:** tapping the text toggles, tapping the link doesn't.

### Switch
- **When:** an on/off that **takes effect immediately** (notifications, sounds). If it needs "Save", it's a checkbox, not a switch.
- **Behaviour:** effect is immediate and persisted. If it needs a permission (notifications), it asks on turning on; a denial turns it back off with a line explaining. A failed save reverts it with a message. In RTL the "on" position mirrors.
- **Verify:** persists after relaunch, the effect really happens (turning reminders off cancels scheduled ones), a denied permission reverts it.

### Segmented control
- **When:** 2–5 views or filters of the same content (list, grid).
- **Behaviour:** switches instantly where possible; the choice is remembered.
- **Verify:** the state survives going back.

### Chips and filters
- **Look:** a filter that is on carries a small check, or an × where a tap removes it, beside the tint and weight 500, because several can be on at once ([surfaces.md](surfaces.md) §4).
- **Behaviour:** Active filters appear above results with an × each and "Clear all". **The apply button shows the result count before applying** ("Show 12"); zero suggests the criterion whose removal brings back the most.
- **Verify:** the count is right after every change, zero has a suggestion, × removes one criterion.

### Slider and range
- **Behaviour:** the value is written beside it and updates while dragging, with two editable fields for precision. Sensible steps (5,000, not 1). The full range equals "no filter". The track follows the reading direction (in RTL the minimum is on the right). A selection tick per step ([delight.md](delight.md) §5).
- **Access:** adjustable with the screen reader's increment/decrement, the value announced with its unit.
- **Verify:** dragging and typing agree; the full range isn't counted as a filter.

### Quantity stepper
- **Behaviour:** − and + with full targets, the minimum disables −, long press repeats. Removing at zero offers "Undo".
- **Verify:** limits, undo.

### Duration
- **Behaviour:** common lengths as chips (30 min, 1 h, 2 h) and "Other". The end time is worked out and shown: "Ends at 6:30". Asking for both the end and the length invites a contradiction.
- **Verify:** past midnight, longer than the opening hours, the Arabic plural («ساعتان»، «3 ساعات»، «11 ساعة»).

### Date and time pickers
- **Behaviour:** unavailable days are disabled **with their reason** (booked, past, closed), not hidden. Today is marked, the selection is clear. Opens on the selected or nearest available month. The date displays in the app's format and calendar (with a secondary calendar if the product uses one). A range (from–to) is two taps on the same calendar. The first weekday and month names follow the locale; in RTL the grid and month arrows mirror.
- **Verify:** a disabled day can't be picked and shows why; time zones don't shift the day (store a date-only value when it is a day).

---

## 3. Actions

The main button behaviours (press, loading, success, disabled, swipe, undo) are in [patterns.md](patterns.md).

### Icon button
- **Behaviour:** a screen-reader label and a tooltip on long press (or hover on the web). The full target even if the icon is 20.
- **Verify:** the label exists.

### Floating action button
- **When:** one primary action repeated on the screen.
- **Behaviour:** doesn't cover the last list item (bottom padding); hides or shrinks while scrolling down if it covers content. Sits at the trailing edge, mirrored in RTL.
- **Verify:** the last item is tappable.

### Links in text
- **Behaviour:** distinguished by more than colour, a sufficient target, opens in-app if it's an app page.

---

## 4. Feedback

### Toast / snackbar
- **When:** a small result needing no decision, or a reversible action ("Removed · Undo").
- **Behaviour:** above the tab bar, not under it; one at a time (a new one replaces the old); about 4 seconds (longer with a button); never covers the primary button.
- **Not for:** errors that must be read (a message sheet) or important outcomes.
- **Access:** announced (live region); its button reachable before it disappears.
- **Verify:** appears and leaves after its duration, the button works, no timers survive the test.

### Message sheet, instead of a dialog
- **No dialog in the middle of the screen.** A question, a warning or an outcome that needs an answer rises from the bottom, where the thumb is. The system's own permission prompts are the exception. On a wide screen with a mouse, the same card may sit in the centre.
- **When:** a decision that interrupts (cancel, delete, leave without saving), or a failure that belongs to no field. Use sparingly: overuse trains people to tap through.
- **Look:** a card that floats 16 from the edges, radius 22, at most 560 wide · a drawing 64 that shows **the act, not only the thing**: a calendar with an × for cancelling, with a check for moving it, a plain calendar for neither · title 16 at 500 in the main text colour, or the danger colour when something is lost · one or two lines in the second text colour · when one thing among several is being changed or deleted, a strip that names it, `subject` in the code ("Friday 8 January, 2 people, no overnight stay"), so nobody cancels the wrong one · two buttons of equal width side by side, the quiet one first in reading order, the main one filled and last. They stack when the text is large. In dark it is the inset colour ([surfaces.md](surfaces.md) §1).
- **Behaviour:** the title is a question or an outcome; each button names what it does ("Cancel booking", "Keep it"), never "Yes" and "OK". Swipe, back and the backdrop all mean "nothing happened"; block them only when leaving loses something. Never one sheet after another.
- **Code:** [message_sheet.dart](../assets/flutter/message_sheet.dart); `.ask` in [parts.css](../assets/web/parts.css), which is a `<dialog>` element placed at the bottom, and `MessageSheet` in each framework's folder. In Flutter, for ready success, error, warning and info sheets with animated icons, the [awesome_bottom_sheet](https://pub.dev/packages/awesome_bottom_sheet) package has the same layout: give it the app's colours through its theme, a fill instead of the outline on its second button, and ask before adding a dependency.
- **Verify:** each button, the backdrop, swipe and back give the right answer; a double tap doesn't close the page behind; large text fits.

### Bottom sheet
- **When:** a choice, detail or short form tied to the current screen. Full width, radius 24 on top; only the message sheet floats.
- **Behaviour:** a grabber, swipe down to close, tapping the backdrop closes unless there is unsaved input (ask first). Rises with the keyboard, never exceeds the screen (scrolls). Opens above the tab bar. Can be grabbed and reversed mid-animation ([ui-craft.md](ui-craft.md) §3).
- **Verify:** all three ways to close, the keyboard never covers the field, long content scrolls.

### Banner
- **When:** an ongoing condition (offline, incomplete account). The offline banner in detail: [feedback.md](feedback.md).
- **Behaviour:** doesn't shove content abruptly, leaves by itself when the condition ends, doesn't catch touches if purely informative.

### Progress indicators
- **Behaviour:** under a second: nothing. Up to a few seconds: a content-shaped skeleton, or a spinner inside the element itself. Longer: a progress bar with a percentage if known, and a way to cancel. Never a spinner covering the whole screen.
- **Verify:** the skeleton matches the real content's size, so nothing jumps when it arrives.

### Empty and error states
- **Behaviour:** an icon specific to the state (table in [feedback.md](feedback.md)), a title, a line of explanation, and one action out ("Browse products", "Try again"). Network errors retry by themselves when the network returns.
- **Verify:** every list has an empty state and a screenshot of it.

### Badge
- **Behaviour:** a number for what needs action, a dot for what is new. Large numbers abbreviate ("99+"), formatted for the locale. Clears when the action is done, not merely when the place is opened, except for "new".

---

## 5. Navigation

### Bottom tab bar
- **Behaviour:** 3–5 tabs with icon and label (specific labels, see [ui-craft.md](ui-craft.md) §6). Tapping the current tab scrolls to top, then to the root. Each tab keeps its position and state. Content ends with padding that reveals the last item above the bar. Tab order mirrors in RTL.
- **Verify:** the last item in each tab is tappable; state survives switching.

### Top bar and back
- **Behaviour:** the back button mirrors in RTL. The back gesture (iOS, from the leading edge) and the Android back button act like the button. **Leaving a form with changes** asks or saves a draft.
- **Verify:** going back by gesture doesn't lose what was typed.

### Top tabs
- **Behaviour:** swipe between tabs unless it conflicts with swiping inside the content. Many tabs scroll horizontally and the selected one stays visible; swipe direction follows the reading direction.

### Multi-step wizard
- **Behaviour:** a progress bar with the number and names of the steps. Validation when moving on; going back keeps everything. The last step is a summary, each row returning to its step. Leaving midway saves a draft, with one gentle reminder if unfinished.
- **Verify:** forward, back and the draft.

### Deep links
- **Behaviour:** every important screen has a link, and the link opens the right screen even when the app was closed or the user signed out (sign in, then continue to the destination).
- **Verify:** open the link with the app closed and signed out.

---

## 6. Content

### Lists and cards
- **Behaviour:** the whole card opens the detail; buttons inside it don't open the card. The image leads. Long text truncates with an ellipsis at two lines. The last visible card is partly cut to invite scrolling.
- **Verify:** tapping an inner button doesn't open the card; a long name doesn't break the layout (also in the longest translation).

### Pull to refresh
- **Behaviour:** on every server-backed list, with a light haptic at the threshold and no full-screen loader.
- **Verify:** works on the empty state too.

### Pagination
- **Behaviour:** the next page is requested before reaching the end, a skeleton at the bottom while loading, and a next-page error shows at the bottom with retry without clearing what came before. No duplicates.
- **Verify:** a failing second page doesn't clear the first.

### Swipe actions on list items
- **Behaviour:** hidden actions are also available visibly (a long-press menu or a button), because swiping isn't discoverable. Delete by swipe offers "Undo". Direction mirrors in RTL.
- **Access:** actions exposed to the screen reader (custom actions).

### Images and galleries
- **Behaviour:** space reserved at the right aspect ratio before loading (no jumps), a colour or skeleton meanwhile, a fallback on failure. Galleries: swipe between images, dots for position, tap opens full screen with zoom and swipe-down to close. Load a size matching the displayed width.
- **Access:** descriptions for meaningful images; decorative ones hidden.
- **Verify:** a failed image shows the fallback; full screen closes by swiping down.

### Carousel
- **Behaviour:** doesn't advance by itself, or stops on touch. The next item peeks from the edge to show there's more. Direction follows the reading direction.

### Map
- **Behaviour:** a static image of the place that opens the maps app on tap, instead of an interactive map that steals scrolling inside a scrolling page. A "Directions" button.

### Video
- **Behaviour:** never autoplays with sound. A cover image and duration, full screen, pauses when leaving the screen. Captions where speech matters.

---

## 7. System

### Permission prompts
- **Behaviour:** asked at the moment of need, after a screen or line explaining the benefit. Denial has an alternative and no repeated prompting; if permanently denied, a button opens Settings.
- **Verify:** the path with allow, deny and permanently deny.

### Onboarding
- **Behaviour:** short (three screens at most), a visible skip, never returns after the first time. Better: teach in context while using the app, and let people browse before asking for an account.

### File and photo upload
- **Behaviour:** choose between camera and library. Preview before uploading, with retake. Progress per file; one failure doesn't fail the rest; retry a single file. Limits (size, count) stated before choosing; images compressed before uploading.
- **Verify:** one file failing, exceeding the limit, camera permission denied.

### Offline work
- **Behaviour:** the action is saved locally and marked "not synced", and sent by itself when the network returns (in the background where possible). A conflict with the server is shown for review, never silently discarded.
- **Verify:** an action offline, then the network returns, then a conflict.

---

## New-component checklist

- [ ] The right component for the situation (number of options, instant or saved, reversible or final)
- [ ] Every state captured in light and dark and in each direction: normal, pressed, disabled with a reason, loading, error, empty
- [ ] If it takes an answer: refused on purpose, and it behaves as its row in [validation.md](validation.md) §4
- [ ] Target, screen-reader label, value announced
- [ ] RTL: direction, arrows, numbers
- [ ] Long text, longest translation and large type
- [ ] Behaviour tested on the real screen, element targeted by type
