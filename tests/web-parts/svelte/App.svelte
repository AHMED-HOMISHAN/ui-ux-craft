<script lang="ts">
  import { tick } from 'svelte';
  import { check, isFine, t, type Errors } from '../demo.js';
  import ChoiceTile from './craft/ChoiceTile.svelte';
  import AccentIcon from './craft/AccentIcon.svelte';
  import DrawnIcon from './craft/DrawnIcon.svelte';
  import Field from './craft/Field.svelte';
  import { goToFirstError } from './craft/field-attention.js';
  import MessageSheet from './craft/MessageSheet.svelte';

  const values = $state({ name: '', time: '', terms: false });
  let rejected = $state<Errors>({});
  let asking = $state(false);
  let status = $state('');
  let form: HTMLFormElement;

  const now = $derived(check(values));
  // An error stays until its field is fixed, and a fixed field stays quiet until the next submit.
  const shown = $derived<Errors>({ name: rejected.name && now.name, time: rejected.time && now.time, terms: rejected.terms && now.terms });

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    rejected = now;
    if (isFine(now)) { status = t.sent; return; }
    await tick();
    goToFirstError(form);
  }
</script>

<main>
  <h1>{t.title}</h1>
  <form bind:this={form} novalidate onsubmit={submit}>
    <div class="space"></div>
    <Field label={t.name} required help={t.nameHelp} error={shown.name} answered={!now.name}>
      {#snippet children(control)}<input {...control} class="input" bind:value={values.name}>{/snippet}
    </Field>
    <Field group label={t.time} required requiredWord={t.required} error={shown.time} answered={!now.time}>
      <ChoiceTile bind:group={values.time} name="time" value="am" label={t.am} detail={t.amDetail}>{#snippet icon()}<DrawnIcon name="sun" />{/snippet}</ChoiceTile>
      <ChoiceTile bind:group={values.time} name="time" value="pm" label={t.pm} detail={t.pmDetail}>{#snippet icon()}<DrawnIcon name="moon" />{/snippet}</ChoiceTile>
    </Field>
    <Field group label={t.terms} required requiredWord={t.required} error={shown.terms} answered={!now.terms}>
      <ChoiceTile bind:checked={values.terms} label={t.accept} />
    </Field>
    <div class="row">
      <button class="btn wide press">{t.send}</button>
      <button type="button" class="btn danger press" onclick={() => { asking = true; }}>{t.open}</button>
      <p role="status">{status}</p>
    </div>
  </form>
  <MessageSheet bind:open={asking} loses title={t.ask} subject={t.subject} confirm={t.yes} keep={t.no} onconfirm={() => { asking = false; status = t.gone; }}>
    {#snippet icon()}<AccentIcon name="cancelled" size={64} />{/snippet}
    {t.said}
  </MessageSheet>
</main>
