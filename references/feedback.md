# Feedback: connectivity, states, icons, haptics and sound

Principle: **every outcome has one consistent form across the whole app.** Success looks, feels and
sounds the same everywhere, and so does an error. Nothing exceeds its need: one clear signal beats three
simultaneous ones. The three rules from Apple's audio-haptic design apply throughout: **causality**
(fire on the event that caused it), **harmony** (visual, sound and haptic on the same frame) and
**utility** (only where it earns its place).

## 1. Offline

### The banner

- **A small pill under the status bar** that floats over content, so nothing underneath moves, and doesn't catch touches.
- **Text:** "No connection · Retrying automatically". When screens show saved data: "No connection · Showing your last saved copy".
- **When the network returns:** "Back online" for two seconds, then it slides away.
- **Not for a blip:** it waits about two seconds of sustained loss before appearing, so it doesn't flicker while switching networks.
- **Not a sheet,** and it doesn't block use; people browse what is saved.
- **Accessibility:** announced once per change, not continuously.
- **Colour:** neutral and dark, not red. Being offline is neither the user's fault nor the app's.
- **Nicer:** a banner that tells what happens to saved work, and a retry with a visible countdown ([delight.md](delight.md) §3, §4).

### Real connectivity, not network type

- Connectivity libraries (`connectivity_plus`, `NWPathMonitor`, `ConnectivityManager`, `navigator.onLine`) report the interface, not whether the internet works. Wi-Fi without internet, or a hotel captive portal, looks "connected".
- So: **a request failing for network reasons** means offline even if the library disagrees, and **a request succeeding** means back.

### Screens and actions

- **Reads:** the last saved copy with a line giving its age ("Updated 5 min ago"). With nothing saved, an offline screen that retries by itself when the network returns.
- **Writes:** either saved locally and marked "Will send when you're back online", or the button says plainly that it needs a connection. Never fail silently, never vanish.
- **On return:** visible screens refresh themselves, saved actions are sent, the banner says "Back online".

### Verify

