# Frameworks: the same craft in any of them

Read once, at the start of work in a project whose framework you haven't handled with this skill yet. Every other file
says **what** the screen must do. This one says **where that lives** in the framework in front of you, and which short
file to open next.

## 1. Find out what is here

Read the project, don't ask: the manifest, then the main stylesheet or theme, then one existing screen.

| In the project | It is | Open |
| --- | --- | --- |
| `react`, `next`, `@remix-run/*`, `react-router`, `gatsby`, `astro` with React, `preact` | React | [react.md](frameworks/react.md) |
| `vue`, `nuxt` | Vue | [vue.md](frameworks/vue.md) |
| `svelte`, `@sveltejs/kit` | Svelte | [svelte.md](frameworks/svelte.md) |
| `@angular/core` | Angular | [angular.md](frameworks/angular.md) |
| `react-native`, `expo` | React Native | [react-native.md](frameworks/react-native.md) |
| `pubspec.yaml` with `flutter` | Flutter | `assets/flutter/`, [motion-flutter.md](motion-flutter.md) |
| `*.xcodeproj`, `Package.swift`; Gradle with `compose` | SwiftUI, Compose | [native.md](frameworks/native.md) |
| Anything else that ends as HTML: Solid, Qwik, Lit, Astro, htmx, Alpine, Blade, Django, Rails, Blazor, a plain page | HTML | §4 |

Then, **as well as** the framework:

| In the project | Open |
| --- | --- |
| `tailwindcss` | [tailwind.md](frameworks/tailwind.md) |
| shadcn (`components.json`), Radix, MUI, Chakra, Mantine, Ant Design, Bootstrap, DaisyUI, Vuetify, PrimeVue, Angular Material | [libraries.md](frameworks/libraries.md) |

**What the project already uses decides.** Its language (TypeScript or JavaScript), its styling method, its form library,
its icon set, its folder names, its version of the framework. Don't add Tailwind to a project with CSS modules, or a
component library to one without. A new dependency needs a reason the user hears. An older version (React 18, Vue 2,
Angular before signals, Tailwind 3) keeps its own idioms: translate the part, don't upgrade the project.

## 2. Get the parts

```bash
python3 <this skill>/scripts/add_parts.py react src/components/craft            # or html vue svelte angular react-native flutter swiftui
python3 <this skill>/scripts/add_parts.py react src/components/craft --tailwind # with Tailwind 4
```

It copies into one folder where the imports already work, and never replaces a file. Then:

1. Import `ui-craft.css` once, at the root (`tailwind.css` instead, with Tailwind).
2. Put the brand's colours and the font's text sizes in `tokens.css`. Check the pairs with `contrast.py`.
3. Use the parts. In a project that has its own button or field, **don't add a second one:** give the existing component the behaviour the part has, and leave its look.

On the web all frameworks share the same CSS classes and the same two scripts, so a fix in one place reaches all of them,
and a page that mixes two frameworks still looks like one product.

## 3. One rule, in each framework

| The rule | React | Vue | Svelte 5 | Angular | React Native |
| --- | --- | --- | --- | --- | --- |
| Values have names | `tokens.css` | `tokens.css` | `tokens.css` | `tokens.css` | `theme.ts`, `useColors()` |
| Label, error and control are tied | `<Field>{(control) => <input {...control}/>}` | `<UiField v-slot="control">` | `<Field>` with `{#snippet children(control)}` | `<ui-field>` with `uiControl` | `<Field>{(control) => <FieldInput {...control}/>}` |
| A refused submit goes to the first error | `useFormAttention(attempt)` | `useFormAttention(form)` | `await tick(); goToFirstError(form)` | `formAttention()` | `form.current.goToFirstError()` |
| An id that survives server rendering | `useId()` | `useId()` | `$props.id()` | a counter in the component | not needed |
| Wait for the drawn result | `useEffect` | `nextTick()` | `tick()` | `afterNextRender()` | `useEffect` |
| Clean up timers, listeners, animations | return from `useEffect` | `onUnmounted` | return from `$effect` | `DestroyRef` | return from `useEffect` |
| State in the address | the router's search params | `useRoute().query` | `page.url.searchParams` | `queryParamMap` | the route's params |
| A question | `<MessageSheet open onClose>` | `v-model:open` | `bind:open` | `[(open)]` | `<MessageSheet open onClose>` |
| Reduced motion | CSS media query; `matchMedia` in code | the same | the same; `prefersReducedMotion` from `svelte/motion` | the same | `useReducedMotion()` |

