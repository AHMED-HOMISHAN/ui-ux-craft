# Angular

Parts: `assets/angular/`, copied by `add_parts.py angular <folder>`. Standalone components with signal inputs, strict
templates, no zone needed. In a project with `NgModule`s they go in `imports` like a module. What every framework shares is
in [frameworks.md](../frameworks.md).

The CSS is global: put `<folder>/ui-craft.css` in `styles` in `angular.json`, not in a component's `styles`, where the
encapsulation would hide it from the projected inputs.

## A form

```ts
protected readonly values = signal({ phone: '', time: '' });
protected readonly rejected = signal<Errors>({});
protected readonly now = computed(() => check(this.values()));   // a pure function: one rule per field
protected readonly shown = computed<Errors>(() => ({             // a fixed field loses its red; no new red while typing
  phone: this.rejected().phone && this.now().phone,
  time: this.rejected().time && this.now().time,
}));
private readonly attend = formAttention();

protected submit(form: HTMLFormElement) {
  if (this.sending()) return;                                    // Enter in a field doesn't care that the button is busy
  this.rejected.set(this.now());
  if (isFine(this.now())) this.send(); else this.attend(form);
}
```

```html
<form #form novalidate (submit)="$event.preventDefault(); submit(form)">
  <ui-field label="Mobile" required [error]="shown().phone" [answered]="!now().phone">
    <input #phone uiControl class="input" inputmode="tel" autocomplete="tel" [value]="values().phone" (input)="change({ phone: phone.value })">
  </ui-field>
  <ui-field group label="When?" required [error]="shown().time" [answered]="!now().time">
    <label uiChoice label="Morning" detail="8 to 12"><input type="radio" name="time" value="am" (change)="change({ time: 'am' })"></label>
  </ui-field>
  <button class="btn wide press" [attr.aria-busy]="sending() || null">Book</button>
</form>
```

- **Reactive forms** work unchanged: `formControlName` beside `uiControl`, the sentence for `[error]` computed from the control's `errors` once `submitted` is true, and `attend(form)` in the invalid branch of `ngSubmit`. Server errors go in with `setErrors`.
- **`uiControl` is what ties the input to its label and its error.** Without it the field looks right and a screen reader hears nothing.
- **A handler that evaluates to `false` cancels the event.** `(cancel)="busy() && …"` quietly broke Esc while these parts were being written. Call a method.
- Remove an attribute with `null`: `[attr.aria-busy]="sending() || null"`.

## Angular Material and CDK

Keep Material where the project uses it, and set it through its theme ([libraries.md](libraries.md)). Without Material, the
CDK is still worth having for what is hard to do by hand: `cdkTrapFocus`, overlays, `cdkVirtualFor`, drag and drop,
`LiveAnnouncer`, and `Directionality` for RTL.

## Motion, loading, routes

- CSS classes and the tokens first. `animate.enter` and `animate.leave` where the version has them; `@angular/animations` only where the project already uses it.
- `@defer` with a `@placeholder` the size of the content and `@loading (after 300ms)`: that is the 300 ms rule, built in.
- `@for (item of items(); track item.id)`, with `@empty` for the empty state.
- `withComponentInputBinding()` reads the address into inputs; `withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })` brings the scroll back; `withViewTransitions()` is an enhancement.
- `NgOptimizedImage` with `priority` on the hero.
- `lang` and `dir` on `<html>`; `LOCALE_ID` for dates and numbers.

## Checklist

- [ ] `ng build` is clean with `strictTemplates`
- [ ] Every input inside `ui-field` carries `uiControl`
- [ ] Esc, the backdrop and Back were tried on every sheet
- [ ] Loading, error and empty were opened, not only written
