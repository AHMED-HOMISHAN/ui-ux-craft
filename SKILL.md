---
name: ui-ux-craft
description: >
  Design, build, restyle or review the UI and UX of a mobile app, website or web app, Arabic (RTL) or English, in any
  framework: React, Next.js, Tailwind, Vue, Svelte, Angular, HTML/CSS, React Native, Flutter, SwiftUI, Compose. Use when
  a screen, page, form or shared component is created, redesigned or reviewed; when one looks bare, generic or AI-made;
  for choosing colours, dark mode, fonts, icons or motion; for required marks, validation, empty and error states,
  accessibility, RTL and interface wording; and for "make it nicer", "review the design", "is it ready". Not for logic,
  data, APIs, builds or tests, and not for a small edit already spelled out (one colour, margin or word).
  يُستخدم عند إنشاء شاشة أو صفحة أو نموذج أو مكوّن مشترك أو تحسينه أو مراجعته: ألوان، وضع داكن، خطوط، أيقونات، حركة،
  تحقق، حقل مطلوب، إمكانية الوصول، «حسّن الشكل»، «راجع التصميم»، «هل هو جاهز؟». وليس للمنطق أو البيانات أو تعديل قيمة محددة.
license: MIT
---

# UI/UX Craft

Make interfaces that people enjoy looking at, that could only belong to their product, and that are clear and
kind to use. Then prove it on the screen. **Correct but bare is a failure,** the same as pretty but broken. Works with any framework and any coding agent. Arabic and right-to-left are first-class, not a translation.

Every path here starts from the folder this file is in, not from the project: open references from it, and run a script by its full path. If you can't open pictures, the recipes carry the same measurements in words. If you can't run or capture the app, say so in the report and list what is left to look at.

**Keep reusable examples anonymous.** Use synthetic labels and theme tokens. Keep client names, application identifiers, screenshots, private assets and repository paths out of shared examples and Git history.

## Who decides when rules disagree

1. The user's request, then the project's own rules, brand and design system.
2. Accessibility: contrast, targets, screen readers, reduced motion.
3. [arabic-ui.md](references/arabic-ui.md) on Arabic and other RTL screens.
4. This skill's other files.
5. Other design skills that happen to be installed, and personal taste.

A refactor or bug fix **keeps the existing look**. Fonts, brand colours and layout change only when asked, or on something new. State an assumption in one line and go on; stop for a yes only before a redesign's direction, a new font or brand colour in an existing product, or anything that costs money.

## How big is the task?

Decide first, and read only that row. **Between two, take the smaller** and say what was left out.

| Size | For example | Read | Do |
| --- | --- | --- | --- |
| **Touch** | one value, a word, an icon, a gap | Nothing more, or the one file it belongs to | Make it in the project's own tokens and look. A new colour pair is computed. Look at the result once. Answer in a sentence or two |
| **Part** | one component, a field's errors, an empty state | One or two files from the tables below | All its states, light and dark, and RTL if it ships. "Never skipped", for that part only |
| **Screen** | a new form or screen in an existing app | [surfaces](references/surfaces.md), [identity](references/identity.md) §7, its recipe and the parts in [screen-recipes](references/screen-recipes.md), [type-scale](references/type-scale.md) §4, [validation](references/validation.md) §3 to §5 if it has a form, and [arabic-ui](references/arabic-ui.md) or [web-ui](references/web-ui.md) | Everything below |
| **Product** | a new app, a redesign | The order under "A new app" | Everything below |

A new screen is never less than **Screen**, even when the request says "just a page". A small task doesn't grow. Other problems seen on the way are listed in one line each, not fixed.

## Start

1. **Which platform and framework?** Detect them from the project (`pubspec.yaml`, `package.json`, `*.xcodeproj`, Gradle), then open [frameworks.md](references/frameworks.md): it names the one or two short files for React, Tailwind, Vue, Svelte, Angular, React Native, SwiftUI, Compose, component libraries, or anything else. Responsive web apps read both columns below.
2. **What exists?** Open the theme, tokens, shared components and the screen itself. Search before building: the component, the icon or the feature may already be there. Don't touch files someone else is editing.
3. **Who, and how often?** A daily tool is calm and fast. Money needs certainty. A once-in-a-year task needs guidance, not habits.
4. **Build, fix or review?** A review changes nothing unless asked.

