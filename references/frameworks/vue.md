# Vue and Nuxt

Parts: `assets/vue/`, copied by `add_parts.py vue <folder>`. They need Vue 3.5 (`useId`, `useTemplateRef`, destructured
props with defaults). What every framework shares is in [frameworks.md](../frameworks.md).

## A form

```vue
<script setup lang="ts">
const values = reactive({ phone: '', time: '' });
const shown = ref<Errors>({});
const now = computed(() => check(values));                       // a pure function: one rule per field
const attend = useFormAttention(useTemplateRef<HTMLFormElement>('form'));

watch(now, (found) => {                                          // a fixed field loses its red; no new red while typing
  shown.value = { phone: shown.value.phone && found.phone, time: shown.value.time && found.time };
});
function submit() {
  if (sending.value) return;                                     // Enter in a field doesn't care that the button is busy
  shown.value = now.value;
  if (isFine(now.value)) send(values); else attend();
}
</script>

<template>
  <form ref="form" novalidate @submit.prevent="submit">
    <UiField v-slot="control" label="Mobile" required :error="shown.phone" :answered="!now.phone">
      <input v-bind="control" v-model="values.phone" class="input" inputmode="tel" autocomplete="tel">
    </UiField>
    <UiField group label="When?" required :error="shown.time" :answered="!now.time">
      <ChoiceTile v-model="values.time" name="time" value="am" label="Morning" detail="8 to 12" />
    </UiField>
    <button class="btn wide press" :aria-busy="sending || undefined">Book</button>
  </form>
</template>
```

- **VeeValidate, FormKit, Vuelidate:** keep the one in the project. Feed its error to `:error`, turn its own focus-on-error off, and call `attend()` from its invalid-submit handler.
- `v-model` on a text box waits for the end of composition in some keyboards. For search while typing in such languages, use `:value` with `@input`.
- `:aria-busy="false"` prints `aria-busy="false"`; `undefined` removes it.

## Motion

- `<Transition>` and `<TransitionGroup>` take the tokens: `transition: opacity var(--normal) var(--ease-out), transform …`. Leaving is shorter than entering. **`mode="out-in"` makes people wait** for the old thing to leave: use it only where two things can't overlap, and keep it under 130 ms.
- `<TransitionGroup>` moves with `.list-move`; the leaving row needs `position: absolute`.
- No `appear` on content that came from the cache.
- A Lottie moment: `playMoment(element, url)` in `onMounted`, `stopMoment(element)` in `onBeforeUnmount`. Its element holds the still drawing and nothing that changes.

## Nuxt

- `useAsyncData` and `useFetch` render on the server. Show `status === 'pending'` only when there is no data yet, so a refresh keeps the page.
- `error.vue` is a designed screen. `<NuxtLoadingIndicator>` with the brand's colour and its `throttle` near 300.
- `useHead({ htmlAttrs: { lang, dir } })` from the locale; with `@nuxtjs/i18n`, its `useLocaleHead`.
- The theme script runs in the head. A value known only to the browser goes in `<ClientOnly>` with a fallback of the **same size**.

## Checklist

- [ ] No hydration mismatch in the console
- [ ] `key` on lists is the item's id
- [ ] Watchers, listeners and animations stop when the component leaves
- [ ] Loading, error and empty were opened, not only written
