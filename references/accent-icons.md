# Accented line icons · أيقونات خطية بلون مميّز

Use this family for thin, rounded outlines with one accent drawn from the active theme. Match the icon treatment within the task's screens. Keep the project's layout, logo, text and navigation unless the user asks to change them.

## Fit the product

1. Search the shared icon component first. Extend the existing component or copy the relevant template below. Preserve the MIT notice when copying the kit.
2. Choose a recognisable outline for the label. Give one meaningful feature the accent, such as the play triangle, the bell clapper or the slice of a budget chart. Keep interiors transparent and strokes round. Leave out shaded fills, gradients, faces and decorative sparkles. Use the product's existing plain utility marks for back, close and similar controls.
3. Match the 40 × 40 grid with about 3 units of breathing room. Use 36 for shortcuts, 28–32 for rows and 24 for tabs and toolbar icons. The templates use `clamp(1.95 × size / 40, 1.45, 2.5)` logical pixels of stroke and add 0.45 for high contrast.

| Role | Flutter field | CSS property | Example light | Example dark |
| --- | --- | --- | --- | --- |
| Contour, inactive tab | `line` | `--accent-icon-line` | `#536478` | `#b4c3d3` |
| Small detail | `accent` | `--accent-icon-detail` | `#2165a8` | `#91caff` |
| Filled tab, high-contrast detail | `selected` | `--accent-icon-selected` | `#174d82` | `#91caff` |
| Surface visible through a filled tab | `surface` | `--accent-icon-surface` | `#FFFFFF` | `#1c1c1e` |
| High-contrast contour | `strong` | `--accent-icon-strong` | `#14202e` | `#f5f5f7` |

Bind these roles to the product's own tokens. Base the palette on the actual background, including a dark header in a light theme. For a raised tab, use the disc colour as `surface` and its contrasting foreground for `line`, `strong` and `selected`.

## Use the kit

Run `python3 scripts/add_parts.py flutter lib/ui/craft` or `python3 scripts/add_parts.py react src/ui/craft` from the skill folder, with a destination inside the project. For other targets, substitute `html`, `vue`, `angular`, `svelte` or `react-native`. The script copies both families and keeps existing files. For an existing installation, merge the five CSS properties from [tokens.css](../assets/web/tokens.css) into the current theme if needed.

**Flutter** · [accent_icon.dart](../assets/flutter/accent_icon.dart) uses Flutter widgets only. Place `AccentIconTheme(colors: palette, child: ...)` above the controls. Supply `AccentIconColors.light`, `AccentIconColors.dark` or your own tokens from the active app theme. Without an override, the widget follows platform brightness. Copy [its tests](../assets/flutter/accent_icon_test.dart) alongside it or update the test import.

```dart
const AccentIcon(AccentGlyph.album, size: 36)
AccentIcon(AccentGlyph.bell, size: 24, muted: !enabled)
AccentIcon.tab(AccentGlyph.home, selected: currentIndex == 0)
```

**Web** · [accent-icons.js](../assets/web/accent-icons.js) exports SVG strings, the 55 names in `accentGlyphs` and the 11 tab names in `accentTabs`. Its [TypeScript definitions](../assets/web/accent-icons.d.ts) travel with it. Insert them inside the labelled controls. Set the CSS properties on their shared surface. Pass the active theme's `dark` flag when the app overrides the system theme. CSS properties, when defined, take precedence over the palette selected by `dark`. Refresh the SVG on state changes.

```js
import { accentIcon } from './accent-icons.js';
const album = accentIcon('album', { size: 36, dark });
const bell = accentIcon('bell', { size: 24, muted: !enabled, dark });
const home = accentIcon('home', { selected: currentIndex === 0, dark });
```

**Frameworks** · Use the component copied into the same folder as the renderer.

| Target | Example |
| --- | --- |
| [React](../assets/react/accent-icon.tsx) and [React Native](../assets/react-native/accent-icon.tsx) | `import { AccentIcon } from './craft/accent-icon'` then `<AccentIcon name="album" size={36} />` |
| [Vue](../assets/vue/AccentIcon.vue) | `import AccentIcon from './craft/AccentIcon.vue'` then `<AccentIcon name="album" :size="36" />` |
| [Svelte](../assets/svelte/AccentIcon.svelte) | `import AccentIcon from './craft/AccentIcon.svelte'` then `<AccentIcon name="album" size={36} />` |
| [Angular](../assets/angular/accent-icon.ts) | Add `AccentIcon` to the component imports and use `<ui-accent-icon name="album" size="36" />` |

React Native uses `react-native-svg` and the system colour scheme. Add the same role names to `colors.icons` in `theme.ts` to customise the palette. Pass a different `dark` value to draw on a contrasting surface with the alternate preset.

**States** · Omit `selected` on a regular shortcut so it keeps its accent. A tab takes an explicit boolean. Inactive tabs use neutral outlines and the selected tab gains a solid shape. Set the matching selected state on the parent. For disabled actions set `muted` and disable the actual button. Both templates leave the accessible name and hit target to the parent.

## Choose or extend a glyph

| Use | Names in both templates |
| --- | --- |
| Destinations with a filled tab variant | `home`, `discover`, `booking`, `favorite`, `profile`, `orders`, `calendar`, `library`, `settings`, `tasks`, `dashboard` |
| Everyday actions | `album`, `video`, `palette`, `office`, `gift`, `price`, `add`, `budget` |
| Services | `bookmark`, `leaf`, `bulb`, `coffee`, `camera`, `printer`, `tools`, `categories`, `folder` |
| Notifications and invitations | `bell`, `muted`, `reminder`, `confirmed`, `cancelled`, `chat`, `messages`, `invitation`, `addMember`, `removeMember` |
| Contact and audio | `phone`, `location`, `support`, `sound`, `silent`, `audio` |
| Account and status | `wallet`, `map`, `shield`, `lock`, `document`, `bank`, `clock`, `team`, `online`, `offline`, `warning` |

Use `muted` as a glyph name for a crossed-out bell. The `muted` display option removes colour from any glyph. Keep opposite actions legible by shape.

For a new object, add a named case with `line`, `box`, `ring`, `dot` or `body`. For matching paths, use one absolute command per segment from `M L Q C Z`. For a new tab, draw the filled silhouette and its cut-outs before enabling `isTab` in Flutter or adding the name to `accentTabs` on web. Keep both templates aligned when updating the skill.

Run [the icon checks](icons.md) §§7–8. Measure both strokes against the actual surface with [contrast.py](../scripts/contrast.py), aiming for at least 3:1 each. Check open centres over animations, the selected silhouette with colour removed, real taps, disabled behaviour and one accessible name per control in both themes.
