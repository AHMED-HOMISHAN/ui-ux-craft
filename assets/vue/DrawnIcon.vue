<!-- The drawn icon family (references/icons.md). Decoration: the words beside it carry the meaning. -->
<script setup lang="ts">
import { computed } from 'vue';
import { drawnIcon } from './drawn-icons.js';

const { name, size = 28, outline = false, face = true } = defineProps<{
  name: string;
  size?: number;
  outline?: boolean;
  face?: boolean;
}>();
// Built from the drawings in this project, never from user text, so v-html is safe here.
const drawing = computed(() => drawnIcon(name, { size, outline, face }));
</script>

<template>
  <!-- Lines get heavier in the browser when the system asks for more contrast; the server can't know that. -->
  <span aria-hidden="true" data-allow-mismatch style="display: inline-grid; place-items: center; flex: none" v-html="drawing" />
</template>
