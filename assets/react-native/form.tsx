// A form whose rejected parts can't be missed (references/validation.md §4).
//
//   const form = useRef<FormHandle>(null);
//   <Form ref={form} onSignal={() => Haptics.impactAsync(ImpactFeedbackStyle.Light)}>      the one light haptic
//     <Field label="Mobile" required error={errors.phone} answered={!phoneRule(phone)}>
//       {(control) => <FieldInput {...control} value={phone} onChangeText={…} />}
//     </Field>
//     <Field group label="When?" required error={errors.time} answered={Boolean(time)}>…choices…</Field>
//   </Form>
//   submit: setErrors(found); if (hasErrors(found)) form.current?.goToFirstError();
//
// The rule and its sentence come from the logic layer; this file only shows them. `Form` is a plain ScrollView, not a
// list: a field that isn't built yet can't be scrolled to.
import {
  createContext, useCallback, useContext, useEffect, useImperativeHandle, useMemo, useRef, useState, type ComponentRef, type ReactNode, type Ref,
} from 'react';
import { AccessibilityInfo, Animated, Platform, ScrollView, StyleSheet, Text, TextInput, View, type ScrollViewProps, type TextInputProps } from 'react-native';
import { useNativeDriver, useReducedMotion } from './motion';
import { radius, type, useColors } from './theme';

// ComponentRef, because what a ref holds is typed differently from one React Native version to the next.
type ViewRef = ComponentRef<typeof View>;
type InputRef = ComponentRef<typeof TextInput>;
type Entry = { box: ViewRef; rejected: () => boolean; signal: () => void };
const Entries = createContext<Set<Entry> | null>(null);

export type FormHandle = { goToFirstError: () => void };

export function Form({ ref, onSignal, children, ...rest }: Omit<ScrollViewProps, 'ref'> & { ref?: Ref<FormHandle>; onSignal?: () => void }) {
  const [entries] = useState(() => new Set<Entry>());
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const content = useRef<ViewRef>(null);
  const height = useRef(0);
  const reduced = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  useImperativeHandle(ref, () => ({
    goToFirstError() {
      clearTimeout(timer.current);
      // One turn later the new errors are drawn and measured.
      timer.current = setTimeout(async () => {
        const inside = content.current;
        if (!inside) return;
        const places = await Promise.all([...entries].filter((entry) => entry.rejected()).map((entry) =>
          new Promise<{ entry: Entry; top: number }>((resolve) => {
            entry.box.measureLayout(inside, (_x, top) => resolve({ entry, top }), () => resolve({ entry, top: Infinity }));
          })));
        const first = places.sort((a, b) => a.top - b.top)[0];
        if (!first) return;
        scroll.current?.scrollTo({ y: Math.max(0, first.top - height.current / 4), animated: !reduced });
        timer.current = setTimeout(() => { first.entry.signal(); onSignal?.(); }, reduced ? 0 : 300);
      }, 0);
    },
  }), [entries, onSignal, reduced]);

  return (
    <Entries.Provider value={entries}>
      <ScrollView
        ref={scroll}
        keyboardShouldPersistTaps="handled" // the first tap on a button works while the keyboard is open
        automaticallyAdjustKeyboardInsets
        onLayout={(event) => { height.current = event.nativeEvent.layout.height; }}
        {...rest}
      >
        <View ref={content} collapsable={false}>{children}</View>
      </ScrollView>
    </Entries.Provider>
  );
}

export type Control = { inputRef: Ref<InputRef>; accessibilityLabel: string; invalid: boolean };

