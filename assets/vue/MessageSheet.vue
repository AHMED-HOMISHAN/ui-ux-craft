<!-- A question, warning or outcome, rising from the bottom (references/components.md §4). A native <dialog>: the page
  behind is inert, focus goes in and comes back, and Esc works.

  <MessageSheet v-model:open="asking" loses title="Cancel this booking?" subject="Friday 8 January, 2 people"
    confirm="Cancel booking" keep="Keep it" @confirm="cancelBooking">You won't be charged.</MessageSheet> -->
<script setup lang="ts">
import { onMounted, useId, useTemplateRef, watch } from 'vue';
import { isBackdropClick } from './sheet.js';

const { busy } = defineProps<{
  title: string;
  confirm: string;
  keep?: string;
  /** Names the one thing among several that is about to change. */
  subject?: string;
  /** Something is lost: the title and the main button take the danger colour. */
  loses?: boolean;
  busy?: boolean;
}>();
const emit = defineEmits<{ confirm: [] }>();
/** Esc, the backdrop and the quiet button set it to false: nothing happened. */
const open = defineModel<boolean>('open', { required: true });

const sheet = useTemplateRef('sheet');
const id = useId();
const sync = () => {
  if (open.value && !sheet.value?.open) sheet.value?.showModal();
  if (!open.value) sheet.value?.close();
};
onMounted(sync);
watch(open, sync, { flush: 'post' });
</script>

<template>
  <dialog
    ref="sheet"
    class="ask"
    :class="{ calm: !loses }"
    :aria-labelledby="`${id}-title`"
    :aria-describedby="$slots.default ? `${id}-said` : undefined"
    @cancel="busy && $event.preventDefault()"
    @close="open = false"
    @click="!busy && isBackdropClick($event) && (open = false)"
  >
    <slot name="icon" />
    <h2 :id="`${id}-title`" class="title">{{ title }}</h2>
    <div v-if="$slots.default" :id="`${id}-said`" class="said"><slot /></div>
    <p v-if="subject" class="which">{{ subject }}</p>
    <div class="answers">
      <button v-if="keep" type="button" class="btn plain press" :disabled="busy" @click="open = false">{{ keep }}</button>
      <button type="button" class="btn press" :class="{ stop: loses }" :aria-busy="busy || undefined" @click="!busy && emit('confirm')">
        {{ confirm }}
      </button>
    </div>
  </dialog>
</template>
