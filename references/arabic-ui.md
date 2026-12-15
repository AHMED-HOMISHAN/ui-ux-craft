# Arabic UI: look, layout and feel

Arabic is designed for, not translated into. Read for any Arabic screen, and for other right-to-left
scripts with their own fonts. Mechanics (bidi, plurals, formats) are in [i18n.md](i18n.md), wording in
[copy-ar.md](copy-ar.md). **This file wins over the general ones where they differ.**

## 1. Direction

- Set it once at the root: `<html lang="ar" dir="rtl">`, or the app's locale.
- Start and end everywhere, never left and right: `EdgeInsetsDirectional`, `AlignmentDirectional`, `PositionedDirectional`; `leading`/`trailing`; `margin-inline`, `inset-inline`, `text-align: start`.
- The whole screen mirrors: back button, tab order, sliders, progress, carousels, steps, swipe direction. "Forward" moves from right to left.
- Horizontal animation offsets are usually not directional. Multiply them by −1 in RTL and look at the result.
- Never mirror a container with `scaleX(-1)`; it mirrors the words.
- Images and people are not flipped. The order of a row of images is.

## 2. Type

- **A family drawn for Arabic,** with real weights, covering Latin and digits too. Not a Latin family falling back to a system Arabic.
- **Letter spacing is always 0.** Any tracking breaks the joins between letters, in headings too.
- **Line height is taller than Latin,** body 1.6 to 1.8, or dots and marks are cut: [type-scale.md](type-scale.md) §2.
- **Size depends on the family:** body is 13 in Alexandria, 13 in Cairo, 14 in Tajawal and 14.5 in Noto Sans Arabic to look the same. Take the row from [type-scale.md](type-scale.md) §3, or measure with `scripts/font_scale.py`. Nothing under 11.5 but a badge count.
- **No italics and no fake bold.** Emphasis is weight or colour. There are no capitals, so hierarchy comes from size, weight and colour.
- **No stretching with tatweel (ـ)** and no justified interface text.

| Character | Interface | Headlines, optional |
| --- | --- | --- |
| Exact, technical, calm | IBM Plex Sans Arabic | the same, heavier |
| Neutral, many languages | Noto Sans Arabic | Noto Kufi Arabic |
| Warm, modern | Readex Pro | Reem Kufi, large sizes only |
| Friendly, rounded | Tajawal, Almarai | the same at 700 |
| Broad, sturdy | Cairo | the same at 700 |
| Literary, heritage | Noto Sans Arabic | Amiri, Noto Naskh Arabic |
| Persian | Vazirmatn | |

Cairo and Tajawal are good families and also what everybody uses without choosing. **If they are the project's font, keep them.** On a new project, choose for the character. Three weights are enough: 400 for text, 500 for section titles and buttons, 700 for the few lines that lead. All of these are on Google Fonts under the Open Font License: they may be bundled in an app, with the licence file kept beside them.

## 3. Numbers, dates, money

- **One digit system across the app.** Western digits (0–9) by default in apps, unless the audience or brand expects ٠–٩. Input accepts both and converts.
- **Flutter prints «١٧» in Arabic dates by default,** in the app's own `DateFormat` and in Material's date picker alike, while numbers stay 17. For one system, call `DateFormat.useNativeDigitsByDefaultFor('ar', false)` in `main()` before the first date is drawn; called later, Material keeps what it already made. The key is `'ar'`, also for `ar_SA`.
- Phones, amounts, codes and `+12%` are isolated as left-to-right inside the sentence.
- Dates are written with the month's name. A Hijri date sits beside the Gregorian where people plan by it: government, school, religious occasions, weddings, and most things in Saudi Arabia. Elsewhere leave it out. It is computed, never typed: `Intl.DateTimeFormat('ar-u-ca-islamic-umalqura-nu-latn')` on the web, `islamicUmmAlQura` on Apple, `HijrahDate` on Android; Flutter's `intl` has none, so it needs a small package.
- Relative time has correct grammar: «منذ ساعتين»، «متأخرة 3 أيام»، «11 يوماً». One shared date tool does this.

## 4. Feel

- The eye starts at the top right. The title, the picture's subject and the first step belong there.
- Plain surfaces and generous space suit Arabic script, whose words are busy already.
- Ornament (patterns, calligraphy, arches) only when the product's world asks for it, once, quietly. An Arabic app does not need an arabesque to prove it.
- Photos and social proof respect the audience. In conservative markets, avoid faces of customers: use the work itself or a number.
- Qur'an, hadith and poetry are copied exactly from a verified source, in a reading face, with no gradient, glow or motion.

## 5. Words

- One way of addressing people across the app: feminine, masculine or neutral, decided once.
- Short, direct, no exclamation marks: «بحث»، not «ابحث عن أي شيء...»؛ «حُفظ»، not «تمت عملية الحفظ بنجاح!».
- Empty praise is cut: ثوري، مذهل، بضغطة زر، الأفضل على الإطلاق.
- «مطلوب» beside a label, and a message that says what to do: «أدخل رقم الجوال».
- Server messages already written for people in Arabic are shown as they are.

## Checklist

- [ ] Every changed screen opened in RTL; no left or right in the layout code
- [ ] Arrows, progress, sliders, swipe and transitions run right to left
- [ ] Family has real Arabic weights; spacing 0; line height 1.6 or more for body; no clipped dots
- [ ] One digit system; phones and signed numbers read correctly inside a sentence
- [ ] The longest Arabic sentence and the largest text size fit
- [ ] Copy read aloud once by an Arabic reader, or checked against [copy-ar.md](copy-ar.md)
