# Svelte and SvelteKit

Parts: `assets/svelte/`, copied by `add_parts.py svelte <folder>`. They are written for Svelte 5 (runes and snippets). In a
Svelte 4 project keep its style, `export let` and slots, and translate. What every framework shares is in
[frameworks.md](../frameworks.md).

## A form

```svelte
<script lang="ts">
  const values = $state({ phone: '', time: '' });
  let rejected = $state<Errors>({});
  let form: HTMLFormElement;
  const now = $derived(check(values));                           // a pure function: one rule per field
  const shown = $derived<Errors>({ phone: rejected.phone && now.phone, time: rejected.time && now.time });

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (sending) return;                                         // Enter in a field doesn't care that the button is busy
    rejected = now;
    if (isFine(now)) return send(values);
    await tick();                                                // the messages are on the page now
    goToFirstError(form);
  }
</script>

<form bind:this={form} novalidate onsubmit={submit}>
  <Field label="Mobile" required error={shown.phone} answered={!now.phone}>
    {#snippet children(control)}<input {...control} class="input" inputmode="tel" autocomplete="tel" bind:value={values.phone}>{/snippet}
  </Field>
  <Field group label="When?" required error={shown.time} answered={!now.time}>
    <ChoiceTile bind:group={values.time} name="time" value="am" label="Morning" detail="8 to 12" />
  </Field>
  <button class="btn wide press" aria-busy={sending || undefined}>Book</button>
</form>
```

- What can be derived is `$derived`. An `$effect` that sets state is usually a derived value written the long way.
- Component styles are scoped, so the parts' classes come from the global stylesheet, imported once in the root layout.

## Motion

- `transition:`, `in:` and `out:` with the tokens' times; `fly` and `slide` take a `duration` and an `easing`. `animate:flip` for a list that reorders.
- **Svelte's transitions don't follow the reduced-motion setting by themselves.** `prefersReducedMotion.current` from `svelte/motion`: pass `duration: 0`, or a plain `fade`.
- `Spring` from `svelte/motion` for what the finger moves.
- A Lottie moment: start it in `onMount` with `playMoment(element, url)`, and return `() => stopMoment(element)`.

## SvelteKit

- **Form actions with `use:enhance`:** return `fail(422, { errors, values })`, so the page works before its script loads and nothing typed is lost. In the `enhance` callback: `await update({ reset: false })`, `await tick()`, `goToFirstError(form)`.
- `+error.svelte` is a designed screen. `navigating` from `$app/state` drives a thin progress line, after 300 ms.
- Slow parts of `load` come back as promises and show a skeleton in `{#await}`; the fast parts don't wait for them.
- `lang` and `dir` are filled in by `transformPageChunk` in `hooks.server.ts`.
- SvelteKit moves focus and announces the new page after navigation: give every page a `<title>`. `data-sveltekit-preload-data="hover"` makes links feel immediate.
- Filters and tabs: `goto(url, { keepFocus: true, noScroll: true, replaceState: true })`.

## Checklist

- [ ] `svelte-check` is clean, its accessibility warnings included; one that is ignored has its reason beside it
- [ ] The form was sent with JavaScript off
- [ ] Lists have a key: `{#each items as item (item.id)}`
- [ ] Loading, error and empty were opened, not only written
