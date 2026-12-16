# Validation

First rule: **validation helps people finish, it doesn't punish them.** Every message says what is
needed, at the widget, at a moment when it can be fixed. It covers **every widget that takes an answer**,
not only text fields: a missed checkbox or an empty upload box is as invisible as a missed field, and
usually further down the page.

Tested code to start from: `Field` and its form attention for React, Vue, Svelte, Angular, React Native and SwiftUI, with a
form written out in each framework's file ([frameworks.md](frameworks.md)); `assets/flutter/field_attention.dart` with its
test; `assets/web/field-attention.js` and `.css` for plain HTML (working in `assets/web/showcase/`).

## 1. Where rules live

- **In the logic layer** (a pure function or a domain validator), not in the view. The view shows the result.
- **The server is the authority.** Client checks are a convenience, not protection. Whatever the server rejects must appear in the field it belongs to, even if the client didn't anticipate it.
- **One rule per field, in one place,** reused everywhere that field is entered.

## 2. When an error appears

Validation is **inline**: next to the field, during entry, never only in a sheet after submit. Inline
does not mean nagging on every keystroke:

| Moment | Behaviour |
| --- | --- |
| First typing | **No error yet**; the user hasn't finished. Exception: a forbidden character is silently refused by the input formatter (a letter in a number field) |
| Leaving the field | If something was typed and it is wrong, its error appears. **An empty required field that was only visited stays quiet** until submit |
| Pressing submit | Every invalid widget turns red with its message; the screen goes to **the first one from the top** and it asks for attention (§4) |
| After an error is shown | Re-validate on every keystroke and **clear the error the moment it is fixed** ("reward early, punish late") |
| Async checks (is the username free? is the promo code valid?) | After typing pauses (~400ms), with a small "checking" state, without blocking typing. A late response for an old value is ignored |
| Positive feedback | A check mark only where it reassures (password rules met, username available), not on every valid field |

## 3. Required is said before submit

- **Every required widget is marked:** a red asterisk after its label, or the word "Required" / «مطلوب» in small red text. One form uses one style for **every** widget: not the word on the choices and an asterisk on the phone field.
- **The mark leaves when the answer is there,** and returns if it is cleared. Red beside a question already answered reads as an error. The screen reader keeps "required".
- **The asterisk** suits a form with ordinary fields in it, choice groups beside them included, with one line at the top: "Fields marked * are required" / «الحقول التي عليها * مطلوبة».
- **The word** suits a short form made of choices, cards, an upload box or a signature, where nobody expects an asterisk. A single required box on a page of reading (terms) also takes the word.
- **Everything required:** the marks stay, and the line at the top says it: "All fields are required" / «كل الحقول مطلوبة».
- Optional widgets say "Optional" / «اختياري» when most of the form is required.
- The mark belongs to the label, not the placeholder. It is close to the text, in the danger colour, at 4.5:1.
- **The screen reader hears the word "required",** not "asterisk".
- A choice group is marked once, on its title, not on each option.
- If required depends on another answer, the mark appears and disappears with it.
- The mark is a label; it is never the error. The error still says what to do: "Choose a time".

## 4. Rejected: see it, feel it, get to it

One behaviour for every widget, built once in the shared components. On submit with errors:

1. **All invalid widgets** get, at the same moment: a red border (1.5 to 2, without moving the layout), an error icon, and the message under them. They stay until fixed.
2. **Hidden errors are opened:** a collapsed section expands, the right tab or step is selected, and other tabs or steps holding errors show a count.
3. **The screen scrolls to the first** in reading order, about 300 ms, stopping near the upper third: clear of the sticky header, the bottom bar and the keyboard.
4. **After the scroll,** that widget alone takes focus and gives **one** signal, shake or pulse, with **one light haptic** on the same frame. No sound.
5. **The moment it is fixed,** the red goes, and a pulse still beating stops with it. Nothing waits for the next submit.
6. **Pressing again** with errors left repeats steps 3 and 4 on the first remaining one. The button never seems dead.

### Shake or pulse

| Signal | How | For |
| --- | --- | --- |
| **Shake** | The widget moves sideways once: three small swings of 6 to 8 that fade, 350 ms | Things with a frame the size of a field: text, amount, phone, code, search, closed dropdown, closed date field |
| **Red pulse** | A red ring leaves the widget's edge and fades, **three beats in 1.8 s, then stops.** The red border remains | Things that shake badly or look broken moving: checkbox, choices, cards, upload, signature, map, rating, long sections |

Rules for both:

