// One option among several, selected the same way everywhere (references/surfaces.md §4).
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Press } from './press';
import { radius, type, useColors } from './theme';

export function ChoiceTile({ label, detail, icon, selected, onPress, kind = 'radio', disabled = false }: {
  label: string;
  detail?: string;
  icon?: ReactNode;
  selected: boolean;
  onPress: () => void;
  kind?: 'radio' | 'checkbox';
  disabled?: boolean;
}) {
  const colors = useColors();
  return (
    <Press
      accessibilityRole={kind}
      accessibilityState={{ checked: selected, disabled }}
      aria-checked={selected}
      accessibilityLabel={[label, detail].filter(Boolean).join(', ')}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.tile,
        { backgroundColor: selected ? colors.tint : colors.surface, borderColor: selected ? colors.primary : 'transparent' },
        disabled && styles.disabled,
      ]}
    >
      {icon}
      <View style={styles.words}>
        <Text style={[type.body, { color: colors.ink, fontWeight: selected ? '500' : '400' }]}>{label}</Text>
        {detail && <Text style={[type.small, { color: colors.ink2 }]}>{detail}</Text>}
      </View>
      <View style={[styles.check, { backgroundColor: colors.primary, opacity: selected ? 1 : 0 }]}>
        <View style={[styles.mark, { borderColor: colors.onPrimary }]} />
      </View>
    </Press>
  );
}

const styles = StyleSheet.create({
  // The line is always there, transparent at rest, so a tile never changes size.
  tile: { minHeight: 60, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.control, borderWidth: 2 },
  words: { flex: 1 },
  disabled: { opacity: 0.45 },
  check: { width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  mark: { width: 5, height: 9, marginTop: -2, borderRightWidth: 2, borderBottomWidth: 2, transform: [{ rotate: '45deg' }] }, // a check does not mirror
});
