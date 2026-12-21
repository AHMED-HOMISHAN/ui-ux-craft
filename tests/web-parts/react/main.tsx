import { StrictMode, useState, type FormEvent } from 'react';
import { createRoot } from 'react-dom/client';
import './main.css';
import { check, isFine, t, type Errors } from '../demo.js';
import { ChoiceTile } from './craft/choice-tile';
import { AccentIcon } from './craft/accent-icon';
import { DrawnIcon } from './craft/drawn-icon';
import { Field, FieldGroup } from './craft/field';
import { MessageSheet } from './craft/message-sheet';
import { useFormAttention } from './craft/use-form-attention';

function App() {
  const [values, setValues] = useState({ name: '', time: '', terms: false });
  const [shown, setShown] = useState<Errors>({});
  const [attempt, setAttempt] = useState(0);
  const [asking, setAsking] = useState(false);
  const [status, setStatus] = useState('');
  const form = useFormAttention(attempt);

  const now = check(values);
  const change = (next: Partial<typeof values>) => {
    const all = { ...values, ...next };
    const found = check(all);
    setValues(all);
    setShown((old) => ({ name: old.name && found.name, time: old.time && found.time, terms: old.terms && found.terms }));
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setShown(now);
    if (isFine(now)) setStatus(t.sent);
    else setAttempt((count) => count + 1);
  };

  return (
    <main>
      <h1>{t.title}</h1>
      <form ref={form} noValidate onSubmit={submit}>
        <div className="space" />
        <Field label={t.name} required help={t.nameHelp} error={shown.name} answered={!now.name}>
          {(control) => <input {...control} className="input" value={values.name} onChange={(e) => change({ name: e.target.value })} />}
        </Field>
        <FieldGroup label={t.time} required requiredWord={t.required} error={shown.time} answered={!now.time}>
          {(['am', 'pm'] as const).map((time) => (
            <ChoiceTile key={time} name="time" value={time} label={t[time]} detail={t[`${time}Detail`]} icon={<DrawnIcon name={time === 'am' ? 'sun' : 'moon'} />}
              checked={values.time === time} onChange={() => change({ time })} />
          ))}
        </FieldGroup>
        <FieldGroup label={t.terms} required requiredWord={t.required} error={shown.terms} answered={!now.terms}>
          <ChoiceTile type="checkbox" label={t.accept} checked={values.terms} onChange={(e) => change({ terms: e.target.checked })} />
        </FieldGroup>
        <div className="grid gap-2">
          <button className="btn wide press">{t.send}</button>
          <button type="button" className="btn danger press mb-1" onClick={() => setAsking(true)}>{t.open}</button>
          <p role="status" className="text-small text-ink-2">{status}</p>
          <p className="hidden bg-tint text-tint-ink rounded-card dark:opacity-50" data-testid="utility" />
        </div>
      </form>
      <MessageSheet open={asking} loses title={t.ask} subject={t.subject} confirm={t.yes} keep={t.no} icon={<AccentIcon name="cancelled" size={64} />}
        onClose={() => setAsking(false)} onConfirm={() => { setAsking(false); setStatus(t.gone); }}>
        {t.said}
      </MessageSheet>
    </main>
  );
}

createRoot(document.querySelector('#app')!).render(<StrictMode><App /></StrictMode>);
