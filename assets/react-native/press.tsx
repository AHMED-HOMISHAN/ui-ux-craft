// A press that answers on touch-down, and the button built on it.
import { useRef, useState, type ReactNode } from 'react';
import { ActivityIndicator, Animated, Pressable, StyleSheet, Text, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { useNativeDriver, useReducedMotion } from './motion';
import { radius, type, useColors } from './theme';

/** What a finger needs. `hitSlop` adds what the drawing lacks, so a 24 icon keeps its size and its place. */
const TARGET = 48;

/**
 * The visual shrinks, the touch area does not, and it is never under 48 by 48. Android cuts it at the parent's edge:
 * the parent of a small icon needs that room, and two small icons need 24 or more between them.
 */
export function Press({ style, children, onPressIn, onPressOut, ...rest }: Omit<PressableProps, 'style' | 'children'> & {
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const reduced = useReducedMotion();
  const [slop, setSlop] = useState({ x: 0, y: 0 });
  const to = (value: number, duration: number) => {
    if (!reduced) Animated.timing(scale, { toValue: value, duration, useNativeDriver }).start();
  };
  return (
    <Pressable
      hitSlop={{ left: slop.x, right: slop.x, top: slop.y, bottom: slop.y }}
      {...rest}
      onLayout={(event) => {
        const { width, height } = event.nativeEvent.layout;
        const x = Math.max(0, (TARGET - width) / 2);
        const y = Math.max(0, (TARGET - height) / 2);
        setSlop((now) => (now.x === x && now.y === y ? now : { x, y }));
        rest.onLayout?.(event);
      }}
      onPressIn={(event) => { to(0.97, 60); onPressIn?.(event); }}
      onPressOut={(event) => { to(1, 180); onPressOut?.(event); }}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>
    </Pressable>
  );
}

export function Button({ label, onPress, kind = 'main', busy = false }: {
  label: string;
  onPress: () => void;
  kind?: 'main' | 'second' | 'plain' | 'stop';
  /** Shows it is working and can't be sent twice. */
  busy?: boolean;
}) {
  const colors = useColors();
  const [fill, ink] = {
    main: [colors.primary, colors.onPrimary],
    second: [colors.tint, colors.tintInk],
    plain: [colors.quiet, colors.ink],
    stop: [colors.danger, colors.onDanger],
  }[kind];
  return (
    <Press
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ busy, disabled: busy }}
      disabled={busy}
      onPress={onPress}
      style={[styles.button, { backgroundColor: fill }]}
    >
      {busy && <ActivityIndicator size="small" color={ink} />}
      <Text style={[type.body, styles.label, { color: ink }]}>{label}</Text>
    </Press>
  );
}

const styles = StyleSheet.create({
  // A minimum, not a height: large text makes it taller.
  button: { minHeight: 48, paddingHorizontal: 18, paddingVertical: 8, borderRadius: radius.control, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  label: { fontWeight: '500', textAlign: 'center', flexShrink: 1 },
});
