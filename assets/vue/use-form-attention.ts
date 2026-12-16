// After a rejected submit, takes the user to the first error: scroll, focus, one shake or pulse, one light haptic.
//
//   const form = useTemplateRef<HTMLFormElement>('form');
//   const attend = useFormAttention(form);
//   errors.value = check(values); if (hasErrors(errors.value)) return attend();
import { nextTick, type Ref } from 'vue';
import { goToFirstError } from './field-attention.js';

export function useFormAttention(form: Readonly<Ref<HTMLFormElement | null>>) {
  return async () => {
    await nextTick(); // the messages are on the page now
    if (form.value) goToFirstError(form.value);
  };
}
