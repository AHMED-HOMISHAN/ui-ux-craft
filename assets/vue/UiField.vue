<!-- One field or one group of options: label, required mark, help, error, and the links a screen reader needs.

  <UiField label="Mobile" required :error="errors.phone" :answered="!rules.phone(phone)" v-slot="control">
    <input v-bind="control" class="input" v-model="phone">
  </UiField>
  <UiField group label="When?" required :error="errors.time" :answered="Boolean(time)">…choices…</UiField>

  The rule and its sentence come from the logic layer; this file only shows them (references/validation.md). -->
<script setup lang="ts">
import { computed, useId } from 'vue';

const { mark = '*', requiredWord = 'Required', group, signal, help, error, required } = defineProps<{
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
}>();

const id = useId();
const describedBy = computed(() => [help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(' ') || undefined);
const control = computed(() => ({
  id,
  'aria-required': required || undefined,
  'aria-invalid': error ? true : undefined,
  'aria-describedby': describedBy.value,
}));
</script>

<template>
  <component
    :is="group ? 'fieldset' : 'div'"
    class="field"
    :class="{ 'is-invalid': error, 'is-answered': answered }"
    :data-signal="signal ?? (group ? 'pulse' : 'shake')"
    :aria-describedby="group ? describedBy : undefined"
  >
    <legend v-if="group" class="field-label">
      {{ label }} <span v-if="required" class="req" role="img" :aria-label="requiredWord">{{ mark }}</span>
    </legend>
    <label v-else class="field-label" :class="{ plain: !question }" :for="id">
      {{ label }} <span v-if="required" class="req" aria-hidden="true">{{ mark }}</span>
    </label>
    <div v-if="group" :id="id" class="field-box"><slot /></div>
    <slot v-else v-bind="control" />
    <p :id="`${id}-error`" class="field-error" :hidden="!error">{{ error }}</p>
    <p v-if="help" :id="`${id}-help`" class="field-help">{{ help }}</p>
  </component>
</template>
