# Patterns inspired by finance, learning and wallet apps

Many of these patterns are associated with well-known products (finance apps such as Revolut, learning
apps such as Duolingo, and wallets such as Apple Pay). They are described here as general patterns, not as
claims about any product's exact current behaviour. Each is borrowed **for its intent, not its look**, and
only after asking who uses the product and how often (`SKILL.md`, Start). The "fits when" column decides whether it applies, and the
"don't copy when" table at the end decides when it doesn't.

Platform facts are stated precisely, because some popular patterns don't work as people assume. The most
important: on iOS, changing the app icon programmatically shows a system alert every time.

## App icon, widget and badge

| Pattern | Inspiration | In practice | Fits when | Verify |
| --- | --- | --- | --- | --- |
| A widget that changes with time | Learning-app widgets whose mascot's mood changes as the day passes without practice | A home-screen widget with a countdown to an upcoming date or the single next step, whose image or tone shifts as the date nears. iOS: WidgetKit; Android: Glance or AppWidget | There is a date or goal with time pressure, or daily progress | A screenshot per time stage; a test that the widget reads the same rule as the in-app screen |
| An alternate icon | iOS `setAlternateIconName`, Android `activity-alias` | **User's choice only**, from settings (a season, an occasion, a membership tier). Never changed automatically by absence: iOS shows a system alert on every change, and Android may break pinned shortcuts | Identity, loyalty or reward | On real devices on both platforms; pinned shortcuts survive the change |
| A number on the icon | iOS and Android badges | Counts **what the user must do**, not every notification, and clears when done | There are real tasks on the user | Unit test: badge = number of steps owed by the user |
| Shortcuts from the icon | Long-press quick actions on finance apps ("Send", "Freeze card") | Two or three frequent actions. iOS: Quick Actions; Android: App Shortcuts | There is a clear frequent action | Each shortcut opens its route |

## Notifications

| Pattern | Inspiration | In practice | Fits when | Verify |
| --- | --- | --- | --- | --- |
| Instant money notifications | Finance apps notify within seconds with the amount and merchant | Paid, received, verified, refunded: an instant notification with the amount and what it was for, opening that transaction | Money is involved | Every money notification carries the formatted amount and the route |
| Timing by habit | Learning apps remind near the time the user usually practises | Non-urgent reminders go out near the user's usual opening hour, inside quiet hours | Recurring or non-urgent reminders | Planner test: the usual hour shifts the reminder, never outside quiet hours |
| Backing off when ignored | Learning apps reduce reminders and eventually say they'll stop | Two ignored reminders of the same type stop that type, with one gentle line saying where to find it. Money and urgent types never stop | Any optional reminder | Unit test of the ignore counter per type |
| Actions from the notification | Actionable notifications on iOS and Android | One action opens the step directly ("Pay now"), another snoozes without opening the app ("Remind me tonight") | The action is clear and short | Each action opens the right route or reschedules |
| Grouping | iOS threads, Android groups | One topic's notifications (an order, a booking, a chat) in one group | Several notifications per topic | Notification-centre screenshot on a device |
| Asking at the right time | Learning apps explain the benefit before the system prompt | Asked after the first action that benefits (first order, first booking), after a line explaining why. Never on first launch | Always | Test that the prompt doesn't fire before that action |
| Quiet hours | — | No non-urgent reminders at night, or in local rest and prayer times where the audience observes them | Always | Boundary tests, including time zones |
| Wording | — | One sentence with the action and the deadline, no stacked exclamation marks, no pressure; localised for each language | Always | Verbatim test per language |

## Fields

| Pattern | Inspiration | In practice | Fits when | Verify |
| --- | --- | --- | --- | --- |
| Large amount entry | Finance apps: the amount large and centred, a numeric keypad, separators as you type | Numeric keypad, locale separators while typing, the currency fixed beside the number, the cursor never jumps | Entering money | Formatter tests: insert and delete in the middle, native digits, locale separators |
| Phone number | Finance apps | Numeric keypad, grouping, fixed country code, digits only in the sent value, always LTR | Entering a phone | Formatter and sent-value tests |
| One-time code autofill | iOS and finance apps show the code above the keyboard | `oneTimeCode` hint; pasting the whole code fills the boxes and submits. Android: SMS Retriever if the server supports it | SMS verification | Paste test and a device check |
| Picking instead of typing | Wallet payment sheets: every field is a row you pick | Dates, addresses and methods are rows that open a picker; the keyboard only for free text | Known values | Screenshot review |
| Validation on leaving the field | Finance apps | Inline, after leaving the field or on submit, cleared once fixed ([validation.md](validation.md)) | Always | Partial typing shows nothing, leaving shows it, fixing clears it |
| Nothing typed is lost | Finance and wallet apps | Submit failures, going back and backgrounding never clear fields; long forms keep a draft | Always | Server error then back: fields intact |

