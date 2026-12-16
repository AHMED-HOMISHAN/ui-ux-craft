// The drawn icon family (references/icons.md), from the same drawings as the web. Needs react-native-svg.
// Decoration: the words beside it carry the meaning.
import { SvgXml } from 'react-native-svg';
import { drawnIcon } from './drawn-icons.js';
import { useColors } from './theme';

export function DrawnIcon({ name, size = 28, outline = false, face = true }: {
  name: string;
  size?: number;
  outline?: boolean;
  face?: boolean;
}) {
  const colors = useColors();
  // SVG on a phone has no CSS variables, so each role is replaced by its colour.
  const values: Record<string, string> = { ...colors.icons, '--icon-quiet': colors.ink2, '--icon-surface': colors.surface };
  const xml = drawnIcon(name, { size, outline, face }).replace(/var\((--[\w-]+)(?:, (?:var\([^)]*\)|[^)]*))?\)/g, (_all, role: string) => {
    const colour = values[role];
    if (!colour) throw new Error(`No colour for ${role} in theme.ts`);
    return colour;
  });
  return <SvgXml xml={xml} width={size} height={size} accessible={false} importantForAccessibility="no" aria-hidden />;
}
