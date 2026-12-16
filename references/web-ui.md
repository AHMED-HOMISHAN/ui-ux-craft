# Web UI: pages, dashboards, web apps

Read before designing or changing anything that runs in a browser. The foundations are the same as on a
phone ([ui-craft.md](ui-craft.md)), and how to write it in React, Vue, Svelte, Angular or Tailwind is in
[frameworks.md](frameworks.md); this is what the browser, the pointer, the keyboard and the wide
screen change. RTL sites add [arabic-ui.md](arabic-ui.md).

## 1. What is this page for?

| The visitor wants to | Examples | So |
| --- | --- | --- |
| **Decide** | Landing, pricing, campaign | Design carries the message. One idea, real proof, one action |
| **Do a job** | Dashboard, editor, admin, checkout | Speed and consistency beat expression. Dense but calm; brand in the details |
| **Read** | Docs, article, help | Measure, rhythm and navigation first |
| **Experience** | Portfolio, showcase | The work leads, the interface steps back |

The surface decides, not the product: a developer tool's landing page is still "decide", and a fashion brand's help centre is still "read".

## 2. Direction in five lines

For a new page or a redesign, write these before any CSS, from what the page says it does, not from a trend:

- **Product:** what it does and for whom, one plain sentence.
- **Character:** two or three concrete words. Not "modern", "clean", "sleek" or "premium"; they fit every template.
- **World:** the place or material it belongs to. It sets the accent, the pictures and the one coloured surface. App pages start neutral ([surfaces.md](surfaces.md)), and [identity.md](identity.md) §8 says when one may have a colour; a landing page may be bolder.
- **Moments:** the one or two places that get rich colour and detail. The rest stays quiet.
- **Signature:** one small detail only this product would have.

Turn the lines into parts (surface, motif, accent, pictures) with [identity.md](identity.md). An app-like page also uses [screen-recipes.md](screen-recipes.md).

A redesign waits for the user's yes on these lines. A small fix states the direction in one line and goes on. If the product already has a brand, the direction is that brand.

If the `ui-ux-pro-max` skill is installed, its `--design-system` search gives a starting palette, font pairing and pattern for the product type. Treat the result as suggestions to map onto the project's tokens, and drop what breaks this file.

## 3. Layout

- **Mobile first,** then widen. Check 360, 768, 1024 and 1440, and one width in between. No horizontal page scroll.
- Grid and flex with `minmax()`, `clamp()` and container queries rather than a pile of breakpoints.
- Text measure 45 to 75 characters. Apps fill the window (sidebar 240–280, fluid content, cap near 1440–1600); they are not a narrow centred column.
- `min-height: 100dvh`, not `100vh`, on phones. `scroll-padding` equal to the sticky header.
- Not everything is a card. Same-size cards of icon, title and line as the whole page structure is the template look. Never nest cards.
- A z-index scale in tokens, not `9999`.

### Landing pages
- The headline says what the product does for whom, so it would be wrong on another product's page.
- One primary action, at most one secondary. Show the product or its world, not an abstract blob.
- Customer numbers, logos and quotes appear only when the user supplied them. Otherwise leave them out and say so.

### Dashboards
- One question answered at the top. One main chart clearly the largest; the rest are numbers, lists or a table.
- A figure carries its comparison: "12% more than last month".
- Trend is a line, comparison is bars, share is one stacked bar. One accent per chart; never colour alone.
- Tables: [components-more.md](components-more.md) §1.

## 4. Pointer and keyboard

- **Hover is a bonus.** Nothing lives only on hover. Wrap hover styles in `@media (hover: hover)`.
- **Press** answers on pointer-down, with `:active`.
- **`:focus-visible` is designed,** at least 2 px, 3:1 against what is around it, never removed, never hidden under a sticky bar.
- Everything works with Tab, Shift+Tab, Enter, Space, Esc and arrows ([accessibility.md](accessibility.md) §4).
- Links navigate (`<a href>`), buttons act (`<button>`). Ctrl/Cmd-click, middle-click and Back work as the browser promises.
- Targets: 44×44 on touch layouts, 24×24 at the very least ([accessibility.md](accessibility.md) §3).

## 5. Use the platform

`<dialog>`, `popover`, `<details>`, `<select>`, `<input type="date">`, `inputmode`, `autocomplete`, `accent-color`, `color-scheme`. A native control brings focus, keyboard and screen-reader behaviour that a `div` has to rebuild. Replace one only when the design truly needs it, and then rebuild all of it.

Style what browsers leave at default: text selection, the caret, focus rings, underline offset, scrollbars, tabular numbers. It is cheap and it shows.

## 6. URL and memory

- Filters, search, tab, page and selected item live in the URL, so reload, Back and sharing work.
- Back restores the scroll position.
- A form with unsaved changes warns before leaving. Drafts survive a reload.
- Each page has its own title and share image.

## 7. Speed is part of the design

| Measure | Goal |
| --- | --- |
| Largest content (LCP) | 2.5 s or less |
| Response to input (INP) | 200 ms or less |
| Layout shift (CLS) | 0.1 or less |

- Width and height (or `aspect-ratio`) on every image; AVIF or WebP; `srcset`; lazy below the fold and never for the hero.
- Fonts: `font-display: swap`, only the used weights and scripts, a fallback with adjusted metrics.
- Long lists are virtualised. Third-party scripts wait.

## 8. Dark mode and user settings

`color-scheme: light dark`, tokens under `prefers-color-scheme`, and a manual switch that wins and is remembered without a flash on load. Honour `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast` and `forced-colors`.

## Checklist

- [ ] The page's purpose is named, and the first screen serves it
- [ ] Opened at 360, 768, 1024 and 1440; no horizontal scroll; text at 200% still works
- [ ] Whole task done with the keyboard alone; focus always visible
- [ ] State is in the URL; Back, reload and a new tab behave
- [ ] LCP, INP and CLS measured on a throttled connection, not guessed
- [ ] No invented numbers, prices, customers or quotes
