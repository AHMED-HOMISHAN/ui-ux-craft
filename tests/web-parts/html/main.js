import './craft/ui-craft.css';
import '../demo.css';
import { check, t } from '../demo.js';
import { accentIcon } from './craft/accent-icons.js';
import { drawnIcon } from './craft/drawn-icons.js';
import { clearError, showErrors } from './craft/field-attention.js';
import { isBackdropClick } from './craft/sheet.js';

for (const el of document.querySelectorAll('[data-t]')) el.textContent = t[el.dataset.t];
for (const el of document.querySelectorAll('[data-label]')) el.setAttribute('aria-label', t[el.dataset.label]);
for (const el of document.querySelectorAll('[data-accent-icon]')) el.innerHTML = accentIcon(el.dataset.accentIcon, { size: Number(el.dataset.size ?? 28) });
for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = drawnIcon(el.dataset.icon, { size: el.dataset.size ?? 28 });

const form = document.querySelector('main form');
const status = form.querySelector('[role=status]');
const errors = () => check({ name: form.name.value, time: form.time.value, terms: form.terms.checked });
form.addEventListener('input', ({ target }) => {
  const found = errors();
  const field = target.closest('.field');
  field.classList.toggle('is-answered', !found[target.name || target.id]);
  if (!found[target.name || target.id]) clearError(field);
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (showErrors(form, errors())) status.textContent = t.sent;
});

const sheet = document.querySelector('dialog');
document.querySelector('#open').addEventListener('click', () => { sheet.returnValue = ''; sheet.showModal(); });
sheet.addEventListener('click', (event) => { if (isBackdropClick(event)) sheet.close(''); });
sheet.addEventListener('close', () => { if (sheet.returnValue === 'yes') status.textContent = t.gone; });
