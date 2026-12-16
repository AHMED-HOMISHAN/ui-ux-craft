// After a rejected submit, takes the user to the first error: scroll, focus, one shake or pulse, one light haptic.
//
//   const form = useFormAttention(attempt);      your own state: setErrors(found); setAttempt((n) => n + 1)
//   const form = useFormAttention(formState.submitCount);   React Hook Form, with shouldFocusError: false
//   const form = useFormAttention(state);        useActionState: every answer from the server is a new object
//   <form ref={form} noValidate …>
import { useEffect, useRef, type RefObject } from 'react';
import { goToFirstError } from './field-attention.js';

export function useFormAttention(attempt: unknown): RefObject<HTMLFormElement | null> {
  const form = useRef<HTMLFormElement>(null);
  const seen = useRef(attempt);
  useEffect(() => {
    if (Object.is(seen.current, attempt)) return; // the first render is not a submit, and Strict Mode runs effects twice
    seen.current = attempt;
    if (form.current) goToFirstError(form.current);
  }, [attempt]);
  return form;
}
