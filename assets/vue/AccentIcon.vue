<script setup lang="ts">
import { computed } from 'vue';
import { accentIcon, type AccentIconProps } from './accent-icons.js';

// Absent booleans must stay undefined. Only an explicit selected value requests a tab.
const props = withDefaults(defineProps<AccentIconProps>(), {
  selected: undefined, dark: undefined, highContrast: undefined,
});
const drawing = computed(() => accentIcon(props.name, props));
</script>

<template>
  <span aria-hidden="true" data-allow-mismatch style="display: inline-grid; place-items: center; flex: none" v-html="drawing" />
</template>
