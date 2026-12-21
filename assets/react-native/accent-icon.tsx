import { useColorScheme } from 'react-native';
import { useColors } from './theme';
import { SvgXml } from 'react-native-svg';
import { accentIcon, type AccentIconProps } from './accent-icons.js';

export function AccentIcon({ name, ...options }: AccentIconProps) {
  const systemDark = useColorScheme() === 'dark';
  const colors = useColors();
  const dark = options.dark ?? systemDark;
  // A contrasting surface can opt into the other example palette.
  const roles: Record<string, string> = dark === systemDark ? {
    '--accent-icon-surface': colors.surface, '--accent-icon-strong': colors.ink, ...colors.icons,
  } : {};
  const size = options.size ?? (options.selected === undefined ? 28 : 24);
  // Native SVG has no CSS variables. Resolve the preset for the active surface.
  const xml = accentIcon(name, { ...options, dark, size })
    .replace(/var\((--accent-icon-[a-z]+), (#[0-9a-f]{6})\)/gi, (_, role, fallback) => roles[role] ?? fallback);
  return <SvgXml xml={xml} width={size} height={size} accessible={false} importantForAccessibility="no" aria-hidden />;
}
