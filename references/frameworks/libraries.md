# Projects with a component library

A library gives behaviour that is hard to get right: focus, keyboard, positioning, screen readers. **Keep that, and change
the look.** Its defaults are what makes ten products look like one.

## How

1. **Keep the library the project has.** Never add a second one, and never swap it in passing.
2. **Theme, then variants, then overrides.** Put the tokens in the library's own theme. Change the shared component once. A screen that overrides a library class is the last resort.
3. **Take its control, with the parts' classes,** when the library has no look of its own (Radix, Headless UI, Reka UI, Bits UI, Ark, React Aria, CDK): `.choice`, `.ask`, `.input` and `.btn` go on its elements. `.choice` already reads `aria-checked`, `data-state="checked"` and `data-disabled`.
4. **Check what the library promises.** Contrast, target sizes and RTL are often off in its defaults.

`goToFirstError` works with any of them, as long as the wrapper has `.field` and `.is-invalid`: it finds the input, or the
button that a custom select is made of. Turn off the form library's own focus on error, so the two don't fight.

## What to change first, in each

| Library | Set the tokens in | Defaults that fail this skill |
| --- | --- | --- |
| **shadcn/ui** and its ports | Its CSS variables: `--background` ← page, `--card` ← surface, `--muted` ← inset, `--primary`, `--destructive` ← danger, `--ring` | Outline on every card, input and button; `Dialog` and `AlertDialog` in the middle; `text-sm font-medium` everywhere; small targets (36); Lucide icons in everything. The files are the project's own: edit them |
| **Radix, Base UI, Headless UI, React Aria** | Your classes | Nothing to undo. The dialog primitive placed at the bottom with the look of `.ask` |
| **MUI** | `createTheme`: `palette`, `typography`, `shape`, `components.*.defaultProps` and `styleOverrides`; `cssVariables` with `colorSchemes` for dark | Capital letters on buttons (`textTransform: 'none'`); letter spacing in every variant (0 for Arabic); outlined fields with a label that floats into the border (a visible label above, `filled` without its underline); ripple **and** scale together (choose one); blue 1976d2 |
| **Chakra, Mantine** | The theme's tokens and semantic tokens | Centred modal (bottom drawer); a colour per component variant; `size="sm"` targets |
| **Ant Design** | `ConfigProvider theme={{ token, components }}`, `direction="rtl"`, `locale` | Dense 32 px controls; borders everywhere; `Modal.confirm` in the middle; messages at the top |
| **Bootstrap** | Sass variables, or `--bs-*` | The grid of equal cards; `.alert` boxes; `.btn-outline-*`. For RTL load `bootstrap.rtl.css` |
| **DaisyUI, Flowbite** | The DaisyUI theme block | Class names that fix a look (`card`, `badge`, `hero`): change the theme, or use the parts |
| **Vuetify, PrimeVue, Quasar, Element Plus, Nuxt UI** | The plugin's theme (`createVuetify`, PrimeVue presets, `app.config.ts`) | Elevation on every card; capital letters in Vuetify's Material 2 look; centred dialogs; RTL is a setting of its own: turn it on |
| **Angular Material** | `mat.theme()` and the `--mat-sys-*` variables | Outlined form field with a floating label; `MatDialog` in the middle (`MatBottomSheet`); snack bar over the tab bar |
| **React Native Paper, Tamagui, NativeWind, gluestack** | The provider's theme | Material look on iOS; a ripple on iOS |

## Details that are easy to miss

- **RTL in CSS-in-JS.** `dir="rtl"` alone doesn't turn styles written with `left` and `right`. MUI and other Emotion themes need the RTL plugin in the style cache **and** `direction: 'rtl'` in the theme; menus and dialogs are drawn outside the page's root, so `dir` belongs on `<html>`, not on a wrapper.
- **A select drawn by the library** still needs a visible label, `aria-invalid`, its error attached, and a bottom sheet on a phone when the list is long.
- **Toasts:** one provider, at the bottom above the tab bar, one at a time, announced.
- **Bundle:** import one component, not the package. Check what a date picker adds.
- **Updates:** a style that targets a library's inner class breaks silently. Prefer its documented slots.

## Checklist

- [ ] Nothing on the screen could be recognised as the library's demo
- [ ] Every library control in use was opened in dark, in RTL and with the keyboard
- [ ] No centred dialog and no outlined field left by default
- [ ] No second library, and no style aimed at a private class name
