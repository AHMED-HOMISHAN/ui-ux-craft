// Marks every invalid field, then takes the user to the first one: scroll, focus, signal.
// `errors` maps a control's id (or a .field-box id) to the sentence that says how to fix it.
// The rules live in the logic layer; this file only shows their result.
//
// Plain HTML: showErrors(form, errors) writes the messages and goes to the first.
// React, Vue, Svelte, Angular: the framework draws .is-invalid and the message, because it owns that text;
// then goToFirstError(form), called after the DOM is updated, does the rest.
//
// It also keeps a form that is being sent from being sent again: while its submit button has aria-busy="true", Enter in
// a field and the keyboard on the button do nothing. CSS stops only the pointer. Set aria-busy in the same handler that
// starts the request, and let that handler return early too.

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The submit button that says this form is being sent. Only in forms made of these parts: a project's other forms, and
 *  busy buttons that send nothing ("Stop" beside an upload), are not this file's business. */
const sending = (form) => [...form.elements].find((el) => el.type === 'submit' && el.getAttribute('aria-busy') === 'true'
  && (el.matches('.btn') || form.querySelector('.field')));

if (typeof document !== 'undefined') { // a server also loads this file
  const refuse = (event) => { event.preventDefault(); event.stopImmediatePropagation(); };
  // Capture, on the document: before any handler of the page or of a framework.
  document.addEventListener('submit', (event) => { if (sending(event.target)) refuse(event); }, true);
  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('button[aria-busy="true"]');
    if (button?.type === 'submit' && button.form && sending(button.form)) refuse(event);
  }, true);
}

export function showErrors(form, errors) {
  for (const field of form.querySelectorAll('.field')) {
    const control = controlOf(field);
    setError(field, control, errors[control.id]);
  }
  return goToFirstError(form);
}

/** Takes the user to the first `.field.is-invalid` in `form`. True when there is none. */
export function goToFirstError(form) {
  const invalid = form.querySelectorAll('.field.is-invalid'); // document order is reading order
  for (const field of invalid) openSections(field);
  if (invalid.length) reveal(invalid[0]);
  return !invalid.length;
}

/** An error never hides inside a closed section. */
function openSections(field) {
  for (let el = field.closest('details'); el; el = el.parentElement.closest('details')) el.open = true;
}

/** Call from the field's `input` / `change` handler: the red leaves as soon as it is fixed. */
export function clearError(field) {
  setError(field, controlOf(field), undefined);
}

function controlOf(field) {
  // Component libraries draw a select as a <button> beside a hidden native one, so a button counts when nothing else does.
  return field.querySelector('.field-box[id]')
    ?? field.querySelector(':is(input:not([type="hidden"]), select, textarea):not([aria-hidden="true"])')
    ?? field.querySelector('button, [tabindex], input');
}

function setError(field, control, message) {
  const target = focusTarget(control);
  field.classList.toggle('is-invalid', Boolean(message));
  if (message) target.setAttribute('aria-invalid', 'true');
  else target.removeAttribute('aria-invalid');
  const text = field.querySelector('.field-error');
  text.textContent = message ?? '';
  text.hidden = !message;
}

function focusTarget(control) {
  return control.matches('.field-box') ? control.querySelector(':is(input, button):not(:disabled)') ?? control : control;
}

function reveal(field) {
  const still = reduceMotion();
  // To the upper third: the scroll-margin of .field, plus the page's scroll-padding for a sticky header.
  field.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' });
  const control = controlOf(field);
  focusTarget(control).focus({ preventScroll: true }); // focus reads label, error and state aloud
  // An enhancement: iOS Safari has no vibration, and Chrome refuses it, with a warning, before the first tap on the page.
  if (navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.(10);
  if (still) return;

  whenVisible(field, () => {
    if (!field.classList.contains('is-invalid')) return; // answered during the scroll
    const signal = field.dataset.signal === 'pulse' ? pulse(control) : shake(control.closest('.phone, .amount') ?? control);
    stopWhenFixed(field, signal);
  });
}

function whenVisible(element, run) {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    run();
  }, { threshold: 0.6 });
  observer.observe(element);
}

/** Whoever removes .is-invalid, this file or the framework, the red leaves with it. */
function stopWhenFixed(field, signal) {
  const watch = new MutationObserver(() => { if (!field.classList.contains('is-invalid')) signal.cancel(); });
  watch.observe(field, { attributeFilter: ['class'] });
  signal.onfinish = signal.oncancel = () => watch.disconnect();
}

function shake(element) {
  const x = [0, 7, -6, 5, -3, 2, 0];
  return element.animate(x.map((v) => ({ transform: `translateX(${v}px)` })), { duration: 350, easing: 'ease-out' });
}

function pulse(element) {
  const style = getComputedStyle(element);
  const danger = style.getPropertyValue('--danger').trim();
  const line = style.boxShadow === 'none' ? `0 0 0 1px ${danger}` : style.boxShadow; // the red line it has stays where it is
  const edge = Math.max(1, ...[...line.matchAll(/([\d.]+)px(?=\s*(?:,|$|inset))/g)].map(([, size]) => Number(size)));
  const ring = (size, opacity) => `${line}, 0 0 0 ${edge + size}px color-mix(in srgb, ${danger} ${opacity}%, transparent)`;
  // Three beats in 1.8 s: calm, finite, and well under three flashes per second.
  return element.animate([{ boxShadow: ring(0, 55) }, { boxShadow: ring(9, 0) }], {
    duration: 600, iterations: 3, easing: 'ease-out',
  });
}
