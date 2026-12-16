# Tailwind CSS

Goes with the file of the framework in use. Written for Tailwind 4; version 3 is at the end.

## Set up

`add_parts.py <framework> <folder> --tailwind`, then one line in the main stylesheet:

```css
@import './components/craft/tailwind.css';   /* Tailwind, the tokens and the parts. Remove the old @import 'tailwindcss' */
```

It gives the tokens as utilities, and puts the parts in the `components` layer, so a utility on the same element wins:
`<button className="btn press mt-4">`.

| Role | Utilities |
| --- | --- |
| Ground | `bg-page` `bg-surface` `bg-inset` `bg-raised` |
| Text | `text-ink` `text-ink-2` `text-danger` |
| Action | `bg-primary text-on-primary`, `bg-tint text-tint-ink` |
| Sizes | `text-caption` `text-small` `text-body` `text-title` `text-headline` `text-display` |
| Corners | `rounded-control` `rounded-card` `rounded-sheet` |

**In a new project the default palette and text sizes are switched off,** so `bg-indigo-500` and `text-lg` don't exist and
nobody reaches for them by habit. In a project that uses them, delete the two `: initial` lines in `tailwind.css` first,
and map its own names onto the roles instead of renaming its classes.

## Rules

- **Colours switch by themselves.** A token holds both modes, so `bg-surface`, never `bg-white dark:bg-zinc-900`. `dark:` is for what isn't a colour. A screen full of `dark:` pairs is a palette that was never named.
- **No arbitrary values in a screen:** `text-[13px]`, `bg-[#1a1a1a]`, `mt-[7px]` are raw numbers with brackets. If a value is missing, it joins the tokens.
- **Start and end:** `ms-4 pe-2 start-0 text-start rounded-s-card border-e`, never `ml pr left text-left`. An arrow turns with `rtl:-scale-x-100`. `space-x-*` and `divide-x-*` are better as `gap-*`.
- **Arabic:** no `tracking-*`, no `uppercase`. `leading-none` and `leading-tight` cut dots and marks.
- **Press:** the `.press` class. `hover:` applies only where the pointer can hover, so it needs no extra care in version 4.
- **Focus:** `focus-visible:outline-*`. Never `outline-none` alone.
- **Motion:** every moving utility has its `motion-reduce:` or sits under `motion-safe:`. `transition-all` animates things you did not mean: name them, `transition-[transform,opacity]`.
- **A repeated group of classes is a component,** in the framework, not an `@apply` class. Conditional classes are whole words in the source (`isOpen ? 'bg-tint' : 'bg-surface'`): a name built from pieces (`bg-${colour}`) is never generated.
- **Text at 200%:** Tailwind's spacing is in `rem`, so padding and gaps double together with the letters while the parts' own stay in px, and a row that fitted runs off the side. Let rows wrap (`flex-wrap`, `min-w-0`), and open the page at 360 px with the **browser's** text size at 200%: a `font-size` set on the root enlarges `rem` but not the `rem` inside media queries, so the action bar looks as if it never gives way.
- **A font on `button` in the base layer loses** to the parts' `.btn`, which takes the font of what surrounds it. Set the family on `:root` or `body`.
- If two class lists meet in one component, the project's `cn()` or `tailwind-merge` decides. Teach it the new text sizes, or it takes `text-small` for a colour and drops one of the two.

## What gives it away

The look people call "AI-made" is mostly Tailwind's defaults left alone. Replace these on sight
([design-review.md](../design-review.md)):

| Default habit | Instead |
| --- | --- |
| `from-indigo-500 to-purple-600`, gradient text | One brand colour, one identity surface |
| `rounded-2xl border shadow-lg` on everything | Fill separates; one shadow, on what floats |
| `grid md:grid-cols-3 gap-6` of icon, title, line | The structure the content has |
| `text-gray-500` on `bg-gray-50` | `text-ink-2`, with its contrast computed |
| `font-semibold` and `font-bold` on every line | 400 by default; see [surfaces.md](../surfaces.md) §3 |
| `animate-pulse`, `animate-bounce` for decoration | Nothing |
| `hover:scale-105` on cards | A surface step |
| `max-w-7xl mx-auto py-24` for every section | Rhythm: sections of different weight and height |

## Version 3

There is no `@theme`, and `tailwind.css` from this skill doesn't work. With `postcss-import`, import `tailwindcss/base`,
`tailwindcss/components`, `ui-craft.css` and `tailwindcss/utilities`, in that order, and map the roles in `tailwind.config.js`:
`theme: { colors: { transparent: 'transparent', current: 'currentColor', page: 'var(--bg)', surface: 'var(--surface)', … } }`,
`fontSize` the same way, and `darkMode: ['selector', '[data-theme="dark"]']`. Opacity modifiers (`bg-primary/50`) don't
work on these variables there; use `color-mix()` in a token. Don't upgrade a project to version 4 in passing.

## Checklist

- [ ] `grep -rnE '(bg|text|border)-\[|#[0-9a-fA-F]{6}|dark:(bg|text)-|[^-](ml|mr|pl|pr|left|right)-[0-9]|transition-all' src` has no new hits
- [ ] Light, dark and the system setting opened; the switch has no flash on load
- [ ] The production CSS was looked at on the screen: a class built from pieces works in nobody's build