- One widget at a time. A page where everything shakes says nothing.
- The pulse never loops until fixed: endless pulsing nags, and it distracts from reading the message.
- The ring is painted over the layout (a painter, `box-shadow`), so nothing is pushed.
- **Reduced motion:** neither, and an instant jump instead of a smooth scroll. Border, message and focus remain.
- Haptics switched off in the system: none. Web: `navigator.vibrate(10)` where it exists; iOS Safari has none.
- **Lazy lists:** a widget far below may not be built yet, so it can't be scrolled to. Build forms as a normal column, or scroll by index first.

### Every widget that can be rejected

| Widget | Red border goes on | Signal | Goes to / focus | Message example |
| --- | --- | --- | --- | --- |
| Text, email, long text | The field | Shake | Field, keyboard opens | Enter the company name |
| Phone, amount | The field with its prefix | Shake | Field, keyboard opens | Minimum is 1,000 |
| Password, confirm | The field; unmet rules turn red | Shake | Field | Add a number |
| One-time code | All boxes together | Shake, then cleared | First box | That code isn't right |
| Dropdown, searchable select | The closed field | Shake | The field; **the list doesn't open by itself** | Choose a city |
| Date, time, range | The closed field, or the half that is missing | Shake | The field | Choose the return date |
| Checkbox, terms | A box around the checkbox and its text | Pulse | The checkbox | Accept the terms to continue |
| Radios, choice cards | The whole group, not each option | Pulse | First option | Choose a delivery time |
| Chips, "pick at least 2" | The group, with a counter | Pulse | First chip | Choose one more |
| Switch that must be on | The row | Pulse | The switch | Turn on location to track the order |
| Quantity stepper | The stepper | Shake | The limit that was reached | Only 4 left |
| Slider, range | The track and value field | Pulse | The value field | Choose at least 5 km |
| Photo or file upload | The upload box; a bad file gets its own red row | Pulse | The box, or the bad file | Photo is over 5 MB |
| Signature | The pad | Pulse | The pad | Sign inside the box |
| Rating | The row of stars | Pulse | First star | Choose a rating |
| Map or address | The map card | Pulse | "Choose location" button | Set the delivery point |
| Payment method | The list of methods | Pulse | First method | Choose how to pay |
| Card number, expiry, CVV | The part that is wrong | Shake | That part | This card has expired |
| Product options before adding | That option's group | Pulse | Its first option | Choose a size |
| Table or repeated rows | The cell, and its row is marked | Shake | The cell | Row 3: enter a quantity |
| Tabs, steps, folded sections | The tab gets a red dot and a count | None | Opens, then the widget inside | 2 to fix |
| Wrong answer from the server | The widget it belongs to | Its own signal | That widget | This number is already registered |
| The whole form (offline, refused) | None | None | Message above the button | Couldn't send. Try again |

### What never gets this

- Anything the user hasn't reached or submitted yet: no red on a fresh form.
- A disabled widget, or one hidden by another answer. Its old error is removed.
- Success. A green border on every valid field is noise.

## 5. The submit button

- **Usually best: always enabled.** Pressing it on an incomplete form shows the errors and goes to the first one, so nobody wonders why nothing happens.
- **If it stays disabled until complete** (very short forms, a single choice), it must say what is missing: a line under it, or a tap shows the reason.
- **No double submit, by any road.** A form is also sent by Enter in a field, by the keyboard's "Done" or "Go", by a switch or by voice, and none of them cares that the button looks busy. Three guards:
  1. the submit handler itself returns at once while a request is running (`if (sending) return;`), so every road meets it;
  2. the button shows it is working and refuses the press (`aria-busy`; on the web `field-attention.js` also stops a form made of these parts from being submitted while it is set. A button outside a form has only guard 1);
  3. for money, bookings and orders, the request carries a key made once per attempt (an idempotency key), so a retry after a lost answer isn't a second order. If the server can't take one, say so in the report.
- **Not `disabled` while sending:** focus falls to the top of the page and the screen reader loses its place. Busy keeps it.
- A failed submit clears nothing.

## 6. Error wording

| Bad | Good | Why |
| --- | --- | --- |
| "Invalid field" | "Mobile number has 9 digits" | Says what is needed |
| "Required", as an error | "Enter the company name" | An action that fixes it. "Required" is the mark beside the label |
| "Format error" | "Email is missing @" | Points at the missing part |
| "Out of range" | "Minimum is 1,000" | States the limit in numbers |
| "Weak password" | Rules ticked off while typing: 8 characters, a number | Shows progress instead of rejection |
| "Error 422" | The server's message for the field, or "Couldn't save. Try again." | No technical codes |

