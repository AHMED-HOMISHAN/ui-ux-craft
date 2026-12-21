# React, Next.js, Remix

Parts: `assets/react/`, copied by `add_parts.py react <folder>`. Built for React 19, checked in Vite and in Next.js with the
app router. What every framework shares is in [frameworks.md](../frameworks.md).

## A form

```tsx
const [values, setValues] = useState({ phone: '', time: '' });
const [shown, setShown] = useState<Errors>({});
const [attempt, setAttempt] = useState(0);
const form = useFormAttention(attempt);            // scroll, focus, one signal, after each refused submit
const now = check(values);                         // a pure function: one rule per field

<form ref={form} noValidate onSubmit={(event) => {
  event.preventDefault();
  if (sending) return;                             // Enter in a field doesn't care that the button is busy
  setShown(now);
  if (isFine(now)) send(values); else setAttempt((count) => count + 1);
}}>
  <Field label="Mobile" required error={shown.phone} answered={!now.phone}>
    {(control) => <input {...control} className="input" inputMode="tel" autoComplete="tel" value={values.phone} onChange={…} />}
  </Field>
  <FieldGroup label="When?" required error={shown.time} answered={!now.time}>
    <ChoiceTile name="time" value="am" label="Morning" detail="8 to 12" checked={values.time === 'am'} onChange={…} />
  </FieldGroup>
  <button className="btn wide press" aria-busy={sending || undefined}>Book</button>
</form>
```

On every change, an error that is showing is checked again and leaves when fixed; a new one doesn't appear while typing.

- **`noValidate`,** or the browser's own bubbles appear first.
- **React Hook Form:** `useForm({ shouldFocusError: false, mode: 'onTouched' })` and `useFormAttention(formState.submitCount)`. Spread `{...register('phone')}` **after** `{...control}`. With its default focus left on, two things fight over the scroll. `onTouched` also complains about an empty field that was only visited; drop that error until submit.
- **Server actions:** `const [state, action, pending] = useActionState(…)`, then `useFormAttention(state)`: every answer is a new object, so the same error twice still asks for attention. React empties an uncontrolled form after its action, so return what was typed and give it back as `defaultValue`: nothing typed is lost.
- **React 18 and older:** a `ref` isn't an ordinary prop. Wrap `ChoiceTile` and your inputs in `forwardRef`.

## Keep it fast to the finger

- The press is CSS (`.press`), so it answers even while React is busy.
- A heavy update from typing or a filter goes in `startTransition` or `useDeferredValue`; the text box itself never waits.
- State lives as low as possible. A character typed shouldn't render the page.
- Fetching in `useEffect` gives a waterfall and a race. Use the framework's loader, a server component, or the project's query library, and keep the previous data on screen while the next arrives.
- `useOptimistic`, or the query library's version, for likes, saves and switches: the change shows at once, and returns with a message if it fails.
- Remove an effect before adding one: what can be computed while rendering needs no state.

## Next.js

- **`'use client'` goes as low as it can:** on the file with the form, not on the page. `Field`, `MessageSheet` and `useFormAttention` take functions and state, so they are imported from such a file. `DrawnIcon` and [`AccentIcon`](../accent-icons.md) also work in a server component.
- **`loading.tsx`** is a skeleton in the shape of the page. It shows at once, so for a fast page leave it out, or it flashes. **`error.tsx`** says what happened and offers a retry; **`not-found.tsx`** has a way home. All three are screens of the product, not the defaults.
- `next/font` for fonts (it adjusts the fallback, so nothing jumps), with the Arabic subset when there is Arabic; `next/image` with real sizes, and the hero image loaded first.
- `<html lang dir>` from the locale, in the root layout.

## Motion

CSS first. For a sheet that follows the finger, shared elements or lists that reorder, use the library the project has; if
there is none, Motion (`motion/react`) is the usual choice, with the springs of [motion.md](../motion.md) §3 and
`<MotionConfig reducedMotion="user">` at the root. `AnimatePresence initial={false}`, or everything that was already there
performs an entrance.

A Lottie moment, with `add_parts.py react <folder> --moment`:

```tsx
useEffect(() => {
  const element = moment.current;
  if (!element) return;
  void playMoment(element, '/lottie/success_light.json');
  return () => stopMoment(element);
}, []);
<span ref={moment}><DrawnIcon name="calendarYes" size={72} /></span>   // the still drawing, there from the first paint
```

## Checklist

- [ ] No hydration warning; nothing in the console in development, where Strict Mode runs effects twice
- [ ] Refused twice in a row: the first error is reached both times
- [ ] Typing stays smooth with the CPU slowed four times
- [ ] Loading, error and not-found were opened, not only written
