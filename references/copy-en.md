# English UI copy

Every new string is asserted verbatim and reviewed against this table.

| Topic | Avoid | Prefer |
| --- | --- | --- |
| Voice | "The operation was completed successfully." | "Saved." "Booking confirmed." |
| Address | Mixing "you" and "the user" | "You" throughout; "we" for the company, sparingly |
| A button says where it goes | "Done" after a booking | "Go to my trips" |
| An arrival window is a sentence | "4:00 → 6:00" beside a van | "Expected between 4 and 6 pm" |
| Price not given by the owner | Nothing, "Price on site", or a number of your own: "From $30" | "The technician sets the price after the check. Work starts only when you agree" |
| A start price the owner approved | "$30" when it can rise | "From $30. The technician confirms the price before starting" |
| A number put there for a demo | It looks final | "Sample price" beside it, until the owner approves it |
| The way on after cancelling | "Book now", "No trips yet" | "Explore other nights" |
| Buttons name the action | "OK", "Yes", "Submit" | "Delete booking", "Pay $20", "Send code" |
| Capitalisation | Mixed Title Case And sentence case | One style for the app. Sentence case is the default on Android, the web and most modern iOS copy; Apple's title case for buttons and titles is acceptable if applied everywhere |
| Errors say what happened and what to do | "Error 500", "Invalid input", "Something went wrong!!" | "We couldn't reach our service. Try again." "Enter a 6-digit code." |
| No blame | "You entered an invalid number" | "We couldn't find this number" |
| Plurals | "1 items", "You have 1 booking(s)" | ICU plurals: "1 booking", "3 bookings", "No bookings" |
| Numbers and dates | "03/04", hand-built "$" + amount | Locale formatters: "March 4", "$1,250.00" |
| Deadlines | "Pay soon" | "Pay by March 3" |
| Ellipsis | "Loading..." with three dots everywhere | "Loading…" (one character) only for ongoing states; not on buttons that open a screen unless platform style requires it |
| Exclamation marks | "Success!!!" | At most one, for a real celebration |
| Jargon | "Sync conflict", "Session token expired" | "This changed on another device", "Please sign in again" |
| Empty states | "No data" | "No favourites yet. Tap the heart on anything you like." |
| Confirmations | "Are you sure?" / "Yes" / "No" | "Delete this booking?" / "Delete booking" / "Keep it" |
| Numerals | "three items" in UI counts | Digits for counts and amounts: "3 items" |
| Contractions | Stiff "do not", "cannot" everywhere | Friendly contractions ("don't", "can't") unless the brand is formal |
| Length | Two sentences where one works | One idea per sentence; front-load the important word |

## Tests

```dart
expect(bookingsLabel(0), 'No bookings');
expect(bookingsLabel(1), '1 booking');
expect(bookingsLabel(3), '3 bookings');
expect(deadlineLine(DateTime(2027, 3, 3)), 'Pay by March 3');
expect(deleteSheet.confirmLabel, 'Delete booking');
```