export function Field({ label, group = false, required = false, error, answered = false, help, mark = '*', requiredWord = 'Required', signal, children }: {
  label: string;
  /** A set of options instead of one input. */
  group?: boolean;
  required?: boolean;
  /** The sentence that says how to fix it. Nothing means the field is fine. */
  error?: string;
  /** The rule passes: the required mark has done its work and leaves. */
  answered?: boolean;
  help?: string;
  mark?: string;
  /** Read aloud instead of the mark. Translate it. */
  requiredWord?: string;
  signal?: 'shake' | 'pulse';
  children: ReactNode | ((control: Control) => ReactNode);
}) {
  const colors = useColors();
  const reduced = useReducedMotion();
  const entries = useContext(Entries);
  const box = useRef<ViewRef>(null);
  const title = useRef<ComponentRef<typeof Text>>(null);
  const input = useRef<InputRef>(null);
  const beat = useRef(new Animated.Value(0)).current;
  const way = signal ?? (group ? 'pulse' : 'shake');

  const ask = useCallback(() => {
    if (input.current) input.current.focus();
    else if (Platform.OS !== 'web' && title.current) AccessibilityInfo.sendAccessibilityEvent(title.current, 'focus');
    if (reduced) return;
    beat.setValue(0);
    const once = Animated.timing(beat, { toValue: 1, duration: way === 'shake' ? 350 : 600, useNativeDriver });
    (way === 'shake' ? once : Animated.loop(once, { iterations: 3 })).start(() => beat.setValue(0));
  }, [beat, reduced, way]);

  useEffect(() => { // fixed: the red leaves at once
    if (error) return;
    beat.stopAnimation();
    beat.setValue(0);
  }, [beat, error]);

  const latest = useRef({ error, ask });
  useEffect(() => { latest.current = { error, ask }; });
  useEffect(() => {
    if (!entries || !box.current) return;
    const entry: Entry = { box: box.current, rejected: () => Boolean(latest.current.error), signal: () => latest.current.ask() };
    entries.add(entry);
    return () => { entries.delete(entry); };
  }, [entries]);

  const shake = beat.interpolate({ inputRange: [0, 0.17, 0.33, 0.5, 0.67, 0.83, 1], outputRange: [0, 7, -6, 5, -3, 2, 0] });
  const spoken = [label, required && !answered && requiredWord, error].filter(Boolean).join(', ');
  const control = useMemo<Control>(() => ({ inputRef: input, accessibilityLabel: spoken, invalid: Boolean(error) }), [spoken, error]);

  return (
    <View ref={box} collapsable={false} style={styles.field}>
      <Text
        ref={title}
        accessibilityLabel={spoken}
        style={[group ? type.title : type.small, group ? styles.question : styles.label, { color: group ? colors.ink : colors.ink2 }]}
      >
        {label}
        {required && !answered && <Text style={{ color: colors.danger, fontSize: 12, fontWeight: '400' }}> {mark}</Text>}
      </Text>
      <Animated.View
        accessibilityRole={group ? 'radiogroup' : undefined}
        accessibilityLabel={group ? spoken : undefined}
        style={[
          group && styles.group,
          group && error ? { backgroundColor: colors.dangerTint, boxShadow: `0 0 0 5px ${colors.dangerTint}, 0 0 0 6.5px ${colors.danger}` } : null,
          way === 'shake' && { transform: [{ translateX: shake }] },
        ]}
      >
        {way === 'pulse' && (
          <Animated.View
            style={[styles.ring, {
              pointerEvents: 'none',
              borderColor: colors.danger,
              opacity: beat.interpolate({ inputRange: [0, 0.01, 1], outputRange: [0, 0.55, 0] }),
              transform: [{ scale: beat.interpolate({ inputRange: [0, 1], outputRange: [1, 1.05] }) }],
            }]}
          />
        )}
        {typeof children === 'function' ? children(control) : children}
      </Animated.View>
      {error && <Text style={[type.small, group ? styles.belowGroup : styles.below, { color: colors.danger, fontWeight: '500' }]}>⚠︎ {error}</Text>}
      {help && <Text style={[type.small, styles.below, { color: colors.ink2 }]}>{help}</Text>}
    </View>
  );
}

export function FieldInput({ inputRef, invalid, style, onFocus, onBlur, ...rest }: TextInputProps & Control) {
  const colors = useColors();
  const [focused, setFocused] = useState(false);
  const line = invalid ? colors.danger : focused ? colors.primary : 'transparent'; // no outline at rest
  return (
    <TextInput
      ref={inputRef}
      placeholderTextColor={colors.ink2}
      onFocus={(event) => { setFocused(true); onFocus?.(event); }}
      onBlur={(event) => { setFocused(false); onBlur?.(event); }}
      style={[styles.input, { backgroundColor: colors.surface, color: colors.ink, borderColor: line }, style]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  field: { marginBottom: 20 },
  label: { marginBottom: 6, textAlign: 'auto' },
  question: { marginBottom: 10, textAlign: 'auto' }, // the red line around a group takes 6.5 of it
  group: { borderRadius: radius.card, gap: 8 },
  ring: { position: 'absolute', top: -6, bottom: -6, start: -6, end: -6, borderWidth: 3, borderRadius: radius.sheet },
  below: { marginTop: 6 },
  belowGroup: { marginTop: 12 },
  // 16 on the web, or iOS Safari zooms the page. The line is always there, transparent, so nothing moves, and it replaces the browser's own ring.
  input: { minHeight: 48, paddingHorizontal: 14, paddingVertical: 10, borderRadius: radius.control, borderWidth: 2, outlineWidth: 0, fontSize: Platform.OS === 'web' ? 16 : 14 },
});