### Read for UI

| Step | Mobile | Web |
| --- | --- | --- |
| **Look, first** | [identity.md](references/identity.md), then [screen-recipes.md](references/screen-recipes.md), and review the [generic example](assets/web/showcase/index.html) | the same |
| Base | [ui-craft.md](references/ui-craft.md), [mobile-ui.md](references/mobile-ui.md) | [ui-craft.md](references/ui-craft.md), [web-ui.md](references/web-ui.md) |
| Surfaces | [surfaces.md](references/surfaces.md): the page, no borders at rest, weights that lead and weights that rest, one way to show a choice, few pictures | the same |
| Arabic or RTL | [arabic-ui.md](references/arabic-ui.md) | [arabic-ui.md](references/arabic-ui.md) |
| Text sizes | [type-scale.md](references/type-scale.md), a size for every role and widget, **and the row of the font in use** | the same |
| Icons | [icons.md](references/icons.md) on every screen in scope. For line icons with a theme accent, use [accent-icons.md](references/accent-icons.md) | the same |
| Fonts | [typography.md](references/typography.md), when choosing or changing | the same |
| Motion | [motion.md](references/motion.md) §2 first, and [motion-flutter.md](references/motion-flutter.md) in Flutter | [motion.md](references/motion.md) §2 first, and the framework's own file |
| Lottie | [lottie.md](references/lottie.md), **without being asked**, when the screen is a welcome, a big success, empty, a long wait, offline or server down: made from the product's own drawings by `scripts/make_lottie.py` | the same |
| Last | [design-review.md](references/design-review.md): remove, add, fix | the same |

### Read for UX

| File | Before |
| --- | --- |
| [validation.md](references/validation.md) | any form, field, choice, or button that can be refused |
| [accessibility.md](references/accessibility.md) | any new component, and every review |
| [components.md](references/components.md) | fields, dropdowns, choices, pickers, sheets, confirmations, toasts, navigation, lists |
| [components-more.md](references/components-more.md) | tables, menus, charts, camera, signature, map, card, chat, consent |
| [feedback.md](references/feedback.md) | offline, errors, empty, success, haptics, sound |
| [patterns.md](references/patterns.md), [delight.md](references/delight.md) | payment, notifications, app icon, celebration, "make it nicer" |
| [i18n.md](references/i18n.md), [copy-ar.md](references/copy-ar.md), [copy-en.md](references/copy-en.md) | any text, any second language |
| [testing.md](references/testing.md), [measure.md](references/measure.md) | tests, screenshots, recordings, a review report |

A framework's file is for writing code in it; a review of a picture doesn't need one.

**A new app,** in this order, each when you get there:

1. *Before any code:* identity, surfaces, screen-recipes, arabic-ui, the font's row in type-scale §3, and mobile-ui or web-ui.
2. *Foundations:* copy the ready parts below, put the brand's colours in, draw the product's objects (icons §3).
3. *Screens:* ui-craft, type-scale §4, components for the controls you use, validation §3 to §5 at the first form, the copy file for the sentences.
4. *Life and proof:* motion §2, lottie, testing §3, design-review, accessibility.

### Ready parts

Copy these instead of writing them again, into one folder where their imports work:

```bash
python3 scripts/add_parts.py react <folder>   # html vue svelte angular react-native flutter swiftui · --tailwind --moment
```

It never replaces a file. The notes at the top of each file say what to change. A project that already has its own button,
field or sheet keeps it, and gets the behaviour.

