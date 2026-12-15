---
name: ui-ux-craft
description: >
  Design, build, polish and verify UI and UX for any mobile app, website or web app, Arabic (RTL) or
  English. UI: layout, colour, contrast, dark mode, fonts, icons, Apple-style motion, and a design review
  that says what to remove and add so nothing looks AI-made. UX: every state, required marks (red * or
  the word), validation on every widget (red border, shake or red pulse, scroll to it, light haptic),
  accessibility, feedback, copy, i18n, tests. Use for any screen, page, component, form, icon, font,
  animation or theme, and for "make it nicer", "review the design", "is it ready". يُستخدم لأي عمل واجهة:
  تصميم شاشة أو موقع، تحسين، مراجعة، أيقونات، خطوط، ألوان، وضع داكن، حركة، نموذج، تحقق، حقل مطلوب،
  إمكانية الوصول، تجربة المستخدم، حتى لو قال «صفحة» أو «زر» فقط.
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

## Start

1. **Which platform?** Detect it from the project (`pubspec.yaml`, `package.json`, `*.xcodeproj`, Gradle). Responsive web apps read both columns.
2. **What exists?** Open the theme, tokens, shared components and the screen itself. Search before building: the component, the icon or the feature may already be there. Don't touch files someone else is editing.
3. **Who, and how often?** A daily tool is calm and fast. Money needs certainty. A once-in-a-year task needs guidance, not habits.
4. **Build, fix or review?** A review changes nothing unless asked.

### Read for UI

| Step | Mobile | Web |
| --- | --- | --- |
| **Look, first** | [identity.md](references/identity.md), then [screen-recipes.md](references/screen-recipes.md), and review the [generic example](assets/web/showcase/index.html) | the same |
| Base | [ui-craft.md](references/ui-craft.md), [mobile-ui.md](references/mobile-ui.md) | [ui-craft.md](references/ui-craft.md), [web-ui.md](references/web-ui.md) |
| Surfaces | [surfaces.md](references/surfaces.md), **always**: grey and black pages, no borders at rest, weights that lead and weights that rest, one way to show a choice, few pictures | the same |
| Arabic or RTL | [arabic-ui.md](references/arabic-ui.md) | [arabic-ui.md](references/arabic-ui.md) |
| Text sizes | [type-scale.md](references/type-scale.md), **always**: a size for every role and widget, **and the row of the font in use** | the same |
| Icons | [icons.md](references/icons.md), **always, without being asked**: a family drawn for the product, from the kit in `assets/flutter/drawn_icon.dart` | the same, `assets/web/drawn-icons.js` |
| Fonts | [typography.md](references/typography.md), when choosing or changing | the same |
| Motion | [motion.md](references/motion.md) §2 first, and [motion-flutter.md](references/motion-flutter.md) in Flutter | [motion.md](references/motion.md) §2 first |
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

Read what the task needs, not everything.

- **A fix:** the one or two files it touches.
- **One new form or screen in an existing app:** surfaces, identity §7, the parts in screen-recipes, type-scale §4, icons §3, validation §3 and §4, and arabic-ui or web-ui.
- **A new app,** in this order, each when you get there:
  1. *Before any code:* identity, surfaces, screen-recipes, arabic-ui, the font's row in type-scale §3.
  2. *Foundations:* copy the ready parts below, put the brand's colours in, draw the product's objects (icons §3).
  3. *Screens:* type-scale §4, components for the controls you use, validation §3 to §5 at the first form, the copy file for the sentences.
  4. *Life and proof:* motion §2, lottie, testing §3, design-review, accessibility.

### Ready parts

Copy these instead of writing them again. The notes at the top of a file say what to change.

| Flutter, `assets/flutter/` | Web, `assets/web/` | Gives |
| --- | --- | --- |
| `pressable.dart` | `.press` in `showcase.css` | Press, keyboard focus, button or choice for a screen reader |
| `choice_tile.dart` | `.choice` in `showcase.css` | Every option, selected in one way |
| `message_sheet.dart` | `.ask` in `showcase.css` | Every question, warning and outcome, as a card at the bottom |
| `field_attention.dart` | `field-attention.js`, `.css` | Required marks, red border, message, scroll, shake or pulse |
| `drawn_icon.dart` | `drawn-icons.js` | The drawn icon family |
| `identity_card.dart`  | `.next` in `showcase.css`, `art.js` | The identity surface, a motif and a drawn scene, as an example of how to build yours |
| `lottie_moment.dart` | `moment.js` | One light Lottie moment |
| `app_feedback.dart` | | The one place for haptics |
| `screen_shots.dart` | | Pictures of real screens from a widget test |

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

These hold on every screen, even when the request is small:

