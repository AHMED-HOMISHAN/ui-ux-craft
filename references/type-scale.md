# Text sizes

Read on every screen that shows text. Choosing the family is [typography.md](typography.md); this file is
how big, how heavy and how tall.

**A project that already has a scale keeps it.** Use its names, and report a size that breaks §5 instead of
quietly changing it. On a new product, or one with no scale, start from this one.

## 1. The scale

These are for a family of average build; §3 gives the row for the family in use. Sizes are in `sp` (Android, Flutter), `pt` at the default Dynamic Type size (iOS) and px at a 16 px root (web, written in `rem`).

| Role | Phone | Web app | Web page | Weight | Used for |
| --- | --- | --- | --- | --- | --- |
| Display | 24 | 24 | 36 to 56, fluid | 700 | One hero number or headline. At most one per screen |
| Headline | 20 | 20 | 28 | 700 | Screen title, section of a page |
| Title | 16 | 16 | 20 | 500 | Card or sheet title, section header |
| Body | 14 | 14 | 16 to 17 | 400; 500 on a button or a selected name | Reading text, main line of a row, button |
| Body small | 13 | 13 | 14 to 15 | 400 | Second line, help, error message |
| Label | 13 | 13 | 14 | 500 | Chip, tab, table header, link beside a title |
| Caption | 11.5 | 12 | 13 | 400 | Date, counter, legal note, bottom tab |
| Micro | 10.5 | 11 | none | 700 | **Only** a count in a badge |

**This is deliberately compact.** Interfaces drawn at 16 and up look like a template blown up to fill the screen: less fits, everything shouts, and the one thing that matters no longer stands out. Good phone apps read at 13.5 to 14.

- **The one hero line may be larger,** 32 to 48, when the words or the number are the picture ([identity.md](identity.md) §8). The reading sizes stay.
- **Roomy, +2 on every role,** only with a reason: long reading, older readers, children, use at arm's length or while moving. Decide once for the product, in the theme, and say why.
- **Dense work tools** keep these sizes and tighten the spacing instead.
- **People who need larger text set it on their phone,** and the layout must follow up to 200% (§5). That is what makes a compact default fair.
- **Tablet and desktop** don't scale everything up. Body stays; display and headline grow a step; line length is capped.
- **Four sizes on one screen** are usually enough. Needing a sixth means the structure is unclear.

## 2. Line height and Arabic

| Role | Latin | Arabic |
| --- | --- | --- |
| Display, headline | 1.1 to 1.25 | 1.3 to 1.45 |
| Title, label | 1.3 to 1.4 | 1.4 to 1.5 |
| Body | 1.5 | 1.6 to 1.8 |
| Caption | 1.35 | 1.5 |

- Never lower a size so that a long Arabic word fits. Let it wrap, shorten the wording or widen the space.

## 3. The size depends on the family

**14 in one family is not 14 in another.** The body of an Arabic letter fills 51% of the size in Alexandria, 44% in Tajawal and 29% in Amiri, so the same number looks huge in one and weak in the next. The table in §1 is for a family of average build. For the product's own family:

```bash
python3 scripts/font_scale.py path/to/Font.ttf            # sizes and line heights for this family
python3 scripts/font_scale.py a.ttf b.ttf --compare       # when choosing between families
```

It measures the letters in the file. Measured already (regular weight; Latin families by their Latin letters):