## Buttons

| Pattern | Inspiration | In practice | Fits when | Verify |
| --- | --- | --- | --- | --- |
| A press you can feel | Learning-app buttons that visibly sink when pressed | On touch-down the button shrinks slightly or sinks, with a light haptic, and springs back | Always (lighter in professional apps) | Screenshot while pressed; reduced motion removes it |
| Loading inside the button | Finance and wallet apps | The spinner inside the button, the width kept, a second tap doesn't submit twice | Anything that calls the server | Two quick taps = one request |
| Success in place | The wallet "Done" check mark with a haptic and a sound | The button turns into a check mark with the success signal, then the screen moves on by itself, with nothing needing "OK" | An expected, clear success | State sequence test and a screenshot per state |
| Disabled explains itself | Learning apps keep "Check" grey until an answer is chosen | Disabled says what is missing, or stays enabled and points to the missing field on tap | Always | Tapping disabled shows the reason |
| Confirming big actions | Wallets: Face ID or a double press; finance apps: biometrics for large sums | Biometrics for payments and large amounts when enabled, with a fallback | Money or sensitive data | The path with and without biometrics |
| Irreversible: swipe | "Slide to confirm" | A final step in the field, or a large delete: drag to the end; releasing early springs back; the screen reader activates it with a double tap. Direction follows reading direction | Mistaken taps are likely and the step is final | A short drag doesn't confirm, a tap doesn't confirm, the screen reader does |
| Reversible: undo | Mail and list apps | A short toast with "Undo" for a few seconds instead of a question | Removing or deleting something reversible | Removal shows it, adding doesn't, Undo restores |
| One primary button | Learning apps: one wide button at the bottom | One primary action within thumb reach; secondary ones as text or outline | Always | Screenshot review |

## Payment and confirmation

| Pattern | Inspiration | In practice | Verify |
| --- | --- | --- | --- |
| One summary before paying | Wallet payment sheets | The amount large at the bottom, the items and method above it, each row changeable with a tap. No fee appears after pressing | Summary, button and receipt show the same amount from the same source |
| The amount on the button | Wallets and finance apps | "Pay 20,000" on the button is exactly what is charged | Equality test |
| Instant receipt | Finance apps | After success: amount, reference and date, with save and share | Receipt content test |
| An uncertain state | — | A pending payment (a transfer under review) shows a clear state with an expected time, neither success nor failure | Tests for all three states |

## Moments, celebration and progress

| Pattern | Inspiration | In practice | Verify |
| --- | --- | --- | --- |
| Celebrate only big moments | Learning-app celebrations after a lesson | Completing an order, a first achievement, reaching a goal. No celebration for small actions like saving a favourite | A list of celebrated moments and nothing outside it |
| Fixed meaning for sound and haptics | Learning and wallet apps | The success sound for success only, the error sound for errors only, and a switch to turn sounds off | Every call goes through one place |
| Visible progress | Learning-app progress bars | Multi-step forms with a bar, each step saying how much is left | A screenshot per step |
| A clear next step | — | The home screen says the single next thing, not a to-do list | The "next step" rule is unit-tested |

## Privacy and trust

| Pattern | Inspiration | In practice | Verify |
| --- | --- | --- | --- |
| Hiding amounts | Finance apps | A tap on the balance hides it behind dots, and the choice is remembered | Survives a relaunch |
| Hiding content in the app switcher | Banking apps | Money screens don't show in the app-switcher snapshot | On a device |
| Browse before signing up | Learning apps teach before asking for an account | Browsing, saving and comparing work as a guest; an account is asked for at the important action only; what was chosen before signing in survives it | Guest saves then signs up; the saved items remain |
| Last copy when offline | — | Recent data with a line giving its age, cleared on sign-out | Offline and sign-out tests |

## Don't copy when

| Pattern | Don't copy when | Why |
| --- | --- | --- |
| Streaks and leaderboards | Use is rare or once (a booking, a big purchase, a government service) | Daily pressure with no meaning; it annoys |
| Guilt or blame in notifications | The customer is at a sensitive moment, or the app is a service or finance app | It destroys trust. The tone stays warm and respectful |
| Changing the icon automatically | Always on iOS | The system alert on every change |
| Repeated marketing notifications | Notifications are reserved for what concerns the user | They push people to turn everything off, including what matters |
| Dense effects and celebrations | A professional or field app | Its users need speed and clarity |
| Biometrics for everything | The action is small and reversible | Friction for nothing; "Undo" is enough |
| Swipe to confirm on every button | The action is reversible | It slows down everyday actions |
