// Every value the parts use, by role. Put the brand's own colours in `brand` and leave the names alone.
// Check each new pair: python3 scripts/contrast.py '#text' '#background'
import { useColorScheme } from 'react-native';

const brand = {
  light: { primary: '#20558a', onPrimary: '#ffffff', tint: '#e1ecf7', tintInk: '#20558a' },
  dark: { primary: '#9cc9f2', onPrimary: '#0b1f33', tint: '#1d3a56', tintInk: '#9cc9f2' },
};

const icons = {
  '--icon-brand': '#8ec2f7', '--icon-accent': '#ffb98a', '--icon-wash': '#d7e9fd',
  '--icon-counter': '#c9c2f8', '--icon-paper': '#fff3e6', '--icon-danger': '#ff9f96',
};

const light = {
  ...brand.light,
  page: '#f2f2f2', surface: '#ffffff', inset: '#f2f2f2', raised: '#ffffff', raisedInset: '#f2f2f2',
  line: '#e4e4e6', ink: '#14202e', ink2: '#5a626e', quiet: '#ebecee',
  danger: '#b3261e', dangerTint: '#fdeeec', onDanger: '#ffffff', backdrop: 'rgba(0, 0, 0, 0.55)',
  icons: { ...icons, '--icon-ink': '#17325a', '--icon-free': '#17325a' } as Record<string, string>,
};

const dark: typeof light = {
  ...brand.dark,
  page: '#000000', surface: '#1c1c1e', inset: '#2c2c2e', raised: '#2c2c2e', raisedInset: '#1c1c1e',
  line: '#38383a', ink: '#f5f5f7', ink2: '#b4b8c0', quiet: '#3c3c3e',
  danger: '#ff8a80', dangerTint: '#3a2324', onDanger: '#2b0a07', backdrop: 'rgba(0, 0, 0, 0.55)',
  icons: { ...icons, '--icon-ink': '#0b1c33', '--icon-free': '#8ec2f7' },
};

export type Colors = typeof light;
export const useColors = (): Colors => (useColorScheme() === 'dark' ? dark : light);

/** The average row of references/type-scale.md §3; use the row of the family in use, and its taller lines for Arabic.
 *  A custom family needs one `fontFamily` per weight on Android: add it here, in one place. */
export const type = {
  caption: { fontSize: 11.5, lineHeight: 17 },
  small: { fontSize: 13, lineHeight: 20 },
  body: { fontSize: 14, lineHeight: 22 },
  title: { fontSize: 16, lineHeight: 24, fontWeight: '500' },
  headline: { fontSize: 20, lineHeight: 28, fontWeight: '700' },
  display: { fontSize: 24, lineHeight: 32, fontWeight: '700' },
} as const;

export const radius = { control: 14, card: 16, sheet: 22 } as const;
