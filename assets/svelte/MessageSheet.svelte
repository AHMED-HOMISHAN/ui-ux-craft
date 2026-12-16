<!-- A question, warning or outcome, rising from the bottom (references/components.md §4). A native <dialog>: the page
  behind is inert, focus goes in and comes back, and Esc works.

  <MessageSheet bind:open={asking} loses title="Cancel this booking?" subject="Friday 8 January, 2 people"
    confirm="Cancel booking" keep="Keep it" onconfirm={cancelBooking}>You won't be charged.</MessageSheet> -->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import { isBackdropClick } from './sheet.js';

  type Props = {
    /** Esc, the backdrop and the quiet button set it to false: nothing happened. */
    open: boolean;
    title: string;
    confirm: string;
    onconfirm: () => void;
    keep?: string;
    /** Names the one thing among several that is about to change. */
    subject?: string;
    /** Something is lost: the title and the main button take the danger colour. */
    loses?: boolean;
    busy?: boolean;
    icon?: Snippet;
    children?: Snippet;
  };
  let { open = $bindable(), title, confirm, onconfirm, keep, subject, loses = false, busy = false, icon, children }: Props = $props();

  const id = $props.id();
  let sheet: HTMLDialogElement;
  $effect(() => {
    if (open && !sheet.open) sheet.showModal();
    if (!open) sheet.close();
  });
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions (Esc is the key) -->
<dialog
  bind:this={sheet}
  class={['ask', { calm: !loses }]}
  aria-labelledby="{id}-title"
  aria-describedby={children ? `${id}-said` : undefined}
  oncancel={(event) => { if (busy) event.preventDefault(); }}
  onclose={() => { open = false; }}
  onclick={(event) => { if (!busy && isBackdropClick(event)) open = false; }}
>
  {@render icon?.()}
  <h2 class="title" id="{id}-title">{title}</h2>
  {#if children}<div class="said" id="{id}-said">{@render children()}</div>{/if}
  {#if subject}<p class="which">{subject}</p>{/if}
  <div class="answers">
    {#if keep}<button type="button" class="btn plain press" disabled={busy} onclick={() => { open = false; }}>{keep}</button>{/if}
    <button type="button" class={['btn press', { stop: loses }]} aria-busy={busy || undefined} onclick={() => { if (!busy) onconfirm(); }}>
      {confirm}
    </button>
  </div>
</dialog>
