# React Native and Expo

Parts: `assets/react-native/`, copied by `add_parts.py react-native <folder>`. They use only React Native itself;
`drawn-icon.tsx` and [`accent-icon.tsx`](../../assets/react-native/accent-icon.tsx) also need `react-native-svg`. It is a phone app, so [mobile-ui.md](../mobile-ui.md) applies, not
`web-ui.md`. What every framework shares is in [frameworks.md](../frameworks.md).

## A form

```tsx
const form = useRef<FormHandle>(null);
const now = check(values);                                       // a pure function: one rule per field
const shown = { phone: rejected.phone && now.phone, time: rejected.time && now.time };

function submit() {
  if (sending) return;                                           // the keyboard's button doesn't care that this one is busy
  setRejected(now);
  if (isFine(now)) send(); else form.current?.goToFirstError();
}

<Form ref={form} onSignal={tap} contentContainerStyle={{ padding: 16 }}>
  <Field label="Mobile" required error={shown.phone} answered={!now.phone}>
    {(control) => <FieldInput {...control} value={values.phone} onChangeText={…} inputMode="tel" autoComplete="tel" textContentType="telephoneNumber" />}
  </Field>
  <Field group label="When?" required error={shown.time} answered={!now.time}>
    <ChoiceTile label="Morning" detail="8 to 12" selected={values.time === 'am'} onPress={…} />
  </Field>
  <Button label="Book" busy={sending} onPress={submit} />
</Form>
```

- **`Form` is a `ScrollView`,** not a `FlatList`: a field that isn't built yet can't be scrolled to.
- The last field's `onSubmitEditing` calls the same `submit`, never `send` directly.
- `onSignal` is where the one light haptic goes (`expo-haptics`, or the project's library). It comes from one file ([feedback.md](../feedback.md)).
- `Form` takes `ref` as a prop, which needs React 19. On older versions wrap it in `forwardRef`.

## What differs from the web

| Thing | Here |
| --- | --- |
| Colours | `useColors()`; nothing inherits, so every `Text` names its size and colour. Build the project's own `AppText` once |
| Fonts | A custom family on Android has no weights: load one file per weight and put its name in `type` in `theme.ts`. `fontWeight` alone gives a faked bold. Arabic letters need `lineHeight`, or their tops are cut on Android |
| Right to left | `I18nManager`. Changing it needs a restart, so it follows the language at launch. `marginStart`, `paddingEnd`, `start`, `end`; a row turns by itself, an arrow doesn't: `transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }]`. Text direction follows its first strong letter; a phone number gets `writingDirection: 'ltr'` |
| Safe areas | `react-native-safe-area-context`, as padding inside the scroll view, so content passes under the bars. Give `MessageSheet` its `bottomInset` |
| Keyboard | The focused field and the main button stay above it on both systems. Android and iOS differ: try both |
| Touch | 48 high; `hitSlop` where the drawing is smaller. `Pressable`, not `TouchableOpacity`: fading to 20% isn't an answer |
| Back | The Android button and gesture close the sheet first (`onRequestClose`), then go back |
| Large text | Leave `allowFontScaling` on. Cap only a tab bar, with `maxFontSizeMultiplier` |
| Shadows | `boxShadow`, only on what floats |

## Smooth

- Movement runs off the JavaScript thread: `useNativeDriver: true`, or Reanimated and Gesture Handler for anything that follows the finger. An animation that stutters while data loads is running on the wrong thread.
- Long lists: `FlatList` or the project's `FlashList`, a stable `keyExtractor`, rows that are memoised and don't make new functions.
- Native stack navigation, so the swipe back and the header behave as the system's do.
- Images with fixed sizes and a cache (`expo-image`), with a placeholder in their colour.
- Measure in a release build on a mid-range Android phone.

## Accessibility

- `accessibilityRole`, `accessibilityLabel` and `accessibilityState` on everything pressable. React Native has no "invalid" state, so `Field` puts the error in the spoken name: "Mobile, required, Enter your number".
- `accessibilityLiveRegion` is Android only; on iOS call `AccessibilityInfo.announceForAccessibility`.
- A card that is one thing is one element: `accessible`.

## Test

React Native Testing Library, by role and name: `getByRole('radio', { name: /Morning/ })`. Screens through Maestro or Detox
on a simulator. The web preview (`react-native-web`) is quick for layout and states, but it proves nothing about the
keyboard, haptics, safe areas, fonts or speed.

## Checklist

- [ ] iOS **and** Android opened, light and dark, with the largest text
- [ ] Keyboard open on the last field: field and button visible
- [ ] RTL after a real restart
- [ ] Android Back closes the sheet, not the screen
- [ ] TalkBack or VoiceOver through the main task
