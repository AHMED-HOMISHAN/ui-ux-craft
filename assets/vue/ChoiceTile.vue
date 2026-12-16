<!-- One option among several, selected the same way everywhere (references/surfaces.md §4). A real radio or checkbox is
  inside, so arrows, Space, forms and screen readers work by themselves.

  <ChoiceTile v-model="time" name="time" value="am" label="Morning" detail="8 to 12" /> -->
<script setup lang="ts">
defineOptions({ inheritAttrs: false }); // name, disabled and aria-* belong to the input

const { type = 'radio' } = defineProps<{
  label: string;
  detail?: string;
  value?: unknown;
  type?: 'radio' | 'checkbox';
  /** A tile in a grid instead of a row. */
  tile?: boolean;
}>();
const chosen = defineModel<unknown>();
</script>

<template>
  <label class="choice press" :class="{ 'in-row': !tile }">
    <input v-model="chosen" :type="type" :value="value" v-bind="$attrs">
    <slot name="icon" />
    <span :class="{ grow: !tile }">
      <span class="name">{{ label }}</span>
      <span v-if="detail" class="detail">{{ detail }}</span>
    </span>
  </label>
</template>