| Gives | Web, every framework: `assets/web/` | React, Vue, Svelte, Angular | React Native | Flutter | SwiftUI |
| --- | --- | --- | --- | --- | --- |
| Colours, sizes, motion by name | `tokens.css`, `tailwind.css` | the same | `theme.ts` | type-scale §6 | `Craft` |
| Press, with focus and a role | `.press` `.btn` | the same | `press.tsx` | `pressable.dart` | `PressStyle` |
| Every option, selected in one way | `.choice` | `ChoiceTile` | `choice-tile.tsx` | `choice_tile.dart` | `ChoiceTile` |
| Every question and outcome, as a card at the bottom | `.ask`, `sheet.js` | `MessageSheet` | `message-sheet.tsx` | `message_sheet.dart` | `.messageSheet` |
| Required marks, red border, message, scroll, shake or pulse | `field-attention.js`, `.css`; it also stops a busy form from being sent again | `Field`, form attention | `form.tsx` | `field_attention.dart` | `CraftField` |
| Phone with its code, amount with its currency, grid of tiles, short time tiles, action bar | `.phone` `.amount` `.tiles` `.times` `.action-bar` | the same | | | |
| [55 accented line icons](references/accent-icons.md) | `accent-icons.js` | `AccentIcon` | `accent-icon.tsx` | `accent_icon.dart` | |
| 34 pastel illustrations | `drawn-icons.js` | `DrawnIcon` | `drawn-icon.tsx` | `drawn_icon.dart` | |
| One light Lottie moment | `moment.js` | the same | | `lottie_moment.dart` | |

**To learn from, not to copy:** the identity surface, a motif and a drawn scene in `assets/flutter/identity_card.dart`
and `.next` with `art.js` in `assets/web/showcase/`. **Flutter only:**
`app_feedback.dart`, the one place for haptics, and `screen_shots.dart`, pictures of real screens from a widget test.

## Work in this order

1. **Say the problem as the user sees it:** "Nobody can tell why the button does nothing", not "add a message".
2. **Identity.** Existing product: find its seven parts and use them. New product or redesign: make them, starting from its world ([identity.md](references/identity.md)).
3. **Structure and tokens.** The recipe for this kind of screen, one focal point, one primary action, the spacing scale, names instead of raw values.
4. **All states:** loading, data, empty, no results, offline, error, disabled with its reason, long text, permission denied.
5. **Behaviour:** press, validation, undo, back, keyboard, nothing typed is lost.
6. **Icons and wording.** Every new sentence is written for its reader.
7. **Motion,** only after the layout is right.
8. **Design review** on the rendered screen, the floor first: carry out its orders, then look again.
9. **Verify** (below), and report honestly.

## Never skipped

In the part you touch, whatever the size of the request. The linked file has the how and the numbers.

**Fixed, in every product:**

- **The floor** ([identity.md](references/identity.md) §7): no new screen ships as plain fields and text on a flat background, or with a default-looking control in it. Demos too.
- **Contrast is computed:** `python3 scripts/contrast.py '#text' '#background'`, or the whole palette with `--list pairs.txt`, in light and dark. Text 4.5:1; large text, icons and lines that mean something 3:1.
- **Targets** 44×44 pt on iOS and touch layouts, 48×48 dp on Android ([accessibility.md](references/accessibility.md) §3).
- **Colours belong together:** a plan of three families at most, ground, main and accent, one job one colour, the same on every screen and in dark ([identity.md](references/identity.md) §6). Counted on the captures: `python3 scripts/color_families.py shots/*.png`.
- **Never colour alone.** Add a word, an icon or a shape.
- **Required is visible before submit,** by a red `*` or the word, one style in the form, gone once answered ([validation.md](references/validation.md) §3).
- **Rejected is impossible to miss, for every kind of widget:** red border and a message on each; then scroll to the first, focus it, one shake or red pulse, one light haptic. The red leaves the moment it is fixed (validation §4).
- **Every press answers at once, and nothing is sent twice,** by tap, Enter or the keyboard's button (validation §5). Nothing typed is lost.
- **One look for "selected"** on every kind of option (surfaces §4).
- **No dialog in the middle of a phone screen.** Questions and alerts rise from the bottom ([components.md](references/components.md) §4).
- **What people will want to change is visible:** "Change" and "Cancel" on a booking's details, the parts of a total before the button that agrees to it, the name of the thing in the question that cancels it, a map or the current location beside a typed address.
- **Motion never makes the app feel slow,** and reduced motion keeps all the information ([motion.md](references/motion.md) §2, §7).
- **Text follows the person's size setting.** Start and end, never left and right. Arabic letter spacing is 0.
- **Nothing invented:** no made-up numbers, reviews, customers or features. A fact the request lacks (a country code, opening hours, terms) goes in one clearly marked drafts file, and in the report as a decision for the owner.
- **A price is shown only when the owner gave it or approved it.** Without one, the screen says before the first question who sets the price, when, and that work waits for a yes. It is never left out in silence and never filled with an estimate of yours, "from" included. If a demo needs numbers, each place that shows one carries the words "Sample price" / «سعر تجريبي» until the owner approves.

