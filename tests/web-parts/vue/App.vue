<script setup lang="ts">
import { computed, reactive, ref, useTemplateRef, watch } from 'vue';
import { check, isFine, t, type Errors } from '../demo.js';
import ChoiceTile from './craft/ChoiceTile.vue';
import AccentIcon from './craft/AccentIcon.vue';
import DrawnIcon from './craft/DrawnIcon.vue';
import MessageSheet from './craft/MessageSheet.vue';
import UiField from './craft/UiField.vue';
import { useFormAttention } from './craft/use-form-attention';

const values = reactive({ name: '', time: '', terms: false });
const shown = ref<Errors>({});
const asking = ref(false);
const status = ref('');
const attend = useFormAttention(useTemplateRef<HTMLFormElement>('form'));

const now = computed(() => check(values));
watch(now, (found) => {
  shown.value = { name: shown.value.name && found.name, time: shown.value.time && found.time, terms: shown.value.terms && found.terms };
});
function submit() {
  shown.value = now.value;
  if (isFine(now.value)) status.value = t.sent;
  else void attend();
}
function cancelled() {
  asking.value = false;
  status.value = t.gone;
}
</script>

<template>
  <main>
    <h1>{{ t.title }}</h1>
    <form ref="form" novalidate @submit.prevent="submit">
      <div class="space" />
      <UiField v-slot="control" :label="t.name" required :help="t.nameHelp" :error="shown.name" :answered="!now.name">
        <input v-bind="control" v-model="values.name" class="input">
      </UiField>
      <UiField group :label="t.time" required :required-word="t.required" :error="shown.time" :answered="!now.time">
        <ChoiceTile v-model="values.time" name="time" value="am" :label="t.am" :detail="t.amDetail"><template #icon><DrawnIcon name="sun" /></template></ChoiceTile>
        <ChoiceTile v-model="values.time" name="time" value="pm" :label="t.pm" :detail="t.pmDetail"><template #icon><DrawnIcon name="moon" /></template></ChoiceTile>
      </UiField>
      <UiField group :label="t.terms" required :required-word="t.required" :error="shown.terms" :answered="!now.terms">
        <ChoiceTile v-model="values.terms" type="checkbox" :label="t.accept" />
      </UiField>
      <div class="row">
        <button class="btn wide press">{{ t.send }}</button>
        <button type="button" class="btn danger press" @click="asking = true">{{ t.open }}</button>
        <p role="status">{{ status }}</p>
      </div>
    </form>
    <MessageSheet v-model:open="asking" loses :title="t.ask" :subject="t.subject" :confirm="t.yes" :keep="t.no" @confirm="cancelled">
      <template #icon><AccentIcon name="cancelled" :size="64" /></template>
      {{ t.said }}
    </MessageSheet>
  </main>
</template>
