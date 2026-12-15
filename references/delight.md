# Touches that make the experience nicer

Delight here isn't decoration added at the end. It is the feeling that the app **knows the user,
anticipates them, and never lets them down**: in Apple's words, the result of getting purpose, agency,
responsibility, familiarity, flexibility, simplicity and craft right ([ui-craft.md](ui-craft.md) §1).
Every touch goes through the same rule: built, tested, captured and tried on a device.

**Limits:** one clear touch per moment. What happens a hundred times a day (tapping, scrolling, typing)
stays calm; delight is saved for the few moments that matter. Reduced motion and silent mode are always
honoured. Decide the one emotion each moment should leave (calm, confident, excited) and serve only that.

Motion and transitions in detail (springs, interruption, velocity hand-off) are in [ui-craft.md](ui-craft.md)
and, if installed, the `apple-design` skill. This file says **where** they are used.

## 1. State illustrations from the product's own world

- **Idea:** states (offline, maintenance, 404, empty, success) are drawn with the thing the app is about, not generic icons.
- **Examples:**
  - Travel: offline = a plane parked on the runway; maintenance = a "gate temporarily closed" sign; 404 = a map with no destination; success = a stamped ticket.
  - Delivery: offline = a stopped scooter; empty = an open empty box; success = the parcel at the door.
  - Finance: offline = a card with no signal; success = a coin settling into the wallet.
- **Rules:**
  - One set, one style, the brand's colours, one size across screens.
  - The drawing illustrates the state; the title, text and action stay as in [feedback.md](feedback.md).
  - If animated: made from that same drawing, and a still image under reduced motion ([lottie.md](lottie.md)).
  - No jokes at a moment of loss (a declined payment, a cancelled booking): the drawing is calm there, not cute.
  - Avoid culture-specific symbols that don't travel (gestures, religious or national symbols) in an app shipped to several markets.
- **Verify:** a screenshot per state in light and dark, legible in both, and the still version under reduced motion.

## 2. Optimistic UI

- **Idea:** the result of an action shows immediately, before the server replies, and quietly reverts with a message if it fails.
- **Fits:** small actions that mostly succeed and are easy to reverse: favourites, likes, marking a task, reordering, changing a setting.
- **Doesn't fit:** money, bookings, anything irreversible or depending on availability (a slot that may be taken). These wait for the server and show loading inside the button.
- **Rules:**
  - The previous state is kept so it can be restored on failure.
  - Failure restores the state and says why in a toast, clearing nothing else.
  - Two quick opposite taps (save, then remove) end in the last state, not in a race between responses.
- **Verify:** slow server: the state changes immediately. Rejecting server: it reverts with the message. Two quick taps: the final state is right.

## 3. A banner that tells the story

- **Idea:** the offline banner doesn't only say "offline"; it tells what happens to saved work.
- **Sequence:**
  1. "No connection · Retrying automatically"
  2. After a saved action: "No connection · 3 changes waiting to send"
  3. On return: "Sending 3 changes…"
  4. "All 3 changes sent" with a check mark, for two seconds, then it leaves
  5. If something was rejected: "1 change needs your review", opening it on tap
- **Verify:** a test per stage with its text (in every language); at the end the banner is gone.

## 4. Retry with a visible countdown

- **Idea:** when the app retries by itself, the user sees it: a ring around "Try again" filling up, and "Retrying in 5 s".
- **Rules:**
  - The wait doubles (2, 4, 8, up to 30 seconds) and stops after a limited number of attempts, leaving the button.
  - A tap retries immediately and resets the countdown.
  - The network returning retries immediately.
  - The ring becomes text only under reduced motion.
- **Verify:** a fake clock in the test advances time: each attempt on time, a tap retries now, it stops at the limit.

## 5. Haptics with texture

- **Idea:** controls you drag feel physical.
- **Examples:**
  - Slider: a selection tick at each step, a slightly stronger one at the ends.
  - Spinning picker and calendar: a tick for each value passing under the finger.
  - Pull to refresh and swipe to confirm: a tap at the threshold, another on a successful release.
  - Drag to reorder: a tap on pickup and on drop.
- **Rules:** light ticks only, no sound, a rate limit (no more than one tick every ~50ms on fast drags), system settings honoured, on the same frame as the visual change.
- **Verify:** by hand on a real device. Unit tests check that a tick fires when the value changes, not on every finger movement.

## 6. Sound in one key

- **Idea:** the app's sounds are one family: the same instrument and the same key.
- **Example:** success is two rising notes; error is the same two notes falling; a notice is one of them.
- **Rules:** everything in [feedback.md](feedback.md) §4 (short, quiet, respects silent mode and the sound switch, no sound for taps, navigation or validation errors). High-quality recording, no distortion at high volume.
- **Verify:** listen on a device through its speaker and headphones; sounds are similar in loudness.

## 7. No layout jumps

- **The skeleton matches the real content's size,** and content fades in over it (~200ms), so the page never jumps when data arrives.
- **Numbers roll** to their new value (amounts, counts), with tabular figures so the text doesn't wobble.
- **Images reserve their space** at their aspect ratio before loading, with a dominant colour or a tiny blurred preview (BlurHash), then the real image fades in.
- **List-to-detail transitions** share an element (the image grows into place) when the relationship is obvious, and reverse along the same path.
- **Verify:** a screen recording reviewed frame by frame ([measure.md](measure.md) §2): no layout shift, no flash.

## 8. The app remembers

| What is remembered | Where | When it is forgotten |
| --- | --- | --- |
| Last filter, sort and view | Device | On "Clear", or after a long time |
| Last tab and scroll position in lists | Memory during the session | When the app is closed |
| Drafts (a form, a message, a checkout in progress) | Device | On submit, after some days, or on sign-out |
| The likely choice preselected (last address, last payment method) | Account or device | When it is no longer valid |
| Recent searches | Device | A "Clear" button |

- **Rules:**
  - Memory helps without surprising: a remembered filter is visible on screen with "Clear", so nobody thinks results are missing.
  - Nothing sensitive is remembered on a shared device (amounts, payment details), and everything is cleared on sign-out.
  - A preselected choice can be changed with one tap and is never sent without being seen.
- **Verify:** relaunch: what should stay stayed. Sign out: everything was cleared.

## 9. A time-aware interface

- **Greeting and tone by time of day,** in the user's time zone, not the server's.
- **The big day:** when the user has an important appointment (a trip, a medical visit, a delivery, an event), the home screen turns on that day into what concerns it only: the time, the stages, who to contact. Then it returns to normal.
- **A countdown** to an upcoming date with the single next step.
- **After the date:** a calm thank-you, what to keep from it (photos, receipt), and one rating request a day later, not on the night itself.
- **Quiet at night:** no non-urgent notifications; dark mode follows the system.
- **Calendars and week starts** follow the locale; a secondary calendar (Hijri, Hebrew, Persian) where the audience uses one.
- **Verify:** a fake clock drives every moment (a week before, a day before, the day, a day after), a screenshot of each, and time-zone boundaries (midnight).