**The messages belong to the framework.** In plain HTML, `showErrors(form, errors)` writes them. In a framework it must not:
the framework would overwrite them at the next render. There the component draws the error, and `goToFirstError` only
scrolls, focuses and signals.

## 4. A framework that isn't listed

If it renders HTML, it is already supported: `add_parts.py html`, the classes on real elements, and the two scripts.

- **Solid, Qwik, Lit, Preact, Alpine:** the components in `assets/react/` are the closest pattern to translate. Draw the error from state, then call `goToFirstError` after the update (`queueMicrotask`, `updateComplete`, `$nextTick`). In a shadow root, the stylesheet has to be adopted inside it, and `form.querySelector` can't see across its edge.
- **Server templates** (Blade, Django, Rails, Razor, PHP, htmx): the server renders `.is-invalid` and the message, so it works without JavaScript. On load, or after the swap, call `goToFirstError(form)` if the form came back with errors.
- **Astro and other mixed pages:** the CSS goes in the layout, the parts in the island. A static page ships no script for a press or a choice: they are CSS.
- **Desktop shells** (Electron, Tauri): the web parts, with desktop habits: pointer first, keyboard shortcuts, the system's own menus and file dialogs.

If it doesn't render HTML, write the parts once, in this order: tokens for light and dark, press, choice, field with its
attention, message sheet. Take the numbers from `assets/web/parts.css` and the behaviour from
[validation.md](validation.md) §4 and [components.md](components.md) §4. Say in the report that they are new and what was
tested.

## 5. Traps every web framework shares

- **Server rendering.** Nothing on the first render may depend on the window, the clock, the time zone, random numbers or storage: the server's answer differs and the page jumps or warns. Format dates with an explicit time zone and locale. The theme is set by a tiny inline script in `<head>`, before the first paint.
- **A spinner that flashes.** Frameworks show a loading state at once; hold it for 300 ms ([motion.md](motion.md) §2). `.btn[aria-busy]` does that by itself. Keep the old content on screen while new data comes.
- **Focus lost after navigation.** A client-side page change leaves focus where the old link was. Move it to the new page's `h1` (`tabindex="-1"`) or check that the router does, and update the title.
- **Lists keyed by index** move text, focus and animations to the wrong row when one is removed. Use the item's id.
- **`div` with a click.** Use `<button>` and `<a href>`; keep the router's own link component for navigation.
- **Hover that sticks on touch.** `@media (hover: hover)`.
- **Icons and lottie in the first bundle.** Import one icon at a time; load the player at its moment.
- **Direction.** `dir` and `lang` on `<html>`, rendered by the server, and logical properties (`margin-inline-start`, `inset-inline-end`, `text-align: start`) everywhere.

## 6. Test it the way it is used

The same Playwright test serves every web framework, because it asks for roles and names:

```ts
await page.getByRole('button', { name: 'Book' }).click();              // submitted empty
await expect(page.getByText('Enter your name')).toBeVisible();          // the sentence, word for word
await expect(page.getByLabel('Your name')).toBeFocused();               // taken to the first error
await page.getByLabel('Your name').fill('Sara');
await expect(page.getByText('Enter your name')).toBeHidden();           // gone as soon as it is fixed
await page.keyboard.press('Enter'); await page.keyboard.press('Enter');  // twice while it is busy: count the requests, one
await page.getByRole('radio', { name: /Morning/ }).check();             // a tile is a radio: its words lie over the input
```

Run it against the **production build**, with `colorScheme` light and dark, `locale`, `reducedMotion`, and 360 px. Add
`@axe-core/playwright` if the project accepts it. Then look at the screenshots: in this skill's own tests a focus ring
covered the red line of a rejected field while every assertion passed.

## Checklist

- [ ] The project's framework, version, styling and component library were read, and the right files opened
- [ ] No second button, field or sheet next to one the project already has
- [ ] Tokens in one place; no raw colour or size in a component
- [ ] Errors drawn by the framework; the first one reached after the update
- [ ] The submit handler returns while a request is running
- [ ] The first render is the same on the server and in the browser; the console is empty
- [ ] Checked on the production build