- The message sits **directly under the field**, not in a sheet. A message sheet is for errors that belong to no field (offline, the server refusing the whole operation).
- **Never colour alone:** error text plus an icon or a coloured border.
- **Don't blame:** "We couldn't find this number", not "You entered a wrong number".

## 7. Common rules

| Field | Rule | Notes |
| --- | --- | --- |
| Required | Not empty **after trimming whitespace** | Marked before submit (§3) |
| Name | A sensible length only | Don't require letters only or two words; names vary across cultures |
| Phone | Length and country code | Native digits (Arabic-Indic, Persian) are converted; spaces removed before sending; pasted numbers with a country code accepted |
| Email | A simple shape (`x@y.z`) | No elaborate regex that rejects valid addresses |
| Amount | Minimum and maximum, no decimals if unused | The limit appears in the message with its number, in the locale's format |
| Date | Inside the allowed range | Prevent out-of-range picks in the picker itself instead of an error afterwards |
| Text length | A counter shown only near the limit ("180/200") | Don't silently truncate pasted text; show the overflow |
| Password | Rules ticked while typing | A show button; comparison only in the confirm field |
| One-time code | Length; submit automatically when complete | A wrong code clears the boxes and refocuses the first |

## 8. Cross-field validation

- Password confirmation, from/to dates, min/max price: **the error shows on the second field** and is re-checked when the first changes.
- An inverted range (from after to) is prevented in the picker or swapped automatically.

## 9. Server errors

- A validation response (e.g. 422 with `errors: {field: [...]}`) is **distributed to its fields**.
- An error for a field not on screen appears above the form or in a message sheet.
- The server's message is shown as-is if it is written for users; otherwise a generic one. Technical codes go to the log, not the screen.
- A conflict (the value changed on the server, the slot was just taken) says what happened and offers the next step.

## 10. Long forms

- Split into steps with a progress bar; validate when leaving each step, not only at the end.
- Going back keeps everything.
- A summary before the final submit, each row returning to its step.
- A draft is saved if the user leaves or the app is closed, and offered on return.

## 11. Accessibility

- The error is attached to the field (`errorText` in Flutter, `aria-describedby` + `aria-invalid` on the web, `accessibilityValue`/`accessibilityHint` on iOS, `error()` semantics in Compose), so the screen reader reads it with the field.
- On a failed submit, focus moves to the first invalid widget, and its name, state and error are read. Forms with many errors add a summary at the top ("3 to fix") with a link to each.
- The shake, pulse and haptic are extras. With all three off, nothing is lost.

## 12. Tests

In Flutter; the same checks for the web are in [frameworks.md](frameworks.md) §6.

```dart
// The rule alone
expect(PhoneRule.check('77712345'), 'Mobile number has 9 digits');
expect(PhoneRule.check('٧٧٧١٢٣٤٥٦'), isNull);              // native digits accepted

// Timing on the screen
await t.enterText(phone, '777');
expect(find.text('Mobile number has 9 digits'), findsNothing);    // no error while typing
await t.tap(submit); await t.pump();
expect(find.text('Mobile number has 9 digits'), findsOneWidget);  // shown on submit
expect(t.testTextInput.isVisible, isTrue);                        // field took the keyboard
await t.enterText(phone, '777123456'); await t.pump();
expect(find.text('Mobile number has 9 digits'), findsNothing);    // cleared once fixed

// A server error in its field
server.reject(422, {'phone': ['This number is already registered']});
await t.tap(submit); await t.pumpAndSettle();
expect(find.text('This number is already registered'), findsOneWidget);
expect(find.text('777123456'), findsOneWidget);                   // nothing typed was lost
```

Checklist:

- [ ] Every rule unit-tested, every message verbatim
- [ ] No error while first typing; shown on leaving or submit; cleared as soon as fixed
- [ ] Required widgets marked with a red * or the word, one style in the form, gone once answered, and read as "required"
- [ ] **Every** kind of widget in the form tried empty: red border, message, the right signal
- [ ] Sent twice on purpose while it was busy, by tap **and** by Enter or the keyboard's button: one request
- [ ] A failed submit scrolls to the first invalid widget, clear of bars and keyboard; a second press repeats it
- [ ] One signal and one haptic per submit, on that widget only; the pulse stops by itself, and at once when the answer comes
- [ ] The first option unavailable: the focus lands on the first one that can be chosen
- [ ] Errors in folded sections, other tabs and earlier steps are opened or counted
- [ ] Reduced motion: no shake or pulse, everything else works
- [ ] Server errors land in their fields; nothing typed is lost
- [ ] Cross-field errors show on the second field and re-check when the first changes
- [ ] Errors attached to fields for screen readers; never colour alone
- [ ] Messages translated and correct in every shipped language
