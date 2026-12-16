<!-- One option among several, selected the same way everywhere (references/surfaces.md §4). A real radio is inside, so
  arrows, Space, forms and screen readers work by themselves.

  <ChoiceTile bind:group={time} name="time" value="am" label="Morning" detail="8 to 12" />
  <ChoiceTile bind:checked={terms} label="I accept the terms" />          without a value it is a checkbox -->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';

  type Props = Omit<HTMLInputAttributes, 'type'> & {
    label: string;
    detail?: string;
    icon?: Snippet;
    /** A tile in a grid instead of a row. */
    tile?: boolean;
  };
  let { label, detail, icon, tile = false, value, group = $bindable(), checked = $bindable(), ...input }: Props = $props();
</script>

<label class={['choice press', { 'in-row': !tile }]}>
  {#if value === undefined}
    <input type="checkbox" bind:checked {...input}>
  {:else}
    <input type="radio" bind:group {value} {...input}>
  {/if}
  {@render icon?.()}
  <span class={{ grow: !tile }}>
    <span class="name">{label}</span>
    {#if detail}<span class="detail">{detail}</span>{/if}
  </span>
</label>
