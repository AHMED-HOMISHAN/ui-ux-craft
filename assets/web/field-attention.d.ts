/** Writes `errors` (control id → sentence) into the form, then goes to the first. True when there is none. Plain HTML only. */
export function showErrors(form: HTMLElement, errors: Record<string, string | undefined>): boolean;
/** Takes the user to the first `.field.is-invalid` in `form`: scroll, focus, one signal. True when there is none. */
export function goToFirstError(form: HTMLElement): boolean;
export function clearError(field: HTMLElement): void;
