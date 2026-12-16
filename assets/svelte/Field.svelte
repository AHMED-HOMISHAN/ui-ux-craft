<!-- One field or one group of options: label, required mark, help, error, and the links a screen reader needs.

  <Field label="Mobile" required error={errors.phone} answered={!rules.phone(phone)}>
    {#snippet children(control)}<input {...control} class="input" bind:value={phone}>{/snippet}
  </Field>
  <Field group label="When?" required error={errors.time} answered={Boolean(time)}>…choices…</Field>

  After a rejected submit:  errors = check(values); await tick(); goToFirstError(form);   (field-attention.js)
  The rule and its sentence come from the logic layer; this file only shows them (references/validation.md). -->
<script lang="ts">
  import type { Snippet } from 'svelte';

  type Control = { id: string; 'aria-required'?: true; 'aria-invalid'?: true; 'aria-describedby'?: string };
  type Props = {
    label: string;
    /** A set of options instead of one control: a fieldset, with the red line around all of them. */
    group?: boolean;
    required?: boolean;
    /** The sentence that says how to fix it. Nothing means the field is fine. */
    error?: string;
    /** The rule passes: the required mark has done its work and leaves. */
    answered?: boolean;
    help?: string;
    /** One style in a form: `*`, or the word. */
    mark?: string;
    /** Read aloud for a group, which has no aria-required of its own. Translate it. */
    requiredWord?: string;
    signal?: 'shake' | 'pulse';
    /** The label of one control is a question that heads this part of the form, like a group's: "How much?" */
    question?: boolean;
    children: Snippet<[Control]>;
  };
  let {
    label, group = false, required = false, error, answered = false, help,
    mark = '*', requiredWord = 'Required', signal, question = false, children,
  }: Props = $props();

  const id = $props.id();
  const describedBy = $derived([help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(' ') || undefined);
  const control: Control = $derived({
    id,
    'aria-required': required || undefined,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
  });
</script>

<svelte:element
  this={group ? 'fieldset' : 'div'}
  class={['field', { 'is-invalid': error, 'is-answered': answered }]}
  data-signal={signal ?? (group ? 'pulse' : 'shake')}
  aria-describedby={group ? describedBy : undefined}
>
  {#if group}
    <legend class="field-label">
      {label} {#if required}<span class="req" role="img" aria-label={requiredWord}>{mark}</span>{/if}
    </legend>
    <div class="field-box" {id}>{@render children(control)}</div>
  {:else}
    <label class={['field-label', { plain: !question }]} for={id}>
      {label} {#if required}<span class="req" aria-hidden="true">{mark}</span>{/if}
    </label>
    {@render children(control)}
  {/if}
  <p class="field-error" id="{id}-error" hidden={!error}>{error}</p>
  {#if help}<p class="field-help" id="{id}-help">{help}</p>{/if}
</svelte:element>
