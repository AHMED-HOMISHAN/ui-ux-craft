// One place that knows whether things may move (references/motion.md §7).
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

/** react-native-web has no native driver; asking for it there only prints a warning. */
export const useNativeDriver = Platform.OS !== 'web';

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    let alive = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((value) => { if (alive) setReduced(value); });
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => { alive = false; subscription.remove(); };
  }, []);
  return reduced;
}