| Family | Display | Headline | Title | Body | Small, label | Caption | Line: heading / body |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Alexandria | 21 | 17.5 | 14.5 | 13 | 12 | 11.5 | 1.5 / 1.78 |
| Noto Kufi Arabic | 22 | 18.5 | 15 | 13 | 12 | 11.5 | 1.41 / 1.69 |
| Cairo | 22.5 | 18.5 | 15 | 13 | 12 | 11.5 | 1.39 / 1.67 |
| Almarai | 23 | 19 | 15.5 | 13.5 | 12.5 | 11.5 | 1.38 / 1.66 |
| El Messiri | 23.5 | 19.5 | 15.5 | 13.5 | 12.5 | 11.5 | 1.27 / 1.55 |
| Changa | 24 | 20 | 16 | 14 | 13 | 11.5 | 1.29 / 1.57 |
| Readex Pro | 23.5 | 19.5 | 16 | 14 | 13 | 11.5 | 1.47 / 1.75 |
| IBM Plex Sans Arabic | 24 | 20 | 16 | 14 | 13 | 11.5 | 1.34 / 1.62 |
| Rubik | 24 | 20 | 16 | 14 | 13 | 11.5 | 1.25 / 1.5 |
| Marhey | 24 | 20 | 16 | 14 | 13 | 11.5 | 1.4 / 1.68 |
| Reem Kufi | 23.5 | 19.5 | 16 | 14 | 13 | 11.5 | 1.38 / 1.66 |
| Tajawal | 24.5 | 20.5 | 16 | 14 | 13 | 11.5 | 1.25 / 1.5 |
| Noto Sans Arabic | 25 | 21 | 17 | 14.5 | 13.5 | 12 | 1.36 / 1.64 |
| Vazirmatn | 25.5 | 21 | 17 | 15 | 13.5 | 12 | 1.33 / 1.61 |
| Baloo Bhaijaan 2 | 25.5 | 21.5 | 17 | 15 | 14 | 12.5 | 1.31 / 1.59 |
| Amiri | 25.5 | 21.5 | 17 | 15 | 14 | 12.5 | 1.5 / 1.8 |
| Noto Naskh Arabic | 26 | 21.5 | 17.5 | 15 | 14 | 12.5 | 1.33 / 1.61 |
| Mada | 26.5 | 22 | 17.5 | 15.5 | 14.5 | 12.5 | 1.25 / 1.5 |
| Inter | 23.5 | 19.5 | 15.5 | 13.5 | 12.5 | 11.5 | 1.14 / 1.49 |
| DM Sans | 24 | 20 | 16 | 14 | 13 | 11.5 | 1.15 / 1.5 |
| Roboto | 23.5 | 20 | 16 | 14 | 13 | 11.5 | 1.16 / 1.51 |
| Figtree | 24.5 | 20 | 16 | 14 | 13 | 11.5 | 1.11 / 1.46 |
| Nunito | 24.5 | 20.5 | 16 | 14 | 13 | 11.5 | 1.1 / 1.45 |
| Source Sans 3 | 25 | 21 | 16.5 | 14.5 | 13.5 | 12 | 1.14 / 1.49 |

- **How to use it:** put the family's row in the theme's roles. Everywhere else in this skill, read "14" as the body role, "13" as small or label, "20" as headline, and so on.
- **Changing the family means changing the scale** in the same edit, then looking at every screen again.
- **Arabic and Latin in different families:** measure each, and give each language its own row.
- **Typed text on the web stays at 16 or more** on touch screens whatever the row says, or iOS Safari zooms.
- **Nothing under 11.5,** even in a large family; the script holds that floor.
- The line heights are the least that reads well. Long text can take 0.1 more.
- Numbers get close, the eye decides: compare with the product's own sentences at real size.
- **An existing project keeps its sizes.** If its family was set with another family's numbers, report it; don't change it in passing.

## 4. Size in each widget

Phone and web app, for an average family. A second size means a second, quieter role.

| Widget | Sizes |
| --- | --- |
| Top bar title | Headline 20 on a main screen, title 16 once there is a back arrow |
| Bottom tab name | 11.5. Never an ellipsis: shorten the word |
| Text field | Label 13 above in the second colour, typed text and hint 14 (**16 in a web field,** see §5), help 13 |
| Required | `*` at the label's size; the word "Required" / «مطلوب» at 11.5 to 12, weight 400: its colour is enough |
| Error message | 13, weight 500: it is the line people most need to read |
| Button | 14 at 500; compact button 13; text link the size of its sentence |
| Dropdown | Chosen value 14, options 14, an option's second line 13, group heading 12 |
| Date picker | Month name 16, days 14, weekday names 11.5 to 12; chosen date in the field 14 |
| Time and duration | The number 20 to 24, its unit 13 |
| Radio, checkbox, switch row | Main line 14, explanation 13 |
| Choice tile | Name 14 at 400, 500 once selected; second line 13 at 400 |
| A question or section in a form | 16 at 500 |
| Chip, filter, segmented control | 13 |
| Stepper | Number 16 at 500, "Only 4 left" 13 |
| Slider | Current value 14 at 500, the two ends 11.5 |
| Rating | Average 24 as a hero or 13 in a row, number of reviews 12 |
| One-time code | Digits 20 at 500, resend and timer 13 |
| Upload | Prompt 14, allowed types and size 13, file name 13, progress 11.5 |
| Signature | "Sign here" 14, "Clear" 13 |
| Address and map | Address found 14, details 13, a label on the map 12 |
| Payment | Card digits 16, saved method 14, its last four digits 13 |
| Price | The number 16 to 17 at 700, the currency 11.5 to 12 beside it, the old price 12 struck through |
| Total | Label 13, amount 17 to 18 at 700: the largest number in its card |
| Product options | Group name 14 at 500, option 13 to 14, extra cost 13 |
| Tabs, steps, folded section | Tab 13, step name 11.5 to 12, section header 14 at 500; its error count 11 bold |
| Table | Header 12 at 500, cells 13, total row 14 at 500 |
| Card in a list | Name 14 at 400, second line 13 at 400, date or count 11.5 |
| Sheet, message sheet | Title 16, text 14, buttons 14 |
| Toast, banner | 13, its action 13 at 500 |
| Tooltip | 12 |
| QR and camera | Instruction 14 over a dark backing, "Enter the code" 14 |
| Chat | Message 14, sender 13 at 500, time and status 11, day divider 11.5 |
| Biometrics, permission, consent | Title 16 to 18, reason 14, both answers the **same** size and weight |
| Empty and error state | Title 16, explanation 13 to 14, button 14 |
| Chart | Headline number 24, title 14 to 16, axes and legend 11.5 |