**Defaults: hold unless the project or the product's identity gives a written reason** ([identity.md](references/identity.md) §8: the five worth changing, when, and what holds anyway):

- **Page** neutral grey in light, black or almost black in dark, cards a visible step away from it (surfaces §1).
- **No borders at rest.** Space, then fill, then a hairline between rows (surfaces §2).
- **Light text weights:** 400 by default, 500 for what heads a group and for buttons, 700 two or three times on a screen (surfaces §3). A form full of bold is the commonest failure.
- **Text sizes from the scale of the font in use,** because 14 in one family looks like 12 in another: its row in [type-scale.md](references/type-scale.md) §3, or `python3 scripts/font_scale.py Font.ttf`. For an average family body 14, second lines 13, card titles 16; typed text 16 on the web.
- **Compact:** buttons and fields 48, tab icons 24, row icons 28 to 32. If little fits on the screen, the parts are too big.
- **One leading picture,** no object drawn twice, the motif as a pattern on home only. A confirmation is a receipt.
- **Icons:** the product's things in one drawn family, small marks in one plain set, no emoji. Serious things stay familiar ([icons.md](references/icons.md)).
- **At most one Lottie on a screen,** checked with `python3 scripts/lottie_check.py`.

## Verify

- **Open the screen and look at it:** light and dark, in each direction it ships in, smallest phone or 360 px, largest text. Reading the code is not looking. Then run `python3 scripts/empty_space.py` on the normal-size captures: a blank band over 15% of the height is a question to answer, not a hole to fill. `color_families.py` on the same captures answers whether the colours hold together.
- **Use it:** press everything that changed, submit the form empty, send it twice with Enter, go back half-way, cut the network.
- **Tests** target the right element and assert before, after and the opposite ([testing.md](references/testing.md)). Exact sentences are asserted word for word.
- Run the analyzer or linter and the related tests. Haptics, sound and smoothness need a real device.

### Done when

For a screen or a product. A touch or a part needs only the lines it touches.

- [ ] The problem is solved as the user would describe it
- [ ] The rendered screen passes its row of the floor, and a stranger could guess the product with the logo covered
- [ ] Tokens only; contrast computed in both modes; colour families counted; the checklist of [surfaces.md](references/surfaces.md) passes
- [ ] Every state exists and was opened, in light and dark, and in RTL if it ships
- [ ] The form was submitted empty and sent twice: it reacts as [validation.md](references/validation.md) says
- [ ] Accessibility: name, role, state, focus, 200% text, reduced motion
- [ ] The framework file's checklist passes, on the production build
- [ ] Design review run on the rendered screen; its orders done or listed
- [ ] Report: what changed, which defaults were changed and why, what was opened and on what, what was **not** verified, what needs a decision

## Other skills, if installed

Optional. This skill is complete without them.

| Skill | Ask it for | But |
| --- | --- | --- |
| `apple-design` | Spring details, gesture physics, guideline lookups | Translate to the project's framework |
| `ui-ux-pro-max` | Palettes, font pairings, product patterns, mainly for web | Suggestions to map onto tokens, never raw values in a screen |
| `impeccable` | Fonts, icons and a mechanical scan on web projects | It leans bold: keep an existing identity |
| `unslop` | A deeper review of a generic-looking page | Keep the product's real fonts and brand |
| The project's own design skill | Everything it covers | **It wins over this one** |
