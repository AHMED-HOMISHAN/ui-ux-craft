// A question, warning or outcome, rising from the bottom (references/components.md §4).
//
//   <MessageSheet open={asking} onClose={() => setAsking(false)} onConfirm={cancelBooking} loses
//     title="Cancel this booking?" said="You won't be charged." subject="Friday 8 January, 2 people"
//     confirm="Cancel booking" keep="Keep it" />
import { useEffect, useRef, type ReactNode } from 'react';
import { Animated, Easing, Modal, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useNativeDriver, useReducedMotion } from './motion';
import { Button } from './press';
import { radius, type, useColors } from './theme';

export function MessageSheet({ open, onClose, onConfirm, title, said, subject, confirm, keep, icon, loses = false, busy = false, bottomInset = 0 }: {
  open: boolean;
  /** Back, the backdrop and the quiet button: nothing happened. */
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  said?: string;
  /** Names the one thing among several that is about to change. */
  subject?: string;
  confirm: string;
  keep?: string;
  icon?: ReactNode;
  /** Something is lost: the title and the main button take the danger colour. */
  loses?: boolean;
  busy?: boolean;
  /** `useSafeAreaInsets().bottom`, from react-native-safe-area-context. */
  bottomInset?: number;
}) {
  const colors = useColors();
  const reduced = useReducedMotion();
  const { height, fontScale } = useWindowDimensions();
  const rise = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!open) return;
    rise.setValue(reduced ? 1 : 0);
    if (!reduced) Animated.timing(rise, { toValue: 1, duration: 280, easing: Easing.bezier(0.2, 0.9, 0.2, 1), useNativeDriver }).start();
  }, [open, reduced, rise]);
  const leave = () => { if (!busy) onClose(); };

  return (
    <Modal visible={open} transparent animationType="fade" statusBarTranslucent navigationBarTranslucent onRequestClose={leave}>
      <View style={[styles.stage, { paddingBottom: 16 + bottomInset }]}>
        {/* For fingers only: a screen reader has the quiet button and the back gesture. */}
        <Pressable style={[StyleSheet.absoluteFill, { backgroundColor: colors.backdrop }]} onPress={leave} accessible={false} importantForAccessibility="no" aria-hidden tabIndex={-1} />
        <Animated.View
          accessibilityViewIsModal
          role="dialog"
          aria-label={title}
          style={[styles.card, {
            backgroundColor: colors.raised,
            maxHeight: height - 64,
            transform: [{ translateY: rise.interpolate({ inputRange: [0, 1], outputRange: [height / 2, 0] }) }],
          }]}
        >
          <ScrollView contentContainerStyle={styles.inside} bounces={false}>
            {icon}
            <Text accessibilityRole="header" style={[type.title, styles.centre, { color: loses ? colors.danger : colors.ink }]}>{title}</Text>
            {said && <Text style={[type.body, styles.centre, { color: colors.ink2 }]}>{said}</Text>}
            {subject && (
              <View style={[styles.which, { backgroundColor: colors.raisedInset }]}>
                <Text style={[type.small, styles.centre, { color: colors.ink }]}>{subject}</Text>
              </View>
            )}
            <View style={[styles.answers, { flexDirection: fontScale > 1.4 ? 'column' : 'row' }]}>
              {keep && <View style={styles.answer}><Button kind="plain" label={keep} onPress={leave} /></View>}
              <View style={styles.answer}><Button kind={loses ? 'stop' : 'main'} label={confirm} busy={busy} onPress={onConfirm} /></View>
            </View>
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  stage: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', paddingHorizontal: 16 },
  card: { width: '100%', maxWidth: 560, borderRadius: radius.sheet },
  inside: { alignItems: 'center', gap: 4, paddingHorizontal: 16, paddingTop: 22, paddingBottom: 16 },
  centre: { textAlign: 'center' },
  which: { alignSelf: 'stretch', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8, marginTop: 10 },
  answers: { alignSelf: 'stretch', gap: 10, marginTop: 16 },
  answer: { flexGrow: 1, flexBasis: 0 },
});
