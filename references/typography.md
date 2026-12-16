# Choosing and changing fonts

Read before picking a family, changing one, or when a screen "looks off" and the spacing is fine.
Sizes: [type-scale.md](type-scale.md). Arabic families: [arabic-ui.md](arabic-ui.md) §2.

## 1. May the font change?

| Situation | Decision |
| --- | --- |
| The brand or the project already has a font | **Keep it.** Improve sizes, weights and line height |
| A redesign the user asked for | Propose one family with its reason, and wait for a yes |
| A new project with no brand | Choose for the character below, and say why in one line |
| A bug fix or a new screen in an existing app | No font change, and no extra family |

## 2. Choosing

1. Say the product's character in two concrete words ("exact, calm", "warm, playful").
2. List the scripts it must cover. A family that lacks one is out.
3. Compare two or three candidates with **real sentences from the product**, in the real sizes, light and dark. Not "Lorem ipsum", not the font's own specimen.
4. Compare them **at their own sizes,** not at the same number: `python3 scripts/font_scale.py a.ttf b.ttf --compare`. Otherwise the largest-looking one always wins.
5. Test the hard cases: 11.5 to 13 px captions, long names, prices, 0/O and 1/l/I, Arabic dots and marks, mixed lines.
6. Check the licence covers app embedding or web use, and the file size.

| Character | Latin families to consider | Partner, optional |
| --- | --- | --- |
| Platform-native | The system font | None needed |
| Exact, technical | IBM Plex Sans, Geist, Inter | Its mono, for code and data |
| Warm, human | DM Sans, Figtree, Instrument Sans | A serif for large headlines only |
| Editorial | Source Sans, Instrument Sans | Newsreader, Fraunces, Source Serif |
| Playful | Bricolage Grotesque, Nunito | None |

- **The system font is a respectable answer** on mobile: it is sharp at every size, free, and follows the user's settings.
- One family for the interface; a second only if it has a job the first cannot do.
- Monospace is for code, data and measurement, not for looking technical.

## 3. Setting it

- **The sizes belong to the family.** A new family brings its own row ([type-scale.md](type-scale.md) §3).
- **Roles and their sizes,** and the size in each widget: [type-scale.md](type-scale.md). Screens name the role, never the number.
- **Three weights, one job each:** 400 for reading, 500 for what heads a group, 700 for what leads the screen ([surfaces.md](surfaces.md) §3).
- **Tracking depends on size:** 0 for body, slightly tighter from about 40 px (to −0.02em), slightly open for tiny text. Arabic 0 always.
- **Tabular figures** for prices, timers, tables and anything that counts.
- **Light text on dark** needs a little more line height, and sometimes one step more weight.
- Sentence case. No letter-spaced capitals above headings.

## 4. Loading

**Where the file comes from:** the project's own files first. On the web, the family's `@fontsource-variable/…` or `@fontsource/…` package, or `next/font` in Next.js, so it is served from the product's own address; an app bundles the files from the family's own release. With no network and no file, use the system font and say so; don't name a font that never loads.

Only the used weights and scripts. Web: `font-display: swap`, WOFF2, subset, a fallback with matched metrics. Apps: bundled files with their licence, and a test that the files really load: a missing weight is silently faked.

## Checklist

- [ ] The existing font was kept, or the change was approved
- [ ] Every shipped script and digit has real glyphs at every used weight
- [ ] Roles distinguishable with the text blurred
- [ ] 200% text size: nothing clipped, nothing overlapping
- [ ] Numbers line up and do not wobble when they change
