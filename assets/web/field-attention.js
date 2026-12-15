// Marks every invalid field, then takes the user to the first one: scroll, focus, signal.
// `errors` maps a control's id (or a .field-box id) to the sentence that says how to fix it.
// The rules live in the logic layer; this file only shows their result.

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function showErrors(form, errors) {
  for (const field of form.querySelectorAll('.field')) {
    const control = controlOf(field);
    setError(field, control, errors[control.id]);
    if (errors[control.id]) openSections(field);
  }
  const first = form.querySelector('.field.is-invalid'); // document order is reading order
  if (first) reveal(first);
  return !first;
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
  return field.querySelector('.field-box[id]') ?? field.querySelector('input, select, textarea');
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
  return control.matches('.field-box') ? control.querySelector('input, button') ?? control : control;
}

function reveal(field) {
  const still = reduceMotion();
  // scroll-margin / scroll-padding on the page keep it clear of a sticky header.
  field.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' });
  const control = controlOf(field);
  focusTarget(control).focus({ preventScroll: true }); // focus reads label, error and state aloud
  navigator.vibrate?.(10); // an enhancement: iOS Safari has no vibration
  if (still) return;

  whenVisible(field, () => {
    if (field.dataset.signal === 'pulse') pulse(control);
    else shake(control);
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

function shake(element) {
  const x = [0, 7, -6, 5, -3, 2, 0];
  element.animate(x.map((v) => ({ transform: `translateX(${v}px)` })), { duration: 350, easing: 'ease-out' });
}

function pulse(element) {
  const danger = getComputedStyle(element).getPropertyValue('--danger').trim();
  const ring = (size, opacity) =>
    `0 0 0 1px ${danger}, 0 0 0 ${size}px color-mix(in srgb, ${danger} ${opacity}%, transparent)`;
  // Three beats in 1.8 s: calm, finite, and well under three flashes per second.
  element.animate([{ boxShadow: ring(1, 55) }, { boxShadow: ring(10, 0) }], {
    duration: 600, iterations: 3, easing: 'ease-out',
  });
}
