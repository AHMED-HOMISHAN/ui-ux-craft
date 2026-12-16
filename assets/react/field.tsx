// One field or one group of options: label, required mark, help, error, and the links a screen reader needs.
//
//   <Field label="Mobile" required error={errors.phone} answered={!rules.phone(value)}>
//     {(control) => <input {...control} className="input" value={value} onChange={…} />}
//   </Field>
//   <FieldGroup label="When?" required error={errors.time} answered={Boolean(time)}>…choices…</FieldGroup>
//
// The rule and its sentence come from the logic layer; this file only shows them (references/validation.md).
import { useId, type ReactNode } from 'react';

type Shared = {
  label: ReactNode;
  required?: boolean;
  /** The sentence that says how to fix it. Nothing means the field is fine. */
  error?: string;
  /** The rule passes: the required mark has done its work and leaves. */
  answered?: boolean;
  help?: ReactNode;
  /** One style in a form. `*` beside ordinary fields, the word in a short form made of choices. */
  mark?: string;
};

export type ControlProps = {
  id: string;
  'aria-required'?: true;
  'aria-invalid'?: true;
  'aria-describedby'?: string;
};

const stateClass = (error?: string, answered?: boolean) =>
  `field${error ? ' is-invalid' : ''}${answered ? ' is-answered' : ''}`;

export function Field({ label, required, error, answered, help, mark = '*', signal = 'shake', question = false, children }: Shared & {
  signal?: 'shake' | 'pulse';
  /** Its label is a question that heads this part of the form, like a group's: "How much?" */
  question?: boolean;
  children: (control: ControlProps) => ReactNode;
}) {
  const id = useId();
  const describedBy = [help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(' ');
  return (
    <div className={stateClass(error, answered)} data-signal={signal}>
      <label className={`field-label${question ? '' : ' plain'}`} htmlFor={id}>
        {label} {required && <span className="req" aria-hidden="true">{mark}</span>}
      </label>
      {children({
        id,
        'aria-required': required || undefined,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy || undefined,
      })}
      <p className="field-error" id={`${id}-error`} hidden={!error}>{error}</p>
      {help && <p className="field-help" id={`${id}-help`}>{help}</p>}
    </div>
  );
}

export function FieldGroup({ label, required, error, answered, help, mark = '*', requiredWord = 'Required', className = '', children }: Shared & {
  /** Read aloud: a group has no aria-required of its own. Translate it. */
  requiredWord?: string;
  className?: string;
  children: ReactNode;
}) {
  const id = useId();
  const describedBy = [help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(' ');
  return (
    <fieldset className={stateClass(error, answered)} data-signal="pulse" aria-describedby={describedBy || undefined}>
      <legend className="field-label">
        {label} {required && <span className="req" role="img" aria-label={requiredWord}>{mark}</span>}
      </legend>
      <div className={`field-box ${className}`} id={id}>{children}</div>
      <p className="field-error" id={`${id}-error`} hidden={!error}>{error}</p>
      {help && <p className="field-help" id={`${id}-help`}>{help}</p>}
    </fieldset>
  );
}
