// After a rejected submit, takes the user to the first error: scroll, focus, one shake or pulse, one light haptic.
//
//   private readonly attend = formAttention();
//   submit(form: HTMLFormElement) { this.errors.set(check(…)); if (hasErrors(this.errors())) this.attend(form); }
import { afterNextRender, inject, Injector } from '@angular/core';
import { goToFirstError } from './field-attention.js';

export function formAttention(): (form: HTMLElement) => void {
  const injector = inject(Injector);
  return (form) => {
    afterNextRender(() => goToFirstError(form), { injector }); // the messages are on the page by then
  };
}