- [ ] Network cut: the banner appears after the delay, content doesn't move, touches pass through
- [ ] Wi-Fi without internet (or a server that doesn't answer) is treated as offline
- [ ] Network back: "Back online" then gone, screens refresh by themselves
- [ ] A blip doesn't show the banner
- [ ] A write while offline is saved and marked, or refused with a clear reason

## 2. States: an icon for every problem and every success

**Every state has its own icon or illustration, a title, a line of explanation and one action.** No
generic "error" icon for everything: at a glance the user should know whether the problem is the network,
the server, the link or their access.

| State | Cause | Icon | Title (example) | Action | Auto-retry | Where |
| --- | --- | --- | --- | --- | --- | --- |
| Offline | No network, timeout before reaching the server | Cloud or Wi-Fi with a slash | No connection | "Try again" | Yes, when the network returns | A page if nothing is saved, otherwise the banner only |
| Slow | Timeout after reaching the server | Hourglass | The connection is slow | "Try again" | No | In the part that failed |
| Server error | 500–504 | Server or cloud with an exclamation mark | We couldn't reach our service | "Try again" | One delayed attempt | Page, or in the part that failed |
| Maintenance | 503 with a maintenance flag | Wrench | We're improving the service | None; the return time if known | Yes, every minute | Full page |
| Not found | 404, an old link, a deleted item | Compass or map with a question mark | We couldn't find this page | "Go home" | No | Page |
| Gone or cancelled | 410, or a cancelled item | Bin or crossed-out calendar | This booking is no longer available | "Browse others" | No | Page or card |
| Session expired | 401 | Key or door | Your session ended | "Sign in", then back to the same place | No | One message sheet, not one per request |
| Forbidden | 403 | Lock | This page isn't available to your account | "Go back" | No | Page |
| Too many requests | 429 | Gauge or meter | Too many attempts | Countdown to the next attempt | Yes, after the wait | In place |
| Invalid data | 422 | No page icon: the error is in its widget | — | Fix it | No | In the widget ([validation.md](validation.md)) |
| Conflict | 409, changed on the server, just taken | Crossed arrows or a calendar with a mark | This slot was just booked | "Pick another time" | No | Sheet |
| Update required | 426, or an outdated version | Up-arrow in a circle | Update the app to continue | "Update" opens the store | No | Full page |
| Payment declined | Card declined, insufficient funds | Card with an × | Payment didn't go through | "Try another method"; say nothing was charged | No | Sheet |
| Permission denied | Camera, location, notifications | Crossed-out camera, pin or bell | We need the camera to photograph the document | "Open Settings" | No | In place |
| Empty | No data yet | The screen's own subject (heart for favourites, calendar for bookings) | No favourites yet | An action that fills it | — | In place |
| No results | Search or filter | Magnifier with a question mark | No results for "…" | A suggestion, or the criterion that brings back the most results | — | In place |
| Pending | e.g. a transfer awaiting review | Clock | We're reviewing your receipt | None; the expected time | — | Card |
| Partial success | 3 of 5 files uploaded | Check mark with a small warning | 3 of 5 photos uploaded | "Retry the rest" | No | In place |
| Success | Done | Check mark, or the moment's illustration for big moments | Booked | The next step | — | In place, or a page for a big moment |

### Icon and illustration rules

Family, style and drawing: [icons.md](icons.md).

- **One family** of icons with one stroke and style; large illustrations in one style.
- **Nicer:** illustrate states with the product's own world instead of generic icons ([delight.md](delight.md) §1).
- **Colour by meaning:** errors needing attention in the danger colour, offline and empty in neutral, success in the success colour, waiting in a calm warning tone. **Shape carries the meaning, not colour alone.**
- **Animations** (Lottie) for few moments only: welcome, empty, a long wait, offline, server error, big success. They play once or a few rounds and rest, never delay the text or the button, and become a still image under reduced motion: [lottie.md](lottie.md).
- **Text never blames** and shows no technical codes. Log the code; show a short reference number only if support needs it.
- **Place by size:** a whole page failing gets a page; part of a page failing shows its error in that part (the list stays, the failed section shows its state); a small action failing gets a toast or a line under the button.
- **Directional icons mirror in RTL** (arrows, "back", progress); others (clock, check mark, play) don't. See [i18n.md](i18n.md).

### Verify

- [ ] Every state from the table that applies has a screenshot in light and dark
- [ ] HTTP status or exception type maps to the right state: a unit test for the mapping function
- [ ] 401 shows its sheet once even if several requests fail together, and after sign-in the user returns to the same place
- [ ] A failing part of the screen doesn't take the whole screen down

## 3. Haptics

### One fixed table

| Moment | Haptic | iOS | Android | Flutter |
| --- | --- | --- | --- | --- |
| Ordinary tap on a button or card | Very light, or none | `UIImpactFeedbackGenerator(.light)` | `HapticFeedbackConstants.VIRTUAL_KEY` | `HapticFeedback.lightImpact()` |
| Selection change (switch, chip, tab, spinning picker) | Selection tick | `UISelectionFeedbackGenerator` | `CLOCK_TICK` | `HapticFeedback.selectionClick()` |
| Validation error on submit | **One** light tap | `.light` once | `REJECT` (API 30+) or a light tap | `lightImpact()` once |
| Server or network error | **Two** close taps (~100ms apart) | `UINotificationFeedbackGenerator(.error)` | `REJECT` | two `lightImpact()` |
| Success | **One** medium tap | `UINotificationFeedbackGenerator(.success)` | `CONFIRM` (API 30+) | `mediumImpact()` |
| Threshold reached (pull to refresh, swipe to confirm) | A tap at the threshold | `.medium` | `GESTURE_THRESHOLD_ACTIVATE` (API 34+) | `mediumImpact()` |
| Warning (nearing a limit, a dangerous action) | Warning | `.warning` | `REJECT` | `heavyImpact()`, sparingly |

On the web, the Vibration API is limited (unsupported on iOS Safari); treat haptics as an enhancement and never rely on them.

### Restraint

- **One haptic per event.** Not per keystroke, not per item appearing, not repeated when several requests fail at once.
- **No long vibrations** (`vibrate()` or patterns of hundreds of milliseconds) except for rare critical alerts; long ones feel like a fault.
- **Error differs from success:** two taps for an error, one for success. After a few days people know the outcome without looking.
- **System settings are honoured:** if the user turned off touch feedback, nothing. An app with a sounds switch may add a haptics switch.
- **One place in the code** decides haptics and sound together ([app_feedback.dart](../assets/flutter/app_feedback.dart): `AppFeedback.succeeded()`, `failed()`, `rejected()`, `selected()`). Screens never call the platform haptic API directly, and the ready parts take it as a parameter: `FieldAttentionController(haptic: AppFeedback.rejected)`.

### A rejected widget

Shake or red pulse, with one light haptic, on the first invalid widget only. The whole behaviour, and which widget gets which, is in [validation.md](validation.md) §4.

## 4. Sound

### When

| Moment | Sound? |
| --- | --- |
| Success of an important action (payment, booking, sending) | Yes: a short, warm, rising tone |
| A server or network error that blocks progress | Yes: a short, soft, falling tone, **not an alarm** |
| A validation error the user fixes themselves | **No**; the haptic and text are enough |
| Ordinary taps, navigation, scrolling, selection | **No** |
| Small success (copying a number, saving a favourite) | No, or the haptic alone |
| A big moment (booking confirmed, last task finished) | The same success sound, with the illustration. No music |

### Rules

- **Short:** success and error under about 600ms.
- **Quiet:** below system sounds, one tone for success and one for error across the app.
- **Respects silent mode:** on iOS play with an audio session category that follows the silent switch and doesn't stop the user's music (`AVAudioSession.Category.ambient`); on Android, no sound when the phone is silent or on vibrate; on the web, never autoplay and only after a user gesture.
- **An "App sounds" switch** in settings, applied immediately.
- **Sound never carries information alone:** whatever the sound says, the text and icon say too, for people with sound off or who can't hear.
- **A small file, preloaded,** so it never lags its moment.

## 5. Coordinating signals

| Event | Visual | Haptic | Sound |
| --- | --- | --- | --- |
| Validation error on submit | Red border and text on every invalid widget; the first one is scrolled to, focused, and shakes or pulses | One light tap | No |
| Server or network error on an action | Sheet or toast with the state's icon | Two taps | Error tone |
| A page fails to load | The state's page with its icon | No (the user didn't do anything) | No |
| Network lost | The banner | No | No |
| Success of an important action | The button turns into a check mark, or the moment's page | One medium tap | Success tone |
| Small success | The icon changes in place (the heart fills) | One light tap | No |
| "Undo" | Toast | No | No |

- **What the user didn't do doesn't buzz or chime:** a load failing on its own, a background refresh, an in-app notification.
- **One signal per event** even if two things happen at once. A success followed by navigation doesn't play two sounds.
- **Same frame:** the haptic, the sound and the visual change land together.

## 6. Verify

- [ ] One place in the code for haptics and sound; no direct calls in screens (`grep` for the platform APIs outside it)
- [ ] Unit test: each event triggers the right signal; error is two taps, success one
- [ ] The sounds switch silences immediately; silent mode honoured (tested on a device)
- [ ] Validation error: no sound, one tap, only the first widget shakes or pulses, no movement under reduced motion
- [ ] Several failing requests produce one signal
- [ ] Tried on a real device: tests can't feel haptics or hear sound, so strength and length are judged by hand