- **The floor** ([identity.md](references/identity.md) §7): no new screen ships as plain fields and text on a flat background, and no default-looking control is left in it. This includes demos, tests and "simple" pages that people will see.
- **Contrast is computed:** `python3 scripts/contrast.py '#text' '#background'`, or the whole palette with `--list pairs.txt`. Text 4.5:1, large text, icons and control borders 3:1, in light and dark.
- **Required is visible before submit:** a red `*` or the word "Required" / «مطلوب», read aloud as a word; one style in the form, and it leaves once answered.
- **Rejected is impossible to miss, for every kind of widget:** red border and a message on each; then scroll to the first, focus it, one shake or red pulse, one light haptic. The red leaves the moment it is fixed. Start from the tested code in `assets/flutter/` or `assets/web/`.
- **Page:** neutral grey in light, black or almost black in dark, cards a visible step away from it ([surfaces.md](references/surfaces.md) §1). An existing product keeps its own.
- **No borders at rest.** Space, then fill, then a hairline between rows. An outline means focused, selected or rejected.
- **One look for "selected"** on every kind of option.
- **Light text weights:** 400 by default, 500 for what heads a group and for buttons, 700 two or three times on a screen ([surfaces.md](references/surfaces.md) §3). A form full of bold is the commonest failure.
- **Pictures stay behind information:** one leading picture on a screen, no object drawn twice, the motif on home only. A confirmation is a receipt, not a poster.
- **What people will want to change is visible:** a booking or order shows "Change" and "Cancel" on its details, not in a hidden menu. A total shows its parts before the button that agrees to it, and a question that cancels names what is cancelled. An address can be picked on a map or from the current location, not only typed.
- **No dialog in the middle of the screen.** Confirmations and alerts rise from the bottom as a message sheet ([components.md](references/components.md) §4).
- **Never colour alone.** Add a word, an icon or a shape.
- **Text sizes come from the scale of the font in use:** 14 in one family looks like 12 in another, so take the family's row or run `python3 scripts/font_scale.py Font.ttf`. For an average family: body 14, second lines and errors 13, card titles 16, nothing under 11.5 but a badge count; typed text 16 on the web. Arabic gets taller lines.
- **Compact, not oversized:** buttons and fields 48, tab icons 24, row icons 28 to 32, one hero per screen. Importance comes from weight, colour and space. If little fits on the screen, the parts are too big.
- **Targets** 44×44 pt on iOS, 48×48 dp on Android, 24×24 px at least on the web.
- **Icons:** the product's things in one drawn family with its own colours and world, gentle and rounded where the brand allows; small marks in one plain set. Serious things stay familiar and have no face. No emoji. Selected differs by shape. An existing product keeps its icons.
- **Start and end,** never left and right. Arabic letter spacing is 0.
- **Every press answers at once.** A working button shows it is working and can't be sent twice.
- **Motion never makes the app feel slow:** content and buttons work from the first frame, an entrance ends within 350 ms and runs once, a loader waits 300 ms before it shows, and no splash plays to its end.
- **At most one Lottie on a screen,** prepared early, with a still drawing in its place until it is ready, and checked with `python3 scripts/lottie_check.py`. Nothing is loaded at startup for it.
- **Reduced motion** removes movement and keeps all the information.
- **Nothing invented:** no made-up numbers, reviews, customers or features. When the screen needs a fact the request lacks (a price, a country code, opening hours, terms text), keep all such drafts in one clearly marked file, and list them in the report as decisions for the owner. **A missing price is never dropped in silence:** show a marked draft range, or say before the first question who sets the price and when.

## Verify

- **Open the screen and look at it:** light and dark, in each direction it ships in, smallest phone or 360 px, largest text. Reading the code is not looking. Then run `python3 scripts/empty_space.py` on the normal-size captures: no blank band over 15% of the height.
- **Use it:** press everything that changed, submit the form empty, go back half-way, cut the network.
- **Tests** target the right element and assert before, after and the opposite ([testing.md](references/testing.md)). Exact sentences are asserted word for word.
- Run the analyzer or linter and the related tests. Haptics, sound and smoothness need a real device.

### Done when

- [ ] The problem is solved as the user would describe it
- [ ] The rendered screen passes its row of the floor, and a stranger could guess the product with the logo covered
- [ ] Tokens only; contrast computed in both modes
- [ ] Text sizes match the font's row in [type-scale.md](references/type-scale.md) §3, or the project's own scale
- [ ] [surfaces.md](references/surfaces.md) checklist passes in light and dark: steps computed, no outlined boxes at rest, one selection style, one leading picture
- [ ] Every state exists and was opened
- [ ] The form was submitted empty: every widget reacts as [validation.md](references/validation.md) §4 says
- [ ] Icons reviewed at real size ([icons.md](references/icons.md) §8)
- [ ] Accessibility: name, role, state, focus, 200% text, reduced motion
- [ ] Motion: the screen was used fast and nothing made you wait; every Lottie passes the check
- [ ] RTL opened, if the product ships in an RTL language
- [ ] Design review run on the rendered screen; its orders done or listed
- [ ] Report: what changed, what was opened and on what, what was **not** verified, what needs a decision

## Other skills, if installed

Optional. This skill is complete without them.

| Skill | Ask it for | But |
| --- | --- | --- |
| `apple-design` | Spring details, gesture physics, guideline lookups | Translate to the project's framework |
| `ui-ux-pro-max` | Palettes, font pairings, product patterns, mainly for web | Suggestions to map onto tokens, never raw values in a screen |
| `impeccable` | Fonts, icons and a mechanical scan on web projects | It leans bold: keep an existing identity |
| `unslop` | A deeper review of a generic-looking page | Keep the product's real fonts and brand |
| The project's own design skill | Everything it covers | **It wins over this one** |