## 5. Limits

- **Nothing under 11.5** except a badge count and a chat timestamp, and neither may be the only place something is said.
- **16 for anything typed on the web,** or iOS Safari zooms the page on focus.
- **Prices, fees, conditions and errors never drop to caption** to look less important.
- Size and colour don't both fade: small text keeps 4.5:1, in both modes.
- Neighbouring roles differ clearly by size, weight or colour: 14 at full ink over 13 in the quiet colour works; 14 beside 14.5 in the same ink is noise.
- **Sizes follow the user.** `sp`, Dynamic Type or `rem`, never fixed pixels. Test at 200%: rows wrap, buttons get taller, nothing is cut.
- No automatic shrinking (`FittedBox`, `adjustsFontSizeToFitWidth`) on sentences. It is acceptable on one hero number, with a floor.
- A fixed height around text is a bug waiting for large text. Use a minimum height with padding.

## 6. In code

Sizes live in the theme. A screen names a role and never writes a number.

### Flutter

Material reads these slots by itself, so filling them fixes most widgets at once.

```dart
const appFontFamily = 'YourFamily'; // as declared in pubspec.yaml

// The numbers are the average row. Put the family's own row from §3 here.
TextTheme buildTextTheme({required bool isArabic}) {
  final heading = isArabic ? 1.4 : 1.2;
  final compact = isArabic ? 1.5 : 1.35;
  final reading = isArabic ? 1.65 : 1.5;
  TextStyle role(double size, double height, [FontWeight weight = FontWeight.w400]) => TextStyle(
        fontSize: size,
        height: height,
        fontWeight: weight,
        fontFamily: appFontFamily, // by name: a style used outside the theme (a toast in the overlay) has no other
        letterSpacing: isArabic ? 0 : null, // Material adds tracking, which breaks Arabic joins
      );
  return TextTheme(
    displaySmall: role(24, heading, FontWeight.w700),
    titleLarge: role(20, heading, FontWeight.w700), // AppBar
    titleMedium: role(16, compact, FontWeight.w500), // section, question, card and sheet titles
    titleSmall: role(13, compact, FontWeight.w500), // TabBar
    bodyLarge: role(14, reading), // typed text, list rows
    bodyMedium: role(13, reading), // second lines, snack bar; also a bare Text
    bodySmall: role(11.5, compact), // caption; also field help and errors, see below
    labelLarge: role(14, compact, FontWeight.w500), // buttons, chips
    labelMedium: role(11.5, compact), // navigation bar
    labelSmall: role(10.5, compact, FontWeight.w700), // badge count only
  );
}
```

Three defaults need a hand: field errors and help take the caption size (`InputDecorationTheme.errorStyle` and `helperStyle` at 13), chips take the button size (`ChipThemeData.labelStyle` at 13), and a dialog that a package opens by itself is 24 over 14 (`DialogThemeData.titleTextStyle` at 16, `contentTextStyle` at 14).

### Web

```css
:root {
  --text-micro: 0.6875rem;  --text-caption: 0.75rem;  --text-small: 0.8125rem;
  --text-body: 0.875rem;    --text-title: 1rem;       --text-headline: 1.25rem;
  --text-display: 1.5rem;
  --leading-heading: 1.2;   --leading-body: 1.5;
}
input, select, textarea { font-size: max(1rem, 16px); } /* under 16, iOS Safari zooms the page */
:root:lang(ar) { --leading-heading: 1.4; --leading-body: 1.7; }
/* A public page's headline: 36 on a phone, 56 on a desktop. The rem part keeps zoom working. */
.page-headline { font-size: clamp(2.25rem, 1.5rem + 3vw, 3.5rem); line-height: var(--leading-heading); }
```

### iOS and Android

iOS: the system text styles (`.largeTitle`, `.title2`, `.headline`, `.subheadline` 15, `.footnote` 13; `.body` is 17, for long reading, `.caption`), or a custom font through `relativeTo:`. Compose: `MaterialTheme.typography` in `sp`, with the same roles.

## Checklist

- [ ] No raw size in a screen; every text has a role
- [ ] Squint: the first thing you see is the most important one
- [ ] The sizes are the row of the family in use (§3), not the average one
- [ ] Typed text, errors and captions at their roles; nothing under 11.5 but the two exceptions
- [ ] Arabic and Latin compared at real size; line height set for Arabic
- [ ] Smallest phone with the longest real text, and 200% text size
